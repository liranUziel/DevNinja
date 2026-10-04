import React, { useState, useEffect, useRef } from 'react';
import {
  PHOSPHOR_STYLES,
  PROJECTS,
  BLOG_POSTS,
  PhosphorColor,
  BlogPost,
  ProjectItem,
} from '../data/portfolioData';

interface TerminalLine {
  id: string;
  type: 'system' | 'input' | 'output' | 'error';
  text: string;
}

interface TerminalModeProps {
  phosphor: PhosphorColor;
  onChangePhosphor: (color: PhosphorColor) => void;
  onExit: () => void;
}

interface ReadingSession {
  kind: 'blog' | 'project';
  blog?: BlogPost;
  project?: ProjectItem;
  index: number;
  expanded: boolean;
  scrollOffset: number;
  statusNotice?: string;
}

const BOX_INNER_WIDTH = 73; // Matches ┌─────────────────────────────────────────────────────────────────────────┐
const VIEWPORT_LINE_COUNT = 13;

function padLine(content: string): string {
  const truncated =
    content.length > BOX_INNER_WIDTH
      ? content.slice(0, BOX_INNER_WIDTH)
      : content.padEnd(BOX_INNER_WIDTH, ' ');
  return `│${truncated}│`;
}

function wrapText(text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxWidth) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [''];
}

function formatLabeledBlock(label: string, value: string): string[] {
  const prefix = `  ${label.padEnd(13, ' ')}`; // 15 chars
  const maxContentWidth = BOX_INNER_WIDTH - prefix.length - 2; // 56 chars
  const wrapped = wrapText(value, maxContentWidth);
  return wrapped.map((line, i) =>
    padLine(`${i === 0 ? prefix : ' '.repeat(prefix.length)}${line}`)
  );
}

function buildContentLinesForSession(session: ReadingSession): string[] {
  const bodyLines: string[] = [];

  if (session.kind === 'blog' && session.blog) {
    const post = session.blog;

    // Always include all paragraphs so the full blog post is immediately scrollable
    post.fullContent.paragraphs.forEach((para, pIdx) => {
      const wrappedPara = wrapText(para, BOX_INNER_WIDTH - 6);
      wrappedPara.forEach((line, lIdx) => {
        const lead = pIdx === 0 && lIdx === 0 ? '  > ' : '    ';
        bodyLines.push(`${lead}${line}`);
      });
      bodyLines.push('');
    });

    if (post.fullContent.codeSnippet) {
      bodyLines.push(`    \`\`\`${post.fullContent.codeSnippet.language}`);
      const codeLines = post.fullContent.codeSnippet.code.split('\n');
      for (const cLine of codeLines) {
        bodyLines.push(`    ${cLine.slice(0, BOX_INNER_WIDTH - 6)}`);
      }
      bodyLines.push('    ```');
      bodyLines.push('');
    }

    if (post.fullContent.keyTakeaways.length > 0) {
      bodyLines.push('  KEY ARCHITECTURAL TAKEAWAYS:');
      for (const item of post.fullContent.keyTakeaways) {
        const wrappedItem = wrapText(`* ${item}`, BOX_INNER_WIDTH - 6);
        wrappedItem.forEach((line) => bodyLines.push(`    ${line}`));
      }
      bodyLines.push('');
    }
  } else if (session.kind === 'project' && session.project) {
    const project = session.project;
    const summaryWrapped = wrapText(
      project.architectureSummary,
      BOX_INNER_WIDTH - 6
    );
    summaryWrapped.forEach((line, idx) => {
      bodyLines.push(`${idx === 0 ? '  > ' : '    '}${line}`);
    });
    bodyLines.push('');

    bodyLines.push('  VERIFIED PRODUCTION BENCHMARKS:');
    for (const bm of project.benchmarks) {
      bodyLines.push(`    * ${bm.label}: ${bm.value} (${bm.delta})`);
    }
    bodyLines.push('');

    for (const sec of project.sections) {
      bodyLines.push(`  ${sec.heading}`);
      for (const para of sec.paragraphs) {
        wrapText(para, BOX_INNER_WIDTH - 6).forEach((l) =>
          bodyLines.push(`    ${l}`)
        );
      }
      bodyLines.push('');
      if (sec.codeBlock) {
        bodyLines.push(`    \`\`\`${sec.codeBlock.language}`);
        sec.codeBlock.code.split('\n').forEach((cLine) => {
          bodyLines.push(`    ${cLine.slice(0, BOX_INNER_WIDTH - 6)}`);
        });
        bodyLines.push('    ```');
        bodyLines.push('');
      }
    }
  }

  return bodyLines;
}

function renderInteractiveReadingBox(session: ReadingSession): {
  boxText: string;
  maxScroll: number;
} {
  const topBorder = `┌${'─'.repeat(BOX_INNER_WIDTH)}┐`;
  const midBorder = `├${'─'.repeat(BOX_INNER_WIDTH)}┤`;
  const botBorder = `└${'─'.repeat(BOX_INNER_WIDTH)}┘`;
  const emptyRow = padLine('');

  const isBlog = session.kind === 'blog' && session.blog;
  const leftHeader = isBlog
    ? ' [READING MODE: BLOG]'
    : ' [READING MODE: PROJECT]';
  const rightHeader = `[POST ID: #${String(session.index + 1).padStart(2, '0')}]`;
  const headerSpaces = Math.max(
    1,
    BOX_INNER_WIDTH - leftHeader.length - rightHeader.length
  );
  const headerRow = `│${leftHeader}${' '.repeat(headerSpaces)}${rightHeader}│`;

  const title = isBlog ? session.blog!.title : session.project!.title;
  const subtitle = isBlog
    ? session.blog!.subtitle
    : `${session.project!.client} · ${session.project!.impactMetric}`;
  const description = isBlog
    ? session.blog!.excerpt
    : session.project!.shortDescription;
  const tags = isBlog
    ? session
        .blog!.topic.split(/\s+/)
        .concat(['Architecture', 'CleanCode'])
        .slice(0, 3)
        .map((t) => `[${t}]`)
        .join(' ')
    : session.project!.tags.map((t) => `[${t}]`).join(' ');

  const allBodyLines = buildContentLinesForSession(session);
  const activeViewportSize = session.expanded
    ? Math.max(VIEWPORT_LINE_COUNT, allBodyLines.length)
    : VIEWPORT_LINE_COUNT;
  const maxScroll = Math.max(0, allBodyLines.length - activeViewportSize);
  const clampedOffset = Math.min(Math.max(0, session.scrollOffset), maxScroll);
  const visibleSlice = allBodyLines.slice(
    clampedOffset,
    clampedOffset + activeViewportSize
  );

  while (visibleSlice.length < activeViewportSize) {
    visibleSlice.push('');
  }

  // Compute ASCII scrollbar thumb position along the right border
  const thumbRowIdx =
    maxScroll > 0
      ? Math.round((clampedOffset / maxScroll) * (activeViewportSize - 1))
      : -1;

  const renderedBodyRows = visibleSlice.map((line, idx) => {
    const truncated =
      line.length > BOX_INNER_WIDTH
        ? line.slice(0, BOX_INNER_WIDTH)
        : line.padEnd(BOX_INNER_WIDTH, ' ');
    const rightBorderChar = idx === thumbRowIdx ? '█' : '│';
    return `│${truncated}${rightBorderChar}`;
  });

  const scrollIndicator =
    maxScroll > 0
      ? `[Lines ${clampedOffset + 1}-${Math.min(
          allBodyLines.length,
          clampedOffset + activeViewportSize
        )} of ${allBodyLines.length}]`
      : `[All ${allBodyLines.length} Lines Shown]`;

  const footerPromptText = session.statusNotice
    ? `  [+] ${session.statusNotice}`
    : session.expanded
    ? `  [+] Expanded Full View ${scrollIndicator}. Press 'e' for paged view or 'b' to exit.`
    : `  [+] Scroll with j/k or ↑/↓ ${scrollIndicator}. Press 'e' to expand all or 'b' to list.`;

  const rows: string[] = [
    topBorder,
    headerRow,
    midBorder,
    emptyRow,
    ...formatLabeledBlock('TITLE:', title),
    ...formatLabeledBlock('SUBTITLE:', subtitle),
    emptyRow,
    ...formatLabeledBlock('DESCRIPTION:', description),
    emptyRow,
    ...formatLabeledBlock('TAGS:', tags),
    emptyRow,
    midBorder,
    emptyRow,
    ...renderedBodyRows,
    emptyRow,
    padLine(footerPromptText),
    emptyRow,
    midBorder,
    padLine(
      ' ACTIONS: [j/k or ↑/↓] Scroll  [e] Expand Full  [s] Share  [b] Back to Index'
    ),
    botBorder,
  ];

  return { boxText: rows.join('\n'), maxScroll };
}

const INITIAL_BOOT_LINES: TerminalLine[] = [
  {
    id: 'boot-1',
    type: 'system',
    text: 'DEV-NINJA TERMINAL v4.20 · UNIX VFS INITIALIZED',
  },
  {
    id: 'boot-2',
    type: 'output',
    text: 'Type "help" for commands, "ls" to inspect files, or press Right Arrow (->) / Tab while typing to autocomplete.',
  },
];

export const TerminalMode: React.FC<TerminalModeProps> = ({
  phosphor,
  onChangePhosphor,
  onExit,
}) => {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_BOOT_LINES);
  const [inputValue, setInputValue] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);

  // Locked Interactive Reading Mode State (for 'cat <name>')
  const [readingSession, setReadingSession] = useState<ReadingSession | null>(
    null
  );

  // Autocomplete Menu State (triggered by Right Arrow '->' or 'Tab')
  const [acMatches, setAcMatches] = useState<string[]>([]);
  const [acQuery, setAcQuery] = useState<string>('');
  const [acPrefixCmd, setAcPrefixCmd] = useState<string>('');
  const [acSelectedIdx, setAcSelectedIdx] = useState<number>(0);

  // Hidden Easter Egg States: 'sl' ASCII Steam Locomotive & 'play' ASCII Pong
  const [isTrainRunning, setIsTrainRunning] = useState(false);
  const [trainCol, setTrainCol] = useState(72);
  const [isPongRunning, setIsPongRunning] = useState(false);
  const [pongFrame, setPongFrame] = useState<string>('');

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isModern = phosphor === 'modern';

  // Sync CSS variables on document.documentElement whenever phosphor changes
  useEffect(() => {
    const config = PHOSPHOR_STYLES[phosphor];
    document.documentElement.style.setProperty('--term-color', config.hex);
    document.documentElement.style.setProperty('--term-glow', config.glowRgba);
    document.documentElement.style.setProperty('--term-dim', config.dimRgba);
  }, [phosphor]);

  // Auto-scroll to bottom when lines or autocomplete update
  useEffect(() => {
    if (!isTrainRunning && !isPongRunning && !readingSession) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [lines, acMatches, isTrainRunning, isPongRunning, readingSession]);

  // Focus input when in normal command mode
  useEffect(() => {
    if (!isTrainRunning && !isPongRunning && !readingSession) {
      inputRef.current?.focus();
    }
  }, [isTrainRunning, isPongRunning, readingSession]);

  // Locked Keyboard Handler when in [READING MODE] (cat <blog/project>)
  useEffect(() => {
    if (!readingSession) return;

    const { maxScroll } = renderInteractiveReadingBox(readingSession);

    const handleReadingKeys = (e: KeyboardEvent) => {
      if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowDown') {
        e.preventDefault();
        setReadingSession((prev) =>
          prev
            ? {
                ...prev,
                scrollOffset: Math.min(maxScroll, prev.scrollOffset + 1),
                statusNotice: undefined,
              }
            : null
        );
      } else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowUp') {
        e.preventDefault();
        setReadingSession((prev) =>
          prev
            ? {
                ...prev,
                scrollOffset: Math.max(0, prev.scrollOffset - 1),
                statusNotice: undefined,
              }
            : null
        );
      } else if (e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        setReadingSession((prev) =>
          prev
            ? {
                ...prev,
                expanded: !prev.expanded,
                scrollOffset: 0,
                statusNotice: !prev.expanded
                  ? 'Expanded full article. Use j/k or ↑/↓ to scroll.'
                  : 'Collapsed to excerpt view.',
              }
            : null
        );
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        const slug =
          readingSession.kind === 'blog'
            ? readingSession.blog?.id
            : readingSession.project?.id;
        const shareUrl = `https://devninja.dev/${readingSession.kind}/${slug}`;
        navigator.clipboard?.writeText(shareUrl);
        setReadingSession((prev) =>
          prev
            ? {
                ...prev,
                statusNotice: `Copied share URL: ${shareUrl}`,
              }
            : null
        );
      } else if (
        e.key === 'b' ||
        e.key === 'B' ||
        e.key === 'q' ||
        e.key === 'Q' ||
        e.key === 'Escape'
      ) {
        e.preventDefault();
        setReadingSession(null);
      }
    };

    window.addEventListener('keydown', handleReadingKeys);
    return () => window.removeEventListener('keydown', handleReadingKeys);
  }, [readingSession]);

  // Hidden Command #2: 'sl' Steam Locomotive Animation Effect
  useEffect(() => {
    if (!isTrainRunning) return;
    setTrainCol(68);
    const interval = setInterval(() => {
      setTrainCol((prev) => {
        if (prev <= -56) {
          clearInterval(interval);
          setIsTrainRunning(false);
          return 68;
        }
        return prev - 3;
      });
    }, 55);
    return () => clearInterval(interval);
  }, [isTrainRunning]);

  // Hidden Command #1: 'play' Interactive ASCII Pong Game Loop
  useEffect(() => {
    if (!isPongRunning) return;

    const courtWidth = 58;
    const courtHeight = 15;
    const paddleHeight = 4;

    let playerY = 5;
    let cpuY = 5;
    let ballX = Math.floor(courtWidth / 2);
    let ballY = Math.floor(courtHeight / 2);
    let velX = -1;
    let velY = 1;
    let playerScore = 0;
    let cpuScore = 0;

    const handlePongKeys = (e: KeyboardEvent) => {
      if (e.key === 'q' || e.key === 'Q' || e.key === 'Escape') {
        e.preventDefault();
        setIsPongRunning(false);
        return;
      }
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        playerY = Math.max(0, playerY - 1);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        playerY = Math.min(courtHeight - paddleHeight, playerY + 1);
      }
    };

    window.addEventListener('keydown', handlePongKeys);

    const tick = setInterval(() => {
      ballX += velX;
      ballY += velY;

      if (ballY <= 0) {
        ballY = 0;
        velY = 1;
      } else if (ballY >= courtHeight - 1) {
        ballY = courtHeight - 1;
        velY = -1;
      }

      const cpuCenter = cpuY + Math.floor(paddleHeight / 2);
      if (ballX > courtWidth / 3) {
        if (ballY < cpuCenter && cpuY > 0) cpuY -= 1;
        else if (ballY > cpuCenter && cpuY < courtHeight - paddleHeight)
          cpuY += 1;
      }

      if (ballX <= 2) {
        if (ballY >= playerY && ballY < playerY + paddleHeight) {
          velX = 1;
          ballX = 3;
        } else if (ballX <= 0) {
          cpuScore += 1;
          ballX = Math.floor(courtWidth / 2);
          ballY = Math.floor(courtHeight / 2);
          velX = 1;
        }
      }

      if (ballX >= courtWidth - 3) {
        if (ballY >= cpuY && ballY < cpuY + paddleHeight) {
          velX = -1;
          ballX = courtWidth - 4;
        } else if (ballX >= courtWidth - 1) {
          playerScore += 1;
          ballX = Math.floor(courtWidth / 2);
          ballY = Math.floor(courtHeight / 2);
          velX = -1;
        }
      }

      const rows: string[] = [];
      const scoreHeader = `┌─────────────────────── ASCII PONG ───────────────────────┐`;
      const scoreLine = `│  PLAYER (W/S or ↑/↓): ${String(playerScore).padStart(2, '0')}          CPU: ${String(cpuScore).padStart(2, '0')}   [Q to Quit]  │`;
      const topWall = `├${'─'.repeat(courtWidth)}┤`;
      rows.push(scoreHeader, scoreLine, topWall);

      for (let y = 0; y < courtHeight; y++) {
        let rowChars = '';
        for (let x = 0; x < courtWidth; x++) {
          const isPlayerPaddle =
            x === 2 && y >= playerY && y < playerY + paddleHeight;
          const isCpuPaddle =
            x === courtWidth - 3 && y >= cpuY && y < cpuY + paddleHeight;
          const isBall = x === ballX && y === ballY;
          const isNet = x === Math.floor(courtWidth / 2) && y % 2 === 0;

          if (isBall) rowChars += '●';
          else if (isPlayerPaddle || isCpuPaddle) rowChars += '║';
          else if (isNet) rowChars += '┊';
          else rowChars += ' ';
        }
        rows.push(`│${rowChars}│`);
      }

      rows.push(`└${'─'.repeat(courtWidth)}┘`);
      setPongFrame(rows.join('\n'));
    }, 85);

    return () => {
      clearInterval(tick);
      window.removeEventListener('keydown', handlePongKeys);
    };
  }, [isPongRunning]);

  const appendLines = (newEntries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newEntries.map((entry, idx) => ({
        ...entry,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${idx}`,
      })),
    ]);
  };

  const renderTrainFrame = (colOffset: number): string => {
    const smokeFrame =
      Math.abs(colOffset) % 2 === 0
        ? '      (  ) (@@) ( )  (@)  ()    @@    O     @     O     @'
        : '    (@@@)   (  )   (@@)    ()     @     O     @     O    ';
    const rawTrain = [
      smokeFrame,
      '                 (   )',
      '             (@@@@)',
      '          (    )',
      '        (@@@)',
      '      ====        ________                ___________',
      '  _D _|  |_______/        \\__I_I_____===__|_________|',
      '   |(_)---  |   H\\________/ |   |        =|___ ___|      _________________',
      '   /     |  |   H  |  |     |   |         ||_| |_||     _|                \\_____A',
      '  |      |  |   H  |__--------------------| [___] |   =|                        |',
      '  | ________|___H__/__|_____/[][]~\\_______|       |   -|                        |',
      '  |/ |   |-----------I_____I [][] []  D   |=======|____|________________________|_',
      '__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__|__________________________|_',
      ' |/-=|___|=    ||    ||    ||    |_____/~\\___/          |_D__D__D_|  |_D__D__D_|',
      '  \\_/      \\O=====O=====O=====O_/      \\_/               \\_/   \\_/    \\_/   \\_/',
    ];

    return rawTrain
      .map((line) => {
        if (colOffset >= 0) {
          return (' '.repeat(colOffset) + line).slice(0, 88);
        }
        const cut = Math.min(line.length, Math.abs(colOffset));
        return line.slice(cut, cut + 88);
      })
      .join('\n');
  };

  /**
   * Computes autocomplete candidates when user presses Right Arrow (->) or Tab.
   */
  const triggerAutocomplete = () => {
    const raw = inputValue;
    const trimmedLeft = raw.trimStart();
    const lower = trimmedLeft.toLowerCase();

    let prefixCmd = '';
    let query = '';
    let pool: string[] = [];

    if (lower.startsWith('cat ')) {
      prefixCmd = 'cat ';
      query = trimmedLeft
        .slice(4)
        .trim()
        .replace(/^(blogs\/|projects\/)/i, '');
      pool = [
        ...BLOG_POSTS.map((b) => b.id),
        ...PROJECTS.map((p) => p.id),
      ];
    } else if (lower.startsWith('ls ')) {
      prefixCmd = 'ls ';
      query = trimmedLeft.slice(3).trim();
      pool = ['Projects', 'Blogs'];
    } else if (lower.startsWith('style set ')) {
      prefixCmd = 'style set ';
      query = trimmedLeft.slice(10).trim();
      pool = ['green', 'amber', 'cyan', 'modern'];
    } else if (lower.startsWith('style about ')) {
      prefixCmd = 'style about ';
      query = trimmedLeft.slice(12).trim();
      pool = ['green', 'amber', 'cyan', 'modern'];
    } else if (lower.startsWith('style ')) {
      prefixCmd = 'style ';
      query = trimmedLeft.slice(6).trim();
      pool = [
        'list',
        'set green',
        'set amber',
        'set cyan',
        'set modern',
        'green',
        'amber',
        'cyan',
        'modern',
        'about green',
        'about amber',
        'about cyan',
        'about modern',
      ];
    } else {
      // Root level: match both commands and blog/project files
      prefixCmd = '';
      query = trimmedLeft;
      pool = [
        'ls',
        'ls Projects',
        'ls Blogs',
        ...BLOG_POSTS.map((b) => `cat ${b.id}`),
        ...PROJECTS.map((p) => `cat ${p.id}`),
        'style list',
        'style set modern',
        'style set amber',
        'style set cyan',
        'style set green',
        'help',
        'clear',
        'whoami',
        'exit',
      ];
    }

    const qLower = query.toLowerCase();
    const matches = pool.filter((item) =>
      item.toLowerCase().includes(qLower)
    );

    if (matches.length > 0) {
      setAcPrefixCmd(prefixCmd);
      setAcQuery(query);
      setAcMatches(matches);
      setAcSelectedIdx(0);
    } else {
      setAcMatches([]);
    }
  };

  const applyAutocompleteOption = (option: string) => {
    const completed = `${acPrefixCmd}${option}`;
    setInputValue(completed);
    setAcMatches([]);
    inputRef.current?.focus();
  };

  /**
   * Renders an autocomplete candidate with the matching substring in bold
   * Example: > *file*-01
   */
  const renderHighlightedCandidate = (candidate: string, query: string) => {
    if (!query) {
      return <span>{candidate}</span>;
    }
    const lowerCand = candidate.toLowerCase();
    const lowerQuery = query.toLowerCase();
    const matchIdx = lowerCand.indexOf(lowerQuery);

    if (matchIdx === -1) {
      return <span>{candidate}</span>;
    }

    const before = candidate.slice(0, matchIdx);
    const matchText = candidate.slice(matchIdx, matchIdx + query.length);
    const after = candidate.slice(matchIdx + query.length);

    return (
      <span>
        {before}
        <strong
          className={`font-extrabold underline ${
            isModern ? 'text-[#58A6FF]' : 'brightness-125'
          }`}
        >
          {matchText}
        </strong>
        {after}
      </span>
    );
  };

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    const lower = trimmed.toLowerCase();

    setAcMatches([]);
    if (!trimmed) return;

    setCommandHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    const inputEcho: Omit<TerminalLine, 'id'> = {
      type: 'input',
      text: `>_ ${trimmed}`,
    };

    // 1. Exit command
    if (lower === 'exit' || lower === 'quit') {
      appendLines([
        inputEcho,
        {
          type: 'system',
          text: 'Closing terminal session... Returning to Dark Mode.',
        },
      ]);
      setTimeout(() => {
        onExit();
      }, 120);
      return;
    }

    // 2. Clear command
    if (lower === 'clear' || lower === 'cls') {
      setLines([]);
      return;
    }

    // 3. Hidden Command #1: 'play' (or 'play pong') — NOT shown in help
    if (lower === 'play' || lower === 'play pong' || lower === 'pong') {
      appendLines([
        inputEcho,
        {
          type: 'system',
          text: 'Launching ASCII PONG... Use W/S or ArrowUp/ArrowDown to move paddle. Press Q to quit.',
        },
      ]);
      setIsPongRunning(true);
      return;
    }

    // 4. Hidden Command #2: 'sl' Steam Locomotive — NOT shown in help
    if (lower === 'sl') {
      appendLines([inputEcho]);
      setIsTrainRunning(true);
      return;
    }

    // 5. Help command
    if (lower === 'help') {
      appendLines([
        inputEcho,
        {
          type: 'output',
          text: [
            'DEV NINJA TERMINAL COMMANDS:',
            '  ls                       Lists root directories (.  Projects  Blogs)',
            '  ls Projects              Lists all engineering projects',
            '  ls Blogs                 Lists all blog posts',
            '  cat <name>               Locks terminal into scrollable ASCII Reading Mode',
            '  style list               Prints available terminal styles (green, amber, cyan, modern)',
            '  style set <style>        Sets terminal style (green, amber, cyan, modern)',
            '  style <style>            Shortcut to switch style (e.g. "style modern")',
            '  style about [style]      Prints lore about classic CRT phosphors & modern terminals',
            '  whoami                   Displays engineer profile',
            '  clear                    Clears terminal scrollback buffer',
            '  exit                     Unmounts Terminal Mode and returns to Dark Mode',
            '',
            'AUTOCOMPLETE TIP: Press Right Arrow (->) or Tab while typing to open match list,',
            'then use Up (^) / Down (V) arrows and Enter to select.',
          ].join('\n'),
        },
      ]);
      return;
    }

    // 6. Linux 'ls' command
    if (lower === 'ls' || lower === 'ls .' || lower === 'ls ./') {
      appendLines([
        inputEcho,
        {
          type: 'output',
          text: ['.', 'Projects', 'Blogs'].join('\n'),
        },
      ]);
      return;
    }

    if (
      lower === 'ls projects' ||
      lower === 'ls project' ||
      lower === 'ls ./projects' ||
      lower === 'ls projects/'
    ) {
      appendLines([
        inputEcho,
        {
          type: 'output',
          text: PROJECTS.map((p) => p.id).join('\n'),
        },
      ]);
      return;
    }

    if (
      lower === 'ls blogs' ||
      lower === 'ls blog' ||
      lower === 'ls ./blogs' ||
      lower === 'ls blogs/'
    ) {
      appendLines([
        inputEcho,
        {
          type: 'output',
          text: BLOG_POSTS.map((b) => b.id).join('\n'),
        },
      ]);
      return;
    }

    // 7. Linux 'cat' command -> Enters Locked Scrollable Reading Mode!
    if (lower.startsWith('cat ')) {
      const rawArg = trimmed
        .slice(4)
        .trim()
        .replace(/^['"]|['"]$/g, '')
        .replace(/^(blogs\/|blog\/|projects\/|project\/|\.\/)/i, '');
      const argLower = rawArg.toLowerCase();

      // Match Blog Post by id, title, or 1-based number
      const blogIdx = BLOG_POSTS.findIndex(
        (b, idx) =>
          b.id.toLowerCase() === argLower ||
          b.title.toLowerCase() === argLower ||
          b.id.toLowerCase().includes(argLower) ||
          b.title.toLowerCase().includes(argLower) ||
          argLower === String(idx + 1) ||
          argLower === `#0${idx + 1}` ||
          argLower === `0${idx + 1}`
      );

      if (blogIdx !== -1) {
        const matchedBlog = BLOG_POSTS[blogIdx];
        appendLines([inputEcho]);
        setReadingSession({
          kind: 'blog',
          blog: matchedBlog,
          index: blogIdx,
          expanded: false,
          scrollOffset: 0,
        });
        return;
      }

      // Match Project by id or title
      const projIdx = PROJECTS.findIndex(
        (p) =>
          p.id.toLowerCase() === argLower ||
          p.title.toLowerCase() === argLower ||
          p.id.toLowerCase().includes(argLower) ||
          p.title.toLowerCase().includes(argLower)
      );

      if (projIdx !== -1) {
        const matchedProj = PROJECTS[projIdx];
        appendLines([inputEcho]);
        setReadingSession({
          kind: 'project',
          project: matchedProj,
          index: projIdx,
          expanded: false,
          scrollOffset: 0,
        });
        return;
      }

      appendLines([
        inputEcho,
        {
          type: 'error',
          text: `cat: ${rawArg}: No such file or blog post. Type "cat " and press Right Arrow (->) to autocomplete.`,
        },
      ]);
      return;
    }

    // 8. 'style list', 'style set <style>', 'style <style>', 'style about <style>'
    if (lower === 'style list') {
      appendLines([
        inputEcho,
        {
          type: 'output',
          text: [
            'AVAILABLE TERMINAL STYLES:',
            `  * green   (#00FF41) — ${PHOSPHOR_STYLES.green.modelCode} ${phosphor === 'green' ? '[ACTIVE]' : ''}`,
            `  * amber   (#FFB000) — ${PHOSPHOR_STYLES.amber.modelCode} ${phosphor === 'amber' ? '[ACTIVE]' : ''}`,
            `  * cyan    (#00FFFF) — ${PHOSPHOR_STYLES.cyan.modelCode} ${phosphor === 'cyan' ? '[ACTIVE]' : ''}`,
            `  * modern  (#E6EDF3) — ${PHOSPHOR_STYLES.modern.modelCode} ${phosphor === 'modern' ? '[ACTIVE]' : ''}`,
            'Use "style set [green|amber|cyan|modern]" or "style [green|amber|cyan|modern]".',
          ].join('\n'),
        },
      ]);
      return;
    }

    if (lower.startsWith('style about')) {
      const parts = lower.split(/\s+/);
      const targetColor = parts[2] as PhosphorColor | undefined;

      if (targetColor && targetColor in PHOSPHOR_STYLES) {
        const spec = PHOSPHOR_STYLES[targetColor];
        appendLines([
          inputEcho,
          {
            type: 'output',
            text: `[${spec.name} · ${spec.hex} · ${spec.modelCode}]\n${spec.lore}`,
          },
        ]);
      } else if (!targetColor) {
        appendLines([
          inputEcho,
          {
            type: 'output',
            text: (['green', 'amber', 'cyan', 'modern'] as PhosphorColor[])
              .map(
                (c) =>
                  `[${c.toUpperCase()} — ${PHOSPHOR_STYLES[c].modelCode} (${PHOSPHOR_STYLES[c].hex})]\n${PHOSPHOR_STYLES[c].lore}`
              )
              .join('\n\n'),
          },
        ]);
      } else {
        appendLines([
          inputEcho,
          {
            type: 'error',
            text: `Unknown style "${targetColor}". Specify green, amber, cyan, or modern.`,
          },
        ]);
      }
      return;
    }

    // Support both "style set modern" AND "style modern" (or green/amber/cyan)!
    if (lower.startsWith('style ')) {
      const parts = lower.split(/\s+/);
      const maybeColor = (
        parts[1] === 'set' ? parts[2] : parts[1]
      ) as PhosphorColor | undefined;

      if (maybeColor && maybeColor in PHOSPHOR_STYLES) {
        onChangePhosphor(maybeColor);
        const spec = PHOSPHOR_STYLES[maybeColor];
        appendLines([
          inputEcho,
          {
            type: 'output',
            text: `Terminal style set to ${maybeColor.toUpperCase()} (${spec.name}).`,
          },
        ]);
      } else {
        appendLines([
          inputEcho,
          {
            type: 'error',
            text: 'Invalid style. Available styles: green, amber, cyan, modern. Try "style modern" or "style set modern".',
          },
        ]);
      }
      return;
    }

    if (lower === 'whoami') {
      appendLines([
        inputEcho,
        {
          type: 'output',
          text: 'Dev Ninja (Alex Vance) — Staff Full-Stack & Creative Systems Engineer. Specializing in Rust distributed consensus, 120Hz WebGL/WebGPU interfaces, and deterministic edge compute.',
        },
      ]);
      return;
    }

    appendLines([
      inputEcho,
      {
        type: 'error',
        text: `Command not recognized: "${trimmed}". Type "help" or "ls" for available commands.`,
      },
    ]);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // If autocomplete menu is open and the current input doesn't yet match the selected option,
    // pressing Enter completes the highlighted option first; if it already matches, execute!
    if (acMatches.length > 0) {
      const selectedOption = acMatches[acSelectedIdx] || acMatches[0];
      const fullCandidate = `${acPrefixCmd}${selectedOption}`;
      if (inputValue.trim() !== fullCandidate.trim()) {
        applyAutocompleteOption(selectedOption);
        return;
      }
    }

    if (!inputValue.trim()) return;
    executeCommand(inputValue);
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // 1. Trigger Autocomplete on Tab OR Right Arrow (->) at end of input
    if (e.key === 'Tab') {
      e.preventDefault();
      if (acMatches.length > 0) {
        applyAutocompleteOption(acMatches[acSelectedIdx] || acMatches[0]);
      } else {
        triggerAutocomplete();
      }
      return;
    }

    if (e.key === 'ArrowRight') {
      const inputEl = e.currentTarget;
      const isCursorAtEnd =
        inputEl.selectionStart === inputValue.length &&
        inputEl.selectionEnd === inputValue.length;
      if (isCursorAtEnd) {
        e.preventDefault();
        if (acMatches.length > 0) {
          applyAutocompleteOption(acMatches[acSelectedIdx] || acMatches[0]);
        } else {
          triggerAutocomplete();
        }
        return;
      }
    }

    // 2. When Autocomplete List is Open: Up (^) and Down (V) navigate the match options!
    if (acMatches.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setAcSelectedIdx((prev) => (prev + 1) % acMatches.length);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setAcSelectedIdx((prev) =>
          prev - 1 < 0 ? acMatches.length - 1 : prev - 1
        );
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        setAcMatches([]);
        return;
      }
    }

    // 3. Normal Command History Navigation when Autocomplete is closed
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0 && historyIdx < commandHistory.length - 1) {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInputValue(commandHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputValue(commandHistory[nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputValue('');
      }
    }
  };

  const activeSpec = PHOSPHOR_STYLES[phosphor];

  return (
    <div
      onClick={() => {
        if (!readingSession) {
          inputRef.current?.focus();
        }
      }}
      className={`fixed inset-0 z-50 font-mono overflow-hidden flex flex-col justify-between select-text cursor-text transition-colors duration-200 ${
        isModern ? 'bg-[#0D1117] text-[#E6EDF3]' : 'bg-[#000000]'
      }`}
      role="region"
      aria-label="Terminal Mode"
    >
      {/* CRT Scanline & Curvature Vignette Overlays (Only active in classic CRT phosphor modes) */}
      {!isModern && (
        <>
          <div className="pointer-events-none fixed inset-0 z-20 crt-scanlines" />
          <div className="pointer-events-none fixed inset-0 z-30 crt-vignette" />
        </>
      )}

      {/* Top Terminal Status Header (Command-driven only) */}
      <header
        className={`relative z-10 flex flex-wrap items-center justify-between gap-4 px-6 py-3.5 border-b ${
          isModern
            ? 'bg-[#161B22] border-[#30363D] text-[#8B949E]'
            : 'phosphor-border bg-black/90'
        }`}
      >
        <div
          className={`flex items-center gap-3 text-xs sm:text-sm tracking-wider ${
            isModern ? 'text-[#E6EDF3]' : 'phosphor-glow'
          }`}
        >
          {isModern && (
            <span
              className="inline-flex items-center gap-1.5 mr-2"
              aria-hidden="true"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80" />
            </span>
          )}
          <span className="font-semibold">devninja@systems-lab:~</span>
          <span aria-hidden="true" className="opacity-50">
            ·
          </span>
          <span className={isModern ? 'text-[#58A6FF]' : ''}>
            {activeSpec.name}
          </span>
        </div>

        <div
          className={`text-xs opacity-70 ${
            isModern ? 'text-[#8B949E]' : 'phosphor-glow'
          }`}
        >
          {readingSession
            ? 'READING MODE LOCKED — [j/k or ↑/↓] Scroll · [e] Expand · [b] Back'
            : 'Press -> or Tab for Autocomplete · Type "exit" to return'}
        </div>
      </header>

      {/* Scrollable Terminal Output Area */}
      <div
        ref={scrollContainerRef}
        className="relative z-10 flex-1 overflow-y-auto px-6 py-6 space-y-3 text-xs sm:text-sm leading-relaxed"
      >
        {isTrainRunning ? (
          /* Hidden Command 'sl': Steam Locomotive ASCII Animation */
          <div className="py-12 overflow-hidden">
            <pre
              className={`font-mono text-xs sm:text-sm leading-tight whitespace-pre select-none ${
                isModern ? 'text-[#58A6FF]' : 'phosphor-glow'
              }`}
            >
              {renderTrainFrame(trainCol)}
            </pre>
          </div>
        ) : isPongRunning ? (
          /* Hidden Command 'play': Interactive ASCII Pong */
          <div className="py-4 flex flex-col items-start">
            <pre
              className={`font-mono text-xs sm:text-sm leading-tight whitespace-pre select-none ${
                isModern ? 'text-[#3FB950]' : 'phosphor-glow'
              }`}
            >
              {pongFrame}
            </pre>
          </div>
        ) : readingSession ? (
          /* Locked Interactive [READING MODE] View for 'cat <blog/project>' */
          <div
            onWheel={(e) => {
              e.preventDefault();
              const { maxScroll } = renderInteractiveReadingBox(readingSession);
              const delta = e.deltaY > 0 ? 2 : -2;
              setReadingSession((prev) =>
                prev
                  ? {
                      ...prev,
                      scrollOffset: Math.min(
                        maxScroll,
                        Math.max(0, prev.scrollOffset + delta)
                      ),
                      statusNotice: undefined,
                    }
                  : null
              );
            }}
            className="py-2 flex flex-col items-start"
          >
            <pre
              className={`font-mono text-xs sm:text-sm leading-snug whitespace-pre overflow-x-auto select-text ${
                isModern ? 'text-[#E6EDF3]' : 'phosphor-glow'
              }`}
            >
              {renderInteractiveReadingBox(readingSession).boxText}
            </pre>
          </div>
        ) : (
          <>
            {lines.map((line) => (
              <div
                key={line.id}
                className={`whitespace-pre overflow-x-auto font-mono ${
                  isModern
                    ? line.type === 'input'
                      ? 'text-[#58A6FF] font-semibold'
                      : line.type === 'system'
                      ? 'text-[#8B949E]'
                      : line.type === 'error'
                      ? 'text-[#F85149]'
                      : 'text-[#E6EDF3]'
                    : `phosphor-glow ${
                        line.type === 'input'
                          ? 'font-semibold opacity-100'
                          : line.type === 'system'
                          ? 'opacity-75'
                          : line.type === 'error'
                          ? 'underline decoration-dotted opacity-95'
                          : 'opacity-90'
                      }`
                }`}
              >
                {line.text}
              </div>
            ))}

            {/* Active Command Prompt Line with Blinking Block Cursor >_ */}
            <form
              onSubmit={handleFormSubmit}
              className="flex items-center gap-2 pt-2"
            >
              <span
                className={`font-semibold select-none shrink-0 flex items-center ${
                  isModern ? 'text-[#3FB950]' : 'phosphor-glow'
                }`}
              >
                <span>&gt;_</span>
                <span
                  className="inline-block w-2.5 h-4 ml-1 cursor-blink"
                  style={{
                    backgroundColor: isModern
                      ? '#58A6FF'
                      : 'var(--term-color)',
                    boxShadow: isModern
                      ? 'none'
                      : '0 0 8px var(--term-glow)',
                  }}
                  aria-hidden="true"
                />
              </span>
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (acMatches.length > 0) {
                    setAcMatches([]);
                  }
                }}
                onKeyDown={handleKeyDown}
                aria-label="Terminal command input"
                placeholder="Type a command (e.g. cat z then press -> to autocomplete)..."
                className={`flex-1 bg-transparent border-none outline-none font-mono text-xs sm:text-sm placeholder:opacity-35 ${
                  isModern
                    ? 'text-[#E6EDF3] placeholder:text-[#8B949E]'
                    : 'phosphor-glow'
                }`}
                autoComplete="off"
                spellCheck={false}
              />
            </form>

            {/* Interactive Autocomplete Match List (Triggered by Right Arrow '->' or 'Tab') */}
            {acMatches.length > 0 && (
              <div
                className={`mt-2 pl-4 py-2 border-l-2 space-y-1 font-mono text-xs sm:text-sm ${
                  isModern
                    ? 'border-[#58A6FF] bg-[#161B22]/90 text-[#E6EDF3]'
                    : 'phosphor-border phosphor-glow bg-black/80'
                }`}
                role="listbox"
                aria-label="Autocomplete matches"
              >
                <div className="text-[11px] opacity-65 mb-1">
                  Matches for &quot;{acQuery || '*'}&quot; (Use ↑/↓ arrows to
                  select, Enter or -&gt; to complete):
                </div>
                {acMatches.map((item, idx) => {
                  const isSelected = idx === acSelectedIdx;
                  return (
                    <div
                      key={item}
                      role="option"
                      aria-selected={isSelected}
                      onClick={(e) => {
                        e.stopPropagation();
                        applyAutocompleteOption(item);
                      }}
                      className={`cursor-pointer px-2 py-0.5 flex items-center gap-2 ${
                        isSelected
                          ? isModern
                            ? 'bg-[#58A6FF]/20 text-white'
                            : 'bg-white/10 font-medium'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <span className="w-3 shrink-0">
                        {isSelected ? '>' : ' '}
                      </span>
                      {renderHighlightedCandidate(item, acQuery)}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
};
