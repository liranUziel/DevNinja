/**
 * @fileoverview The site's content and its types: the projects, the blog
 * posts, the About page blocks and the Terminal Mode colour styles.
 *
 * Pages read this content through `content.ts`, so it can move to a CMS
 * later. Only `TerminalMode.tsx` still imports it directly.
 */

import distributedEngineImg from '../assets/images/project_distributed_engine_1790870178058.jpg';
import shaderSynthImg from '../assets/images/project_shader_synth_1790870190208.jpg';
import neuralCompilerImg from '../assets/images/project_neural_compiler_1790870202595.jpg';
import blogArchImg from '../assets/images/blog_architecture_thumb_1790870215107.jpg';
import workspaceImg from '../assets/images/about_workspace_photo_1790870226480.jpg';

/** The site's three looks. Terminal Mode replaces the whole site. */
export type ThemeMode = 'light' | 'dark' | 'terminal';

/** A Terminal Mode colour style, described in {@link PHOSPHOR_STYLES}. */
export type PhosphorColor = 'green' | 'amber' | 'cyan' | 'modern';

/** A code sample in a project section. */
export interface CodeBlock {
  /** Shown as the code block's title. */
  filename: string;
  language: string;
  caption: string;
  code: string;
}

/** One deep-dive section of a project's page. */
export interface ProjectSection {
  heading: string;
  paragraphs: string[];
  codeBlock?: CodeBlock;
}

/** One portfolio project: its card in the lists, and its own page. */
export interface ProjectItem {
  /** The last part of the project's address: `/projects/<id>`. */
  id: string;
  title: string;
  /** The Projects page filters by it. */
  category: 'Systems' | 'Creative WebGL' | 'Edge Compute';
  tags: string[];
  shortDescription: string;
  client: string;
  year: string;
  /** Last update, as `YYYY-MM-DD`. Lists are sorted by it, newest first. */
  updatedAt: string;
  /** The headline result, shown above the benchmark table. */
  impactMetric: string;
  thumbnail: string;
  repoUrl: string;
  liveDomain: string;
  simulationType: 'mesh-topology' | 'shader-synth' | 'wasm-pipeline';
  architectureSummary: string;
  /** The benchmark table. `delta` is the change, e.g. `'-68% vs baseline'`. */
  benchmarks: { label: string; value: string; delta: string }[];
  sections: ProjectSection[];
}

/** One blog post: its row in the blog list, and its own page. */
export interface BlogPost {
  /** The last part of the post's address: `/blog/<id>`. */
  id: string;
  title: string;
  date: string;
  /** Last update, as `YYYY-MM-DD`. Lists are sorted by it, newest first. */
  updatedAt: string;
  readTime: string;
  /** The Blog page filters by it. Also shown when the image can't load. */
  topic: string;
  /** The small line above the title: update date, read time and topic. */
  subtitle: string;
  excerpt: string;
  thumbnail: string;
  fullContent: {
    paragraphs: string[];
    codeSnippet?: {
      language: string;
      code: string;
    };
    /** The points in the Key Takeaways box. An empty list hides the box. */
    keyTakeaways: string[];
  };
}

/** One block of the About page grid: a photo box or a text box. */
export interface MasonryBlock {
  id: string;
  /** `'image'` makes a photo box. Every other type makes a text box. */
  type: 'prose' | 'image' | 'metric-proof' | 'hobby-note';
  /** Tailwind classes for the block's grid size, e.g. `'md:col-span-2'`. */
  spanClass: string;
  /** Small label above the title. Text boxes only. */
  kicker?: string;
  title: string;
  body?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  /** Small line at the bottom, e.g. who said a quote. */
  metaLine?: string;
}

/**
 * How each Terminal Mode colour style looks, and the text shown about it.
 * TerminalMode.tsx copies `hex`, `glowRgba` and `dimRgba` into the
 * `--term-*` CSS variables of index.css.
 */
export const PHOSPHOR_STYLES: Record<
  PhosphorColor,
  {
    name: string;
    hex: string;
    glowRgba: string;
    dimRgba: string;
    modelCode: string;
    lore: string;
  }
> = {
  green: {
    name: 'P31 Monochrome Green',
    hex: '#00FF41',
    glowRgba: 'rgba(0, 255, 65, 0.48)',
    dimRgba: 'rgba(0, 255, 65, 0.22)',
    modelCode: 'IBM 5151 / P39-P31 Phosphor',
    lore: 'Introduced on early 1970s mainframes and iconic on the IBM 5151 display (1981), P31 zinc-orthosilicate green phosphor peaks at 525nm—directly matching the human eye’s maximum scotopic sensitivity. Its long decay persistence reduced 50/60Hz flicker during late-night assembly debugging sessions.',
  },
  amber: {
    name: 'P3 Monochrome Amber',
    hex: '#FFB000',
    glowRgba: 'rgba(255, 176, 0, 0.48)',
    dimRgba: 'rgba(255, 176, 0, 0.22)',
    modelCode: 'DEC VT220 / P3 Phosphor',
    lore: 'Standardized across European ergonomics mandates in the mid-1980s and immortalized by the Digital Equipment Corporation VT220, P3 amber phosphor emits a warm 590nm wavelength that minimizes chromatic aberration in the human cornea, cutting eye strain during 12-hour UNIX operator shifts.',
  },
  cyan: {
    name: 'P4 / VFD Cool Cyan',
    hex: '#00FFFF',
    glowRgba: 'rgba(0, 255, 255, 0.48)',
    dimRgba: 'rgba(0, 255, 255, 0.22)',
    modelCode: 'Tektronix 4014 / VFD Phosphor',
    lore: 'Inspired by high-voltage Tektronix storage tube vector workstations and zinc-oxide vacuum fluorescent displays (VFDs), 505nm cyan phosphor delivered ultra-crisp wireframe CAD telemetry for aerospace and acoustic synthesizer instrumentation.',
  },
  modern: {
    name: 'Modern GPU Terminal (Alacritty / Ghostty)',
    hex: '#E6EDF3',
    glowRgba: 'rgba(88, 166, 255, 0)',
    dimRgba: 'rgba(88, 166, 255, 0.28)',
    modelCode: 'Metal / WebGPU Subpixel Anti-Aliased',
    lore: 'Modern GPU-accelerated terminal emulators (Alacritty, Kitty, Ghostty, Warp) bypass legacy teletypes and CRT phosphor bloom entirely—rendering crisp subpixel-antialiased glyphs directly from glyph atlases at 120Hz on deep slate (#0D1117) canvases.',
  },
};

/** All projects. Pages get them sorted by `updatedAt` from content.ts. */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'hyperion-raft-mesh',
    title: 'Hyperion Distributed Raft Mesh',
    category: 'Systems',
    tags: ['Rust', 'TypeScript', 'WebGPU', 'gRPC'],
    shortDescription:
      'Deterministic consensus visualizer and sub-millisecond state replication engine handling 42,000+ concurrent cluster mutations per second with zero lock contention.',
    client: 'Vanguard Cloud Infrastructure',
    year: '2026',
    updatedAt: '2026-09-28',
    impactMetric: '68% P99 Tail Latency Reduction Across 18 Regions',
    thumbnail: distributedEngineImg,
    repoUrl: 'https://github.com/devninja/hyperion-raft-mesh',
    liveDomain: 'hyperion.devninja.dev',
    simulationType: 'mesh-topology',
    architectureSummary:
      'Hyperion replaces traditional mutex-bound consensus logs with a thread-per-core ring buffer written in Rust, paired with a 60fps WebGPU topology inspector that streams live append-entries RPC frames directly to browser workers.',
    benchmarks: [
      {
        label: 'P99 Commit Latency',
        value: '1.42 ms',
        delta: '-68% vs baseline',
      },
      {
        label: 'Cluster Throughput',
        value: '42.8k ops/s',
        delta: '+3.1x throughput',
      },
      {
        label: 'Telemetry Overhead',
        value: '0.18% CPU',
        delta: 'Zero-copy ring',
      },
    ],
    sections: [
      {
        heading: '01. Lock-Free Log Replication & Epoll Scheduling',
        paragraphs: [
          'Standard multi-threaded Raft implementations suffer from severe cache-line bouncing when thousands of client connections contend for the leader write-ahead log (WAL). In Hyperion, we partitioned the state machine across pinned CPU cores using io_uring and a single-producer single-consumer (SPSC) disruptor ring.',
          'Each follower replication stream reads directly from immutable memory-mapped segments, allowing slow or partitioned nodes to catch up without stalling the primary quorum commit path.',
        ],
        codeBlock: {
          filename: 'crates/consensus/src/wal_ring.rs',
          language: 'rust',
          caption:
            'Zero-copy WAL ring buffer slot reservation with atomic acquire/release semantics.',
          code: `pub struct WalRingBuffer<T, const N: usize> {
    buffer: UnsafeCell<[MaybeUninit<T>; N]>,
    write_idx: AtomicU64,
    committed_idx: AtomicU64,
}

impl<T: Copy, const N: usize> WalRingBuffer<T, N> {
    #[inline(always)]
    pub fn append_entry(&self, entry: T) -> u64 {
        let seq = self.write_idx.fetch_add(1, Ordering::Relaxed);
        let slot = (seq as usize) & (N - 1);
        unsafe {
            (*self.buffer.get())[slot].write(entry);
        }
        // Publish committed sequence with Release fence for follower readers
        self.committed_idx.store(seq + 1, Ordering::Release);
        seq
    }
}`,
        },
      },
      {
        heading: '02. Binary WebSocket Telemetry & Client Backpressure',
        paragraphs: [
          'To render 500+ active Raft nodes and thousands of in-flight heartbeat packets in the browser without triggering garbage collection pauses, the frontend pre-allocates a SharedArrayBuffer and decodes flat binary frames inside a dedicated Web Worker.',
          'When a network partition occurs in the interactive preview above, leader election timeouts are computed deterministically so engineers can replay split-brain recovery scenarios frame-by-frame.',
        ],
      },
    ],
  },
  {
    id: 'kinetix-shader-workstation',
    title: 'Kinetix Audio-Reactive Shader Synth',
    category: 'Creative WebGL',
    tags: ['GLSL', 'React 19', 'WebAudio', 'TypeScript'],
    shortDescription:
      'Node-based procedural GLSL raymarching workstation synchronized to real-time FFT spectral analysis with sub-2ms audio-to-photon latency.',
    client: 'Sonar Visual Lab',
    year: '2026',
    updatedAt: '2026-09-14',
    impactMetric: '120 FPS Sustained at 4K Resolution on Integrated GPUs',
    thumbnail: shaderSynthImg,
    repoUrl: 'https://github.com/devninja/kinetix-shader-synth',
    liveDomain: 'kinetix.devninja.dev',
    simulationType: 'shader-synth',
    architectureSummary:
      'Kinetix bridges modular synthesizer signal flow with real-time signed distance field (SDF) raymarching. Users patch frequency bands directly into shader uniforms without recompiling the fragment pipeline.',
    benchmarks: [
      { label: 'Frame Budget', value: '1.85 ms', delta: '120Hz locked' },
      {
        label: 'FFT Bin Resolution',
        value: '2048 bins',
        delta: '48kHz sample rate',
      },
      { label: 'Uniform Update Cost', value: '0.04 ms', delta: 'UBO batching' },
    ],
    sections: [
      {
        heading: '01. DAG-to-GLSL AST Compilation Pipeline',
        paragraphs: [
          'Traditional web node editors recompile the entire GLSL fragment shader string on every slider drag, causing visible frame drops. Kinetix separates structural graph topology changes from continuous parameter modulation by packing all modulation routings into a single Uniform Buffer Object (UBO).',
          'When a user connects an LFO or sub-bass envelope follower to a surface refraction index, only the 64-byte modulation matrix is uploaded to the GPU on the next requestAnimationFrame tick.',
        ],
        codeBlock: {
          filename: 'src/engine/shaderCompiler.ts',
          language: 'typescript',
          caption:
            'Uniform Buffer Object (UBO) float32 packing for zero-recompilation parameter modulation.',
          code: `export class ModulationMatrixUploader {
  private readonly scratch = new Float32Array(64);
  private readonly ubo: WebGLBuffer;

  constructor(private gl: WebGL2RenderingContext, program: WebGLProgram) {
    this.ubo = gl.createBuffer()!;
    const blockIdx = gl.getUniformBlockIndex(program, 'ModulationBlock');
    gl.uniformBlockBinding(program, blockIdx, 0);
    gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, this.ubo);
  }

  public syncAudioFrame(fftBands: Float32Array, time: number): void {
    this.scratch[0] = time;
    this.scratch.set(fftBands.subarray(0, 16), 4);
    this.gl.bindBuffer(this.gl.UNIFORM_BUFFER, this.ubo);
    this.gl.bufferSubData(this.gl.UNIFORM_BUFFER, 0, this.scratch);
  }
}`,
        },
      },
      {
        heading: '02. Temporal Anti-Aliasing & Distance Field Soft Shadows',
        paragraphs: [
          'By accumulating exponential moving averages across ping-pong framebuffer textures, Kinetix resolves razor-sharp specular highlights on procedural obsidian surfaces while keeping raymarching step counts under 48 iterations per pixel.',
        ],
      },
    ],
  },
  {
    id: 'aether-wasm-compiler',
    title: 'Aether Edge Wasm JIT Sandbox',
    category: 'Edge Compute',
    tags: ['WebAssembly', 'Go', 'Zig', 'TypeScript'],
    shortDescription:
      'Multi-tenant serverless isolate runtime executing untrusted user plugins in 480 microseconds with deterministic memory bounds and capability-based I/O.',
    client: 'Arcadia Edge Network',
    year: '2026',
    updatedAt: '2026-08-29',
    impactMetric: '94% Cold-Start Reduction vs Container Isolates',
    thumbnail: neuralCompilerImg,
    repoUrl: 'https://github.com/devninja/aether-wasm-sandbox',
    liveDomain: 'aether.devninja.dev',
    simulationType: 'wasm-pipeline',
    architectureSummary:
      'Aether compiles user-defined data transformation pipelines into WASI-compliant WebAssembly modules at the network edge, snapshotting initialized linear memory pages for instant copy-on-write instantiation.',
    benchmarks: [
      { label: 'Cold Start Time', value: '0.48 ms', delta: '-94% vs MicroVM' },
      {
        label: 'Memory Footprint',
        value: '1.2 MB',
        delta: 'Per active isolate',
      },
      { label: 'Sandbox Escapes', value: '0', delta: 'Formal WASI cap' },
    ],
    sections: [
      {
        heading: '01. Copy-on-Write Linear Memory Snapshots',
        paragraphs: [
          'Most serverless cold-start latency is spent running language runtime initializers before the first request handler even executes. Aether runs the module initialization phase once at deploy time, serializes the dirty 64KB WebAssembly linear memory pages, and maps them read-only into worker processes.',
          'Each incoming HTTP request receives a lightweight virtual memory mapping that faults in private pages only when the guest code mutates heap allocations.',
        ],
        codeBlock: {
          filename: 'runtime/isolate_snapshot.zig',
          language: 'zig',
          caption:
            'Deterministic fuel metering and page-fault copy-on-write arena reset between edge requests.',
          code: `pub fn resetIsolateArena(instance: *WasmInstance, snapshot: []const DirtyPage) !void {
    if (instance.fuel_consumed > instance.fuel_limit) {
        return error.ExecutionQuotaExceeded;
    }
    for (snapshot) |page| {
        const dest_offset = page.index * WASM_PAGE_SIZE;
        @memcpy(
            instance.linear_memory[dest_offset .. dest_offset + WASM_PAGE_SIZE],
            page.bytes,
        );
    }
    instance.stack_pointer = snapshot.initial_sp;
    instance.fuel_consumed = 0;
}`,
        },
      },
      {
        heading: '02. Deterministic Fuel Metering & Host Call Auditing',
        paragraphs: [
          'To prevent infinite loops or algorithmic complexity attacks in multi-tenant environments, Aether instruments every basic block jump during bytecode verification, yielding back to the async executor if an isolate exceeds its 5ms CPU slice.',
        ],
      },
    ],
  },
  {
    id: 'chronos-timeseries-db',
    title: 'Chronos Columnar Time-Series Engine',
    category: 'Systems',
    tags: ['C++20', 'SIMD', 'Arrow', 'React'],
    shortDescription:
      'Gorilla-compressed in-memory columnar storage engine with AVX-512 vectorized predicate pushdown for high-frequency industrial IoT sensor streams.',
    client: 'Helios Energy Grid',
    year: '2025',
    updatedAt: '2026-07-19',
    impactMetric: '14.2:1 Lossless Compression Ratio on 10kHz Telemetry',
    thumbnail: distributedEngineImg,
    repoUrl: 'https://github.com/devninja/chronos-tsdb',
    liveDomain: 'chronos.devninja.dev',
    simulationType: 'mesh-topology',
    architectureSummary:
      'Designed for substation synchrophasor telemetry, Chronos packs delta-of-delta timestamps and XOR-encoded IEEE 754 floats into cache-aligned 64-byte blocks.',
    benchmarks: [
      {
        label: 'Scan Bandwidth',
        value: '18.4 GB/s',
        delta: 'AVX-512 vectorized',
      },
      {
        label: 'Storage Footprint',
        value: '1.12 bytes/pt',
        delta: '14.2:1 compression',
      },
      { label: 'Query P95', value: '4.8 ms', delta: '100M row aggregation' },
    ],
    sections: [
      {
        heading: '01. SIMD Vectorized Bit-Unpacking',
        paragraphs: [
          'Rather than materializing decompressed rows in heap memory, Chronos evaluates range filters directly on compressed bitstreams using 512-bit SIMD registers, skipping 98% of irrelevant time partitions during downsample queries.',
        ],
        codeBlock: {
          filename: 'src/storage/xor_codec.ts',
          language: 'typescript',
          caption:
            'TypeScript reference implementation of delta-of-delta timestamp encoding used by the browser query inspector.',
          code: `export function encodeDeltaOfDelta(timestamps: Int32Array): Int32Array {
  const out = new Int32Array(timestamps.length);
  if (timestamps.length === 0) return out;
  out[0] = timestamps[0];
  let prevDelta = 0;
  for (let i = 1; i < timestamps.length; i++) {
    const delta = timestamps[i] - timestamps[i - 1];
    out[i] = delta - prevDelta;
    prevDelta = delta;
  }
  return out;
}`,
        },
      },
    ],
  },
  {
    id: 'lumina-cad-viewport',
    title: 'Lumina Collaborative Sub-D CAD Viewport',
    category: 'Creative WebGL',
    tags: ['Three.js', 'WebGPU', 'CRDT', 'TypeScript'],
    shortDescription:
      'Browser-native subdivision surface modeler with conflict-free multiplayer mesh editing and real-time studio HDR environment path-tracing.',
    client: 'Atelier Forma Studio',
    year: '2025',
    updatedAt: '2026-06-05',
    impactMetric:
      'Zero-Conflict Concurrent Editing for 32 Industrial Designers',
    thumbnail: shaderSynthImg,
    repoUrl: 'https://github.com/devninja/lumina-cad',
    liveDomain: 'lumina.devninja.dev',
    simulationType: 'shader-synth',
    architectureSummary:
      'Lumina pairs half-edge mesh topology data structures with a state-based Yjs CRDT layer, enabling multiple industrial designers to crease edges and sculpt B-splines simultaneously.',
    benchmarks: [
      {
        label: 'Subdivision Eval',
        value: '2.1 ms',
        delta: 'Compute shader Catmull',
      },
      {
        label: 'CRDT Sync Payload',
        value: '148 bytes',
        delta: 'Delta-compressed',
      },
      { label: 'Max Polygons', value: '4.2M tris', delta: '60fps viewport' },
    ],
    sections: [
      {
        heading: '01. Half-Edge Mesh CRDT Reconciliation',
        paragraphs: [
          'Representing 3D geometry in a collaborative document requires maintaining topological invariants even when two users split adjacent faces concurrently. Lumina assigns deterministic Lamport timestamps to half-edge twins and resolves non-manifold collisions automatically.',
        ],
      },
    ],
  },
  {
    id: 'veritas-zk-prover',
    title: 'Veritas Client-Side WebGPU Prover',
    category: 'Edge Compute',
    tags: ['WebGPU', 'Rust', 'Wasm', 'Cryptography'],
    shortDescription:
      'Hardware-accelerated multi-scalar multiplication (MSM) and Number Theoretic Transform (NTT) pipeline running zero-knowledge proofs directly inside client browsers.',
    client: 'ZK-Protocol Labs',
    year: '2025',
    updatedAt: '2026-05-12',
    impactMetric: '8.4x Faster Client Proof Generation vs Multi-Threaded Wasm',
    thumbnail: neuralCompilerImg,
    repoUrl: 'https://github.com/devninja/veritas-webgpu-prover',
    liveDomain: 'veritas.devninja.dev',
    simulationType: 'wasm-pipeline',
    architectureSummary:
      'By offloading Pippenger’s bucket accumulation algorithm to WebGPU compute shaders, Veritas generates Groth16 and Plonk proofs on consumer laptops in under 1.8 seconds.',
    benchmarks: [
      { label: '2^20 MSM Time', value: '1.74 s', delta: '8.4x speedup' },
      {
        label: 'Shader Workgroups',
        value: '256 threads',
        delta: 'Shared mem butterfly',
      },
      {
        label: 'Client Privacy',
        value: '100% Local',
        delta: 'Zero server witness',
      },
    ],
    sections: [
      {
        heading: '01. Finite Field Arithmetic in WGSL Compute Shaders',
        paragraphs: [
          'Because WGSL lacks native 256-bit integer types, Veritas implements Montgomery multiplication over 8x32-bit limbs in workgroup shared memory, eliminating global VRAM bandwidth bottlenecks during butterfly stages.',
        ],
      },
    ],
  },
];

/** All blog posts. Pages get them sorted by `updatedAt` from content.ts. */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'modular-architecture-in-full-stack-systems',
    title:
      'Modular Architecture in Full-Stack Systems: The Complete Field Guide',
    date: '2026-09-30',
    updatedAt: '2026-09-30',
    readTime: '15 min read',
    topic: 'Systems Architecture',
    subtitle: 'Updated 2026-09-30 · 15 min read · Systems Architecture',
    excerpt:
      'An exhaustive deep-dive analysis of why decoupling backend services, enforcing strict hexagonal module boundaries, and isolating domain state prevents catastrophic technical debt at scale.',
    thumbnail: blogArchImg,
    fullContent: {
      paragraphs: [
        'Monolithic patterns often start deceptively simple during the seed stage of a startup, but inevitably drift into tangled, cyclic dependency trees as headcount crosses twenty engineers. By applying the Single Responsibility Principle (SRP) and Hexagonal Ports-and-Adapters boundaries at both the class and package level, we isolate failure domains and make deterministic testing frictionless.',
        'CHAPTER 1: THE ANATOMY OF DEPENDENCY DRIFT — In a traditional layered web application, controllers talk directly to ORM entities, and UI components import transport DTOs directly from API client singletons. Within six months, changing a single PostgreSQL column type cascades into forty-two broken React components and forces coordinated lockstep deployments across three teams.',
        'To arrest this entropy, every domain module must declare an explicit public contract (its Inbound and Outbound Ports) while hiding its internal persistence schema, caching strategy, and retry state machines inside private package visibility.',
        'CHAPTER 2: ZERO-LEAKAGE BOUNDARY ENFORCEMENT — Rather than relying on code review politeness to keep modules decoupled, we enforce architectural boundaries at compile time using workspace dependency graphs in Rust Cargo workspaces and TypeScript Project References.',
        'When the Billing Engine needs customer entitlement state from the Identity Service, it never queries the users table directly. Instead, it consumes an immutable, versioned Domain Event or invokes a narrow capability trait injected at composition root initialization.',
        'CHAPTER 3: BACKPRESSURE & DETERMINISTIC RETRY BUDABOUT_MASONRYS — Decoupled modules must also protect themselves against cascading latency amplification. If a downstream analytics sink stalls, an unbounded async channel will rapidly exhaust heap memory across the entire node process.',
        'By placing bounded ring buffers with explicit drop-oldest or circuit-breaker semantics at every inter-module boundary, we guarantee that critical user mutations remain sub-millisecond even during partial infrastructure brownouts.',
        'CHAPTER 4: PRODUCTION MIGRATION TELEMETRY — Over a 14-month refactoring initiative across 380,000 lines of production TypeScript and Rust, transitioning from a shared-database monolith to strict modular boundaries reduced CI build times by 74%, eliminated cross-team merge conflicts, and cut P99 API tail latency from 48ms to 3.2ms.',
        'CHAPTER 5: PRACTICAL CHECKLIST FOR ARCHITECTS — (1) Ban barrel index.ts files that re-export internal helpers. (2) Require every module to pass contract tests using an in-memory fake adapter before touching Docker or network sockets. (3) Measure module coupling weekly using afferent and efferent instability metrics.',
      ],
      codeSnippet: {
        language: 'python',
        code: `# Example strict modular boundary with Protocol ports
from typing import Protocol, Iterable

class TelemetryRecord:
    def __init__(self, timestamp_ns: int, metric: str, value: float):
        self.timestamp_ns = timestamp_ns
        self.metric = metric
        self.value = value

class ParserPort(Protocol):
    def parse_frame(self, raw_bytes: bytes) -> Iterable[TelemetryRecord]:
        ...

class StorageSinkPort(Protocol):
    def commit_batch(self, records: list[TelemetryRecord]) -> int:
        ...

class DataPipeline:
    def __init__(self, parser: ParserPort, sink: StorageSinkPort, batch_limit: int = 256):
        self.parser = parser
        self.sink = sink
        self.batch_limit = batch_limit

    def ingest_payload(self, raw_bytes: bytes) -> int:
        staged: list[TelemetryRecord] = []
        committed = 0
        for rec in self.parser.parse_frame(raw_bytes):
            staged.append(rec)
            if len(staged) >= self.batch_limit:
                committed += self.sink.commit_batch(staged)
                staged.clear()
        if staged:
            committed += self.sink.commit_batch(staged)
        return committed`,
      },
      keyTakeaways: [
        'Enforce module boundaries at compile time via workspace dependency rules rather than convention.',
        'Invert I/O dependencies using narrow Protocol / Trait interfaces so domain logic stays 100% pure.',
        'Bound every inter-module queue with explicit backpressure policies to prevent cascading memory exhaustion.',
        'Keep domain models decoupled from wire serialization formats (Protobuf/JSON) and database ORM rows.',
      ],
    },
  },
  {
    id: 'zero-allocation-state-machines',
    title: 'Designing Zero-Allocation State Machines in TypeScript and Rust',
    date: '2026-09-18',
    updatedAt: '2026-09-18',
    readTime: '7 min read',
    topic: 'Systems Architecture',
    subtitle: 'Updated 2026-09-18 · 7 min read · Systems Architecture',
    excerpt:
      'Why garbage collection pauses silently destroy 120fps web applications and distributed telemetry pipelines—and how pre-allocated typed ring buffers eliminate p99 jitter.',
    thumbnail: blogArchImg,
    fullContent: {
      paragraphs: [
        'When building interactive engineering tools that process tens of thousands of state transitions per second, the biggest bottleneck is rarely raw arithmetic—it is heap allocation churn. Every ephemeral object literal or closure allocated inside a 120Hz render loop eventually triggers a major mark-sweep garbage collection pause.',
        'By flattening hierarchical domain objects into Structure-of-Arrays (SoA) layouts backed by pre-allocated Float64Array and Int32Array slabs, we achieve deterministic memory locality that both V8 TurboFan and LLVM can auto-vectorize.',
        'In our production rollout across the Hyperion telemetry inspector, migrating from immutable JavaScript object trees to an indexed arena allocator dropped 99th-percentile frame times from 19.4ms to 1.6ms.',
        'Furthermore, storing node edges as contiguous Uint32 index pairs allows the entire state machine snapshot to be transferred across Web Worker boundaries in zero milliseconds via SharedArrayBuffer without structured clone serialization overhead.',
        'When debugging complex distributed state transitions, deterministic memory layouts also allow us to dump the raw 64KB arena buffer directly to disk and replay the exact sequence of mutations frame-by-frame.',
      ],
      codeSnippet: {
        language: 'typescript',
        code: `// Structure-of-Arrays (SoA) Node Arena — Zero GC pressure during 120Hz tick
export class NodeArena {
  public readonly x: Float32Array;
  public readonly y: Float32Array;
  public readonly vx: Float32Array;
  public readonly vy: Float32Array;
  public readonly state: Uint8Array;

  constructor(public readonly capacity: number) {
    const buffer = new ArrayBuffer(capacity * 17);
    this.x = new Float32Array(buffer, 0, capacity);
    this.y = new Float32Array(buffer, capacity * 4, capacity);
    this.vx = new Float32Array(buffer, capacity * 8, capacity);
    this.vy = new Float32Array(buffer, capacity * 12, capacity);
    this.state = new Uint8Array(buffer, capacity * 16, capacity);
  }
}`,
      },
      keyTakeaways: [
        'Pre-allocate contiguous ArrayBuffers at boot time rather than instantiating per-frame objects.',
        'Use generational handle indices (uint32) instead of object references to prevent dangling pointers.',
        'Profile allocation timelines in Chrome DevTools using the Allocation Sampling profiler under realistic load.',
      ],
    },
  },
  {
    id: 'sub-2ms-webgl-ui-compositing',
    title: 'Sub-2ms WebGL & DOM Hybrid Compositing Without Layout Thrashing',
    date: '2026-08-04',
    updatedAt: '2026-08-04',
    readTime: '6 min read',
    topic: 'Graphics Engineering',
    subtitle: 'Updated 2026-08-04 · 6 min read · Graphics Engineering',
    excerpt:
      'Synchronizing crisp HTML typography overlays with 120Hz procedural shaders using compositor-only transforms and OffscreenCanvas worker pipelines.',
    thumbnail: shaderSynthImg,
    fullContent: {
      paragraphs: [
        'Combining high-density technical typography with real-time WebGL canvases often produces a jarring 1-frame lag when users pan or zoom the viewport. This desynchronization happens because main-thread DOM layout recalculations lag behind the GPU command queue.',
        'To lock DOM annotations to 3D world-space coordinates with zero jitter, we compute camera projection matrices on the main thread and apply strictly compositor-only CSS transforms (translate3d) via CSS custom properties, bypassing layout and paint phases entirely.',
      ],
      keyTakeaways: [
        'Never animate top, left, width, or height—restrict interactive motion to transform and opacity.',
        'Use OffscreenCanvas inside a dedicated worker for heavy shader compilation so UI buttons respond in under 16ms.',
        'Respect prefers-reduced-motion media queries by offering instantaneous state transitions.',
      ],
    },
  },
  {
    id: 'crt-phosphor-optics-in-modern-css',
    title:
      'Simulating Vintage P31 & P3 CRT Phosphor Optics in Pure CSS and WebGL',
    date: '2026-06-22',
    updatedAt: '2026-06-22',
    readTime: '5 min read',
    topic: 'Creative Engineering',
    subtitle: 'Updated 2026-06-22 · 5 min read · Creative Engineering',
    excerpt:
      'A deep dive into the physics of 1980s IBM 5151 and DEC VT220 monochrome displays, scanline interference patterns, and sub-pixel bloom shaders.',
    thumbnail: workspaceImg,
    fullContent: {
      paragraphs: [
        'Modern LCD and OLED panels render pixels as razor-sharp rectangular grids, whereas vintage cathode-ray tubes excited continuous phosphor coatings with a focused electron beam. Recreating that tactile warmth requires layering subtle horizontal scanline attenuation with multi-radius Gaussian text-shadow bloom.',
        'Hint: When the top toggle switch is in Dark Mode (    O), click the right side 3 times in a row to launch our live CRT Terminal Mode.',
      ],
      keyTakeaways: [
        'Pair 525nm green (#00FF41) or 590nm amber (#FFB000) with dark scanline gradients to preserve WCAG contrast.',
        'Keep vignette curvature subtle so terminal command legibility remains crisp across all viewport sizes.',
      ],
    },
  },
  {
    id: 'deterministic-simulation-testing',
    title:
      'Deterministic Simulation Testing for Multiplayer Collaborative Apps',
    date: '2026-04-11',
    updatedAt: '2026-04-11',
    readTime: '8 min read',
    topic: 'Distributed Systems',
    subtitle: 'Updated 2026-04-11 · 8 min read · Distributed Systems',
    excerpt:
      'How we caught 14 subtle CRDT edge-case race conditions before production by fuzzing virtualized network topologies with seeded pseudo-random clocks.',
    thumbnail: distributedEngineImg,
    fullContent: {
      paragraphs: [
        'Integration tests that rely on real wall-clock timers and localhost sockets rarely trigger the exact packet reordering that corrupts distributed state in production. By abstracting time, network I/O, and entropy behind a deterministic simulator interface, we can execute 50,000 virtual hours of packet loss and split-brain heals in 12 seconds on CI.',
        'Whenever an invariant fails, the single 64-bit PRNG seed reproduces the exact microsecond interleaving on any developer laptop.',
      ],
      keyTakeaways: [
        'Inject virtual clock and network transport traits into every consensus and CRDT module.',
        'Assert state convergence invariants after every simulated partition heal.',
      ],
    },
  },
  {
    id: 'wasi-capability-security-at-the-edge',
    title: 'Capability-Based Sandboxing with WebAssembly Component Model',
    date: '2026-02-27',
    updatedAt: '2026-02-27',
    readTime: '6 min read',
    topic: 'Edge Compute',
    subtitle: 'Updated 2026-02-27 · 6 min read · Edge Compute',
    excerpt:
      'Eliminating ambient authority in multi-tenant serverless runtimes using fine-grained WASI virtual file descriptors and deterministic fuel quotas.',
    thumbnail: neuralCompilerImg,
    fullContent: {
      paragraphs: [
        'Traditional POSIX containers grant processes ambient authority over the filesystem and network namespace unless restricted by complex seccomp-bpf filters. WebAssembly flips this security model on its head: a module has zero access to the outside world unless explicitly handed an unforgeable capability handle.',
        'In Aether, we bind per-request HTTP outbound policies directly to virtualized WASI socket descriptors, preventing SSRF attacks by construction.',
      ],
      keyTakeaways: [
        'Never expose raw host syscalls to untrusted guest bytecode.',
        'Combine copy-on-write memory snapshots with fuel-based preemption to guarantee strict tenant isolation.',
      ],
    },
  },
  {
    id: 'avx512-bitpacking-timeseries',
    title: 'Vectorized Gorilla Compression with AVX-512 & WebAssembly SIMD',
    date: '2026-01-14',
    updatedAt: '2026-01-14',
    readTime: '9 min read',
    topic: 'Performance Engineering',
    subtitle: 'Updated 2026-01-14 · 9 min read · Performance Engineering',
    excerpt:
      'Compressing 10kHz industrial telemetry streams down to 1.12 bytes per sample while sustaining 18.4 GB/s predicate scan throughput.',
    thumbnail: blogArchImg,
    fullContent: {
      paragraphs: [
        'Floating-point sensor readings from adjacent millisecond ticks share high prefix and suffix bit similarity. By XORing consecutive IEEE 754 values and packing non-zero bit windows into SIMD-aligned control words, we reduce memory bandwidth pressure by an order of magnitude.',
        'Even inside browser dashboards, 128-bit WebAssembly SIMD intrinsics allow decoding 4 million data points in under 6 milliseconds.',
      ],
      keyTakeaways: [
        'Align compressed block headers on 64-byte cache lines to eliminate unaligned load penalties.',
        'Push min/max block metadata predicates down to the storage layer before unpacking bitstreams.',
      ],
    },
  },
];

/** The About page grid's blocks, in display order. */
export const ABOUT_MASONRY: MasonryBlock[] = [
  {
    id: 'bio-lead',
    type: 'prose',
    spanClass: 'md:col-span-2',
    kicker: '01. Engineering Philosophy',
    title: 'Dev Ninja — Bridging Systems Rigor with Tactile Interface Craft',
    body: 'I am Alex Vance (Dev Ninja), a Staff Full-Stack & Creative Systems Engineer based in San Francisco. Over the past 9 years, I have architected low-latency distributed backends in Rust and Go while crafting 120fps WebGL and React interfaces that feel like physical precision instruments. I believe software should respect both the machine’s hardware constraints and the human operator’s attention.',
  },
  {
    id: 'workspace-photo',
    type: 'image',
    spanClass: 'md:col-span-1 md:row-span-2',
    title: 'Acoustic & Hardware Lab',
    imageUrl: workspaceImg,
    imageAlt:
      'Minimalist studio desk featuring a modular analog synthesizer, matte black pour-over kettle, and custom mechanical keyboard',
    imageCaption:
      'Dev Ninja SF Studio — Eurorack modular synthesis & custom split-ergo firmware prototyping.',
    metaLine: '37.7749° N · 122.4194° W',
  },
  {
    id: 'hobby-synth',
    type: 'hobby-note',
    spanClass: 'md:col-span-1',
    kicker: '02. Off-Screen Pursuits',
    title: 'Eurorack DSP & Mechanical Keyboards',
    body: 'When away from distributed systems, I solder custom STM32 Eurorack audio oscillators, machine gasket-mounted aluminum keyboards, and dial in 9-bar lever espresso extractions with Bluetooth pressure profiling.',
    metaLine: 'Hardware · Acoustics · Espresso Telemetry',
  },
  {
    id: 'recruiter-stack',
    type: 'prose',
    spanClass: 'md:col-span-1',
    kicker: '03. Core Technical Matrix',
    title: 'Production Stack & Leadership',
    body: 'Languages: Rust, TypeScript, Go, C++20, GLSL/WGSL, SQL. Architecture: Distributed Consensus (Raft/CRDTs), WebGPU/WebGL, React 19, Node/Express, Kubernetes, WebAssembly Edge Isolates. Led teams of 6–14 engineers from 0-to-1 through Series C scale.',
    metaLine: 'Staff IC / Tech Lead · Open to Select Roles',
  },
  {
    id: 'photo-calipers',
    type: 'image',
    spanClass: 'md:col-span-1',
    title: 'Precision CAD & Firmware',
    imageUrl: blogArchImg,
    imageAlt:
      'Engineering calipers and anodized mechanical keyboard on dark slate desk',
    imageCaption:
      'Every micro-interaction is measured with the same tolerance as physical industrial design.',
    metaLine: 'Leica 35mm · Studio Archive',
  },
  {
    id: 'testimonial-proof',
    type: 'metric-proof',
    spanClass: 'md:col-span-2',
    kicker: '04. Peer & Executive Endorsements',
    title:
      '“Dev Ninja re-architected our core telemetry pipeline and cut P99 latency by 68% in one quarter.”',
    body: '“Before bringing Alex on board, our real-time topology dashboard froze whenever cluster size exceeded 80 nodes. He replaced the JSON polling layer with a zero-copy Rust + WebGPU stream, enabling 500-node live inspection at 60fps and directly unblocking $4.2M in enterprise contracts.”',
    metaLine:
      'Elena Rostova · VP of Engineering, Vanguard Cloud Infrastructure',
  },
];
