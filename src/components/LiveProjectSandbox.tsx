import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Pause, Sliders, Activity } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface LiveProjectSandboxProps {
  project: ProjectItem;
  isLight: boolean;
}

export const LiveProjectSandbox: React.FC<LiveProjectSandboxProps> = ({
  project,
  isLight,
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [intensity, setIntensity] = useState<number>(65);
  const [nodeCount, setNodeCount] = useState<number>(12);
  const [liveMetric, setLiveMetric] = useState<string>('1.42 ms');

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Reset preview state when switching projects
  useEffect(() => {
    setIsRunning(false);
    setIsPaused(false);
    setIntensity(65);
    setNodeCount(12);
  }, [project.id]);

  useEffect(() => {
    if (!isRunning || isPaused) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let frame = 0;

    // Initialize particles/nodes for the simulation
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      id: i,
      angle: (i / nodeCount) * Math.PI * 2,
      radius: 95 + (i % 3) * 28,
      pulse: Math.random() * Math.PI * 2,
      isLeader: i === 0,
    }));

    const render = () => {
      frame += 1;
      const width = canvas.width;
      const height = canvas.height;
      const speedFactor = intensity / 50;

      // Clear background
      ctx.fillStyle = isLight ? '#0F172A' : '#090B10';
      ctx.fillRect(0, 0, width, height);

      // Subtle technical grid
      ctx.strokeStyle = 'rgba(77, 150, 255, 0.08)';
      ctx.lineWidth = 1;
      const step = 36;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const cx = width / 2;
      const cy = height / 2;

      if (project.simulationType === 'mesh-topology') {
        // Distributed Raft Consensus Mesh Topology
        const positions = nodes.map((n) => {
          const a = n.angle + frame * 0.004 * speedFactor;
          return {
            x: cx + Math.cos(a) * (n.radius * 1.35),
            y: cy + Math.sin(a) * (n.radius * 0.82),
            isLeader: n.isLeader,
          };
        });

        // Draw replication links & in-flight RPC packets
        positions.forEach((p, idx) => {
          const next = positions[(idx + 1) % positions.length];
          const leader = positions[0];

          ctx.strokeStyle = 'rgba(77, 150, 255, 0.22)';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(next.x, next.y);
          ctx.stroke();

          if (idx !== 0) {
            ctx.strokeStyle = 'rgba(13, 110, 253, 0.28)';
            ctx.beginPath();
            ctx.moveTo(leader.x, leader.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();

            // Packet dot along leader -> follower edge
            const t = ((frame * 0.018 * speedFactor + idx * 0.17) % 1);
            const px = leader.x + (p.x - leader.x) * t;
            const py = leader.y + (p.y - leader.y) * t;
            ctx.fillStyle = '#00FF41';
            ctx.beginPath();
            ctx.arc(px, py, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // Draw Raft nodes
        positions.forEach((p, idx) => {
          ctx.fillStyle = p.isLeader ? '#4D96FF' : '#E2E8F0';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.isLeader ? 9 : 5.5, 0, Math.PI * 2);
          ctx.fill();

          if (p.isLeader) {
            ctx.strokeStyle = 'rgba(77, 150, 255, 0.5)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 14 + Math.sin(frame * 0.08) * 3, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = 'rgba(248, 249, 250, 0.65)';
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillText(p.isLeader ? 'LDR-0' : `N-${idx}`, p.x + 10, p.y + 3);
        });

        if (frame % 20 === 0) {
          setLiveMetric(`${(1.1 + (100 - intensity) * 0.008).toFixed(2)} ms P99`);
        }
      } else if (project.simulationType === 'shader-synth') {
        // Audio-Reactive Multi-Harmonic Shader Synth
        const layers = 5;
        for (let l = 0; l < layers; l++) {
          ctx.beginPath();
          ctx.strokeStyle =
            l === 0
              ? '#4D96FF'
              : l === 1
              ? '#00FFFF'
              : `rgba(77, 150, 255, ${0.75 - l * 0.14})`;
          ctx.lineWidth = l === 0 ? 2.5 : 1.5;

          for (let x = 40; x < width - 40; x += 4) {
            const norm = (x - 40) / (width - 80);
            const env = Math.sin(norm * Math.PI);
            const y =
              cy +
              Math.sin(norm * (6 + l * 2) * Math.PI + frame * 0.05 * speedFactor) *
                (32 + intensity * 0.55) *
                env +
              Math.cos(norm * 14 - frame * 0.03) * (12 + l * 4) * env;
            if (x === 40) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }

        if (frame % 20 === 0) {
          setLiveMetric(`${(1.45 + intensity * 0.005).toFixed(2)} ms / 120 FPS`);
        }
      } else {
        // Wasm Edge Isolate Pipeline
        const lanes = 6;
        const laneHeight = (height - 90) / lanes;
        for (let i = 0; i < lanes; i++) {
          const y = 55 + i * laneHeight;
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
          ctx.beginPath();
          ctx.moveTo(60, y);
          ctx.lineTo(width - 60, y);
          ctx.stroke();

          ctx.fillStyle = 'rgba(248, 249, 250, 0.7)';
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillText(`WASM-ISO-0${i + 1}`, 60, y - 8);

          const progress = ((frame * (1.8 + i * 0.35) * speedFactor + i * 90) % (width - 160));
          ctx.fillStyle = i % 2 === 0 ? '#4D96FF' : '#00FF41';
          ctx.fillRect(60 + progress, y - 4, 38, 8);
        }

        if (frame % 20 === 0) {
          setLiveMetric(`${Math.round(420 + intensity * 1.2)} µs cold-start`);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [isRunning, isPaused, intensity, nodeCount, project.simulationType, isLight]);

  return (
    <div
      className={`relative w-full aspect-video rounded-2xl overflow-hidden border transition-colors ${
        isLight
          ? 'bg-slate-900 border-slate-200 shadow-lg'
          : 'bg-[#181A20] border-white/10 shadow-2xl'
      }`}
    >
      {!isRunning ? (
        /* Initial State: Blurred screenshot with "Click to Run Live Preview" overlay button */
        <div className="relative w-full h-full group">
          <ResilientImage
            src={project.thumbnail}
            alt={`${project.title} preview backdrop`}
            fallbackTitle={project.title}
            isLight={isLight}
            className="w-full h-full object-cover blur-md scale-105 brightness-75 transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/30 flex flex-col items-center justify-center p-6 text-center">
            <p className="font-mono text-xs text-zinc-300 mb-3 tracking-wide">
              Interactive 60fps Sandbox · Deferred WebGL/Canvas Hydration
            </p>
            <button
              type="button"
              onClick={() => setIsRunning(true)}
              className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-medium text-sm text-white transition-transform active:scale-95 cursor-pointer whitespace-nowrap shadow-xl ${
                isLight
                  ? 'bg-[#0D6EFD] hover:bg-blue-600'
                  : 'bg-[#4D96FF] hover:bg-blue-500 text-slate-950 font-semibold'
              }`}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Click to Run Live Preview</span>
            </button>
            <span className="mt-3 font-mono text-xs text-zinc-400">
              Domain: {project.liveDomain} · Zero external iframe overhead
            </span>
          </div>
        </div>
      ) : (
        /* Active State: Real-time interactive Canvas Simulation */
        <div className="relative w-full h-full flex flex-col justify-between bg-[#090B10] text-zinc-100">
          <canvas
            ref={canvasRef}
            width={960}
            height={540}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Top Sandbox Telemetry Overlay */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-black/65 backdrop-blur-md border-b border-white/10 text-xs font-mono">
            <div className="flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-[#00FF41]" />
              <span className="font-semibold text-white">{project.liveDomain}</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="text-zinc-300 tabular-nums">{liveMetric}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-zinc-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Pause className="w-3 h-3" />
                <span>{isPaused ? 'Resume' : 'Pause'}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsRunning(false)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-zinc-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Unload Sandbox</span>
              </button>
            </div>
          </div>

          {/* Bottom Interactive Parameters Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-4 py-3 bg-black/75 backdrop-blur-md border-t border-white/10 text-xs font-mono">
            <div className="flex items-center gap-3">
              <Sliders className="w-3.5 h-3.5 text-[#4D96FF]" />
              <label htmlFor="sim-intensity" className="text-zinc-300 whitespace-nowrap">
                Modulation / Load ({intensity}%):
              </label>
              <input
                id="sim-intensity"
                type="range"
                min={15}
                max={100}
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="w-28 sm:w-36 accent-[#4D96FF] cursor-pointer"
              />
            </div>

            {project.simulationType === 'mesh-topology' && (
              <div className="flex items-center gap-2">
                <span className="text-zinc-400">Cluster Nodes:</span>
                {[8, 12, 18].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setNodeCount(count)}
                    className={`px-2 py-0.5 rounded transition-colors cursor-pointer tabular-nums ${
                      nodeCount === count
                        ? 'bg-[#4D96FF] text-slate-950 font-semibold'
                        : 'bg-white/10 text-zinc-300 hover:bg-white/20'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
