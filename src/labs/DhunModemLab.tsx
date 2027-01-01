import React, { useMemo, useRef, useState } from 'react';
import { Volume2, Radio } from 'lucide-react';

// Exact constants from Dhun/js/modem-config.js
const PROFILES = {
  audible: {
    label: 'Audible Demo (1.4–3.8 kHz)',
    symbolMs: 35,
    sync1: 1400,
    sync2: 3600,
    syncMs: 60,
    sof: 1600,
    sofMs: 35,
    eof: 3800,
    eofMs: 50,
    bandAStart: 1800,
    bandAStep: 50,
    bandBStart: 2700,
    bandBStep: 50,
  },
  ultrasonic: {
    label: 'Near-Ultrasonic (16.8–19.45 kHz)',
    symbolMs: 28,
    sync1: 16800,
    sync2: 19350,
    syncMs: 55,
    sof: 16950,
    sofMs: 32,
    eof: 19450,
    eofMs: 40,
    bandAStart: 17100,
    bandAStep: 65,
    bandBStart: 18225,
    bandBStep: 65,
  },
} as const;

function crc16(bytes: Uint8Array): number {
  let crc = 0xffff;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i] << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) !== 0 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc;
}

export const DhunModemLab: React.FC = () => {
  const [text, setText] = useState('PRATYAKSH 2026');
  const [mode, setMode] = useState<'audible' | 'ultrasonic'>('audible');
  const [playing, setPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const packet = useMemo(() => {
    const enc = new TextEncoder();
    const payload = enc.encode(text.slice(0, 48));
    const body = new Uint8Array(3 + payload.length);
    body[0] = 0x11; // (ver=1 << 4) | TEXT=1
    body[1] = (payload.length >> 8) & 0xff;
    body[2] = payload.length & 0xff;
    body.set(payload, 3);
    const crc = crc16(body);
    const frame = new Uint8Array(1 + body.length + 2);
    frame[0] = 0x53; // 'S'
    frame.set(body, 1);
    frame[1 + body.length] = (crc >> 8) & 0xff;
    frame[2 + body.length] = crc & 0xff;
    const prof = PROFILES[mode];
    const durMs = prof.syncMs * 2 + prof.sofMs + frame.length * prof.symbolMs + prof.eofMs;
    return { frame, crc, durMs, payloadLen: payload.length };
  }, [text, mode]);

  const transmit = async () => {
    if (playing) return;
    setPlaying(true);
    const prof = PROFILES[mode];
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx({ sampleRate: 48000 });
      const sr = ctx.sampleRate;
      const makeTone = (freq: number, ms: number, amp = 0.25) => {
        const n = Math.floor((sr * ms) / 1000);
        const arr = new Float32Array(n);
        for (let i = 0; i < n; i++) {
          const env = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (n - 1)));
          arr[i] = amp * env * Math.sin((2 * Math.PI * freq * i) / sr);
        }
        return arr;
      };
      const makeDual = (fA: number, fB: number, ms: number, amp = 0.22) => {
        const n = Math.floor((sr * ms) / 1000);
        const arr = new Float32Array(n);
        for (let i = 0; i < n; i++) {
          const env = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (n - 1)));
          arr[i] = amp * env * (Math.sin((2 * Math.PI * fA * i) / sr) + Math.sin((2 * Math.PI * fB * i) / sr));
        }
        return arr;
      };

      const chunks: Float32Array[] = [
        makeTone(prof.sync1, prof.syncMs),
        makeTone(prof.sync2, prof.syncMs),
        makeTone(prof.sof, prof.sofMs),
      ];
      for (let i = 0; i < packet.frame.length; i++) {
        const b = packet.frame[i];
        const fA = prof.bandAStart + (b & 0x0f) * prof.bandAStep;
        const fB = prof.bandBStart + ((b >> 4) & 0x0f) * prof.bandBStep;
        chunks.push(makeDual(fA, fB, prof.symbolMs));
      }
      chunks.push(makeTone(prof.eof, prof.eofMs));

      const total = chunks.reduce((a, b) => a + b.length, 0);
      const buffer = ctx.createBuffer(1, total, sr);
      const data = buffer.getChannelData(0);
      let off = 0;
      for (const ch of chunks) {
        data.set(ch, off);
        off += ch.length;
      }

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.connect(analyser);
      analyser.connect(ctx.destination);
      src.start();

      const bins = new Uint8Array(analyser.frequencyBinCount);
      let active = true;
      const draw = () => {
        if (!active) return;
        analyser.getByteFrequencyData(bins);
        const c = canvasRef.current;
        if (c) {
          const g = c.getContext('2d');
          if (g) {
            g.fillStyle = '#030407';
            g.fillRect(0, 0, c.width, c.height);
            const barW = c.width / 80;
            for (let i = 0; i < 80; i++) {
              const idx = mode === 'audible' ? i + 10 : Math.min(bins.length - 1, 300 + i * 2);
              const val = bins[idx] / 255;
              const h = val * (c.height - 16);
              g.fillStyle = i % 2 === 0 ? '#91c4ff' : '#e8b996';
              g.fillRect(i * barW + 1, c.height - h - 4, barW - 2, Math.max(2, h));
            }
          }
        }
        requestAnimationFrame(draw);
      };
      draw();
      src.onended = () => {
        active = false;
        setPlaying(false);
        ctx.close();
      };
    } catch {
      setPlaying(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-[#06070b] p-5 text-[#f5f4f0] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <div className="font-mono-tech text-[11px] text-[#91c4ff]">
            Live Lab 02 · Genuine Web Audio 16-MFSK synthesizer
          </div>
          <h3 className="mt-1 text-xl font-normal tracking-tight text-[#f5f4f0]">
            Dhun / SonicLink — Transmit Real Data Over Sound
          </h3>
          <p className="mt-1 text-xs text-[#a1a1a1]">
            Uses exact <span className="font-mono-tech text-[#cfe4ff]">modem-config.js</span> Hann-windowed dual-tone frequencies &amp; CRC-16-CCITT (<span className="font-mono-tech text-[#f5f4f0]">0x1021</span>).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode('audible')}
            className={`rounded-full border px-3 py-1.5 font-mono-tech text-[10px] tracking-wider transition ${
              mode === 'audible'
                ? 'border-[#f5f4f0] bg-[#f5f4f0] font-medium text-[#060607]'
                : 'border-white/[0.14] text-[#a1a1a1] hover:border-[#91c4ff]/45 hover:text-[#f5f4f0]'
            }`}
          >
            Audible
          </button>
          <button
            onClick={() => setMode('ultrasonic')}
            className={`rounded-full border px-3 py-1.5 font-mono-tech text-[10px] tracking-wider transition ${
              mode === 'ultrasonic'
                ? 'border-[#f5f4f0] bg-[#f5f4f0] font-medium text-[#060607]'
                : 'border-white/[0.14] text-[#a1a1a1] hover:border-[#91c4ff]/45 hover:text-[#f5f4f0]'
            }`}
          >
            Ultrasonic
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={48}
          placeholder="Type UTF-8 message to encode..."
          className="flex-1 rounded-full border border-white/[0.14] bg-[#030407] px-4 py-2.5 font-mono-tech text-sm text-[#f5f4f0] outline-none transition focus:border-[#91c4ff]/65"
        />
        <button
          onClick={transmit}
          disabled={playing || !text.trim()}
          className="pill-primary flex items-center justify-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-xs font-medium disabled:opacity-50"
        >
          {playing ? <Radio className="h-4 w-4 animate-pulse" /> : <Volume2 className="h-4 w-4" />}
          {playing ? 'Transmitting...' : 'Play acoustic frame'}
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={900}
        height={110}
        className="mt-4 h-[100px] w-full rounded-xl border border-white/[0.08] bg-[#030407]"
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]">
        <span className="text-[#a1a1a1]">
          Frame: <strong className="text-[#f5f4f0]">{packet.frame.length} B</strong> · Magic{' '}
          <strong className="text-[#f5f4f0]">0x53</strong> · Len <strong className="text-[#f5f4f0]">{packet.payloadLen}</strong> · Duration{' '}
          <strong className="text-[#f5f4f0]">{(packet.durMs / 1000).toFixed(2)}s</strong>
        </span>
        <span className="rounded-full border border-[#91c4ff]/35 bg-[#91c4ff]/10 px-2.5 py-0.5 text-[#91c4ff]">
          CRC-16: 0x{packet.crc.toString(16).toUpperCase().padStart(4, '0')}
        </span>
      </div>
      <div className="mt-2 overflow-x-auto rounded-lg border border-white/[0.08] bg-[#030407] px-3 py-2 font-mono-tech text-[10px] text-white/55">
        HEX: {Array.from(packet.frame).map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ')}
      </div>
    </div>
  );
};
