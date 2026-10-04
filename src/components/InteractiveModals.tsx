import React from 'react';
import { X, Download, CheckCircle2 } from 'lucide-react';
import { BlogPost } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLight: boolean;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  isLight,
}) => {
  const [downloaded, setDownloaded] = React.useState(false);

  if (!isOpen) return null;

  const triggerResumeDownload = () => {
    const resumeContent = `ALEX VANCE — STAFF FULL-STACK & CREATIVE SYSTEMS ENGINEER
San Francisco, CA · alex@alexvance.dev · github.com/alexvance-dev

SUMMARY
Staff Systems & Frontend Architect with 9+ years of experience building deterministic distributed backends in Rust/Go and 120fps WebGL/React interfaces. Proven track record reducing tail latencies by 68% across 40M+ daily requests.

EXPERIENCE
Vanguard Cloud Infrastructure — Staff Systems & UI Architect (2023 – Present)
- Architected Hyperion Distributed Raft Mesh in Rust + WebGPU, cutting P99 commit latency from 4.4ms to 1.42ms across 18 global regions.
- Replaced legacy polling telemetry with zero-copy SharedArrayBuffer WebSocket streams, unblocking $4.2M in enterprise contracts.

Sonar Visual Lab — Principal Creative Graphics Engineer (2020 – 2023)
- Built Kinetix Audio-Reactive GLSL Shader Workstation, sustaining 120 FPS at 4K resolution with sub-2ms audio-to-photon latency.
- Led a 9-engineer frontend architecture group migrating core canvas tools to WebGPU and React.

Arcadia Edge Network — Senior Runtime Engineer (2017 – 2020)
- Designed copy-on-write WebAssembly isolate snapshots in Zig & Go, reducing serverless cold starts by 94% (to 480 microseconds).

EDUCATION
B.S. in Computer Science & Electrical Engineering — University of California, Berkeley
`;
    const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Alex_Vance_Staff_Engineer_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae & Resume"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl p-6 sm:p-8 border transition-colors ${
          isLight
            ? 'bg-white border-slate-200 text-[#212529] shadow-2xl'
            : 'bg-[#1E1E1E] border-white/15 text-[#F8F9FA] shadow-2xl'
        }`}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-current/10">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Alex Vance — Curriculum Vitae
            </h2>
            <p
              className={`font-mono text-xs mt-1 ${
                isLight ? 'text-slate-500' : 'text-zinc-400'
              }`}
            >
              Staff Full-Stack & Creative Systems Engineer · San Francisco, CA
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume modal"
            className="p-2 rounded-lg hover:bg-current/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6 text-sm leading-relaxed">
          <div>
            <div
              className={`font-mono text-xs font-semibold mb-2 ${
                isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
              }`}
            >
              01. Executive Summary
            </div>
            <p className={isLight ? 'text-slate-700' : 'text-zinc-300'}>
              9+ years architecting high-throughput distributed consensus systems (Rust, Go, C++20) and ultra-low-latency creative web applications (React 19, TypeScript, WebGPU, GLSL).
            </p>
          </div>

          <div className="space-y-4">
            <div
              className={`font-mono text-xs font-semibold ${
                isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
              }`}
            >
              02. Career Progression
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-semibold">
                <span>Staff Systems & UI Architect · Vanguard Cloud Infrastructure</span>
                <span className="font-mono text-xs opacity-65 tabular-nums">
                  2023 — Present
                </span>
              </div>
              <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-zinc-400'}`}>
                Spearheaded the Hyperion Raft Mesh engine and 60fps WebGPU cluster visualizer; reduced P99 commit latency by 68% across 18 global regions.
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-semibold">
                <span>Principal Creative Graphics Engineer · Sonar Visual Lab</span>
                <span className="font-mono text-xs opacity-65 tabular-nums">
                  2020 — 2023
                </span>
              </div>
              <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-zinc-400'}`}>
                Engineered Kinetix node-based GLSL shader workstation with sub-2ms audio-to-photon latency and zero-allocation UBO modulation.
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-semibold">
                <span>Senior Runtime Engineer · Arcadia Edge Network</span>
                <span className="font-mono text-xs opacity-65 tabular-nums">
                  2017 — 2020
                </span>
              </div>
              <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-zinc-400'}`}>
                Built copy-on-write WebAssembly isolate snapshots in Zig & Go, cutting multi-tenant cold-start overhead by 94% (480µs).
              </p>
            </div>
          </div>

          <div>
            <div
              className={`font-mono text-xs font-semibold mb-1.5 ${
                isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
              }`}
            >
              03. Education & Patents
            </div>
            <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-zinc-400'}`}>
              B.S. in Electrical Engineering & Computer Science (EECS), UC Berkeley · Co-inventor on US Patent 11,842,901 (Zero-Copy Shared Ring Telemetry).
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-current/10 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs opacity-70">
            Format: ATS-Verified Plaintext / Markdown (.TXT)
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-medium hover:bg-current/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              Close
            </button>
            <button
              type="button"
              onClick={triggerResumeDownload}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isLight
                  ? 'bg-[#0D6EFD] text-white hover:bg-blue-600'
                  : 'bg-[#4D96FF] text-slate-950 hover:bg-blue-400'
              }`}
            >
              {downloaded ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Resume Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Resume File</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface BlogReaderModalProps {
  post: BlogPost | null;
  onClose: () => void;
  isLight: boolean;
}

export const BlogReaderModal: React.FC<BlogReaderModalProps> = ({
  post,
  onClose,
  isLight,
}) => {
  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[740px] max-h-[88vh] overflow-y-auto rounded-2xl p-6 sm:p-10 border transition-colors ${
          isLight
            ? 'bg-white border-slate-200 text-[#212529] shadow-2xl'
            : 'bg-[#1E1E1E] border-white/15 text-[#F8F9FA] shadow-2xl'
        }`}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div
              className={`font-mono text-xs mb-2 ${
                isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
              }`}
            >
              {post.subtitle}
            </div>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {post.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="p-2 rounded-lg hover:bg-current/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-base leading-relaxed">
          {post.fullContent.paragraphs.map((para, idx) => (
            <p
              key={idx}
              className={isLight ? 'text-slate-700' : 'text-zinc-300'}
            >
              {para}
            </p>
          ))}

          {post.fullContent.codeSnippet && (
            <pre className="p-4 my-6 rounded-xl bg-[#0D1017] text-zinc-100 font-mono text-xs sm:text-sm overflow-x-auto border border-white/10">
              <code>{post.fullContent.codeSnippet.code}</code>
            </pre>
          )}

          <div
            className={`p-5 rounded-xl border mt-6 ${
              isLight
                ? 'bg-slate-50 border-slate-200/80'
                : 'bg-[#14161B] border-white/10'
            }`}
          >
            <div className="font-mono text-xs font-semibold mb-2">
              Architectural Takeaways
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              {post.fullContent.keyTakeaways.map((item, i) => (
                <li
                  key={i}
                  className={isLight ? 'text-slate-700' : 'text-zinc-300'}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
