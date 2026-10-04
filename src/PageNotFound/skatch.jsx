import React, { useRef, useEffect } from 'react';

/**
 * Generates procedural Droid sprites (head, body, hands) in both dark-ink (Light Mode)
 * and light-ink (reversed for Dark Mode).
 */
function createProceduralDroidSprite(part, isDark) {
  const offscreen = document.createElement('canvas');
  offscreen.width = 64;
  offscreen.height = 64;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return offscreen;

  const primaryInk = isDark ? '#F8F9FA' : '#121212';
  const cutoutInk = isDark ? '#121212' : '#FFFFFF';
  const accentInk = isDark ? '#4D96FF' : '#0D6EFD';

  ctx.fillStyle = primaryInk;
  if (part === 'head') {
    // Classic pixel/geometric Droid dome + eyes
    ctx.fillRect(16, 6, 32, 18);
    ctx.fillRect(12, 12, 40, 12);
    // Antenna
    ctx.fillRect(30, 0, 4, 6);
    // Eyes
    ctx.fillStyle = cutoutInk;
    ctx.fillRect(22, 13, 6, 6);
    ctx.fillRect(38, 13, 6, 6);
    ctx.fillStyle = accentInk;
    ctx.fillRect(24, 15, 3, 3);
    ctx.fillRect(40, 15, 3, 3);
  } else if (part === 'body') {
    // Droid torso & legs
    ctx.fillRect(14, 26, 36, 24);
    // Core chest detail
    ctx.fillStyle = cutoutInk;
    ctx.fillRect(22, 32, 20, 10);
    ctx.fillStyle = primaryInk;
    ctx.fillRect(26, 35, 12, 4);
    // Legs / treads
    ctx.fillRect(18, 50, 10, 12);
    ctx.fillRect(36, 50, 10, 12);
  } else if (part === 'hands') {
    // Left and right floating Droid hands / claws
    ctx.fillRect(4, 30, 8, 16);
    ctx.fillRect(52, 30, 8, 16);
    ctx.fillRect(2, 42, 4, 6);
    ctx.fillRect(58, 42, 4, 6);
  }
  return offscreen;
}

export function Skatch({ sketch, isLight = false }) {
  const wrapperRef = useRef(null);
  const isDarkRef = useRef(!isLight);

  useEffect(() => {
    isDarkRef.current = !isLight;
  }, [isLight]);

  useEffect(() => {
    const container = wrapperRef.current;
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 600;
    canvas.className =
      'max-w-full h-auto rounded-2xl border border-current/15 shadow-sm cursor-pointer select-none';
    container.innerHTML = '';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId = 0;
    let currentFill = '#121212';
    let currentStroke = '#121212';
    let hasStroke = false;
    let hasFill = true;
    let currentStrokeWeight = 1;
    let currentTextSize = 16;
    let alignH = 'left';
    let alignV = 'alphabetic';

    const p = {
      CENTER: 'center',
      LEFT: 'left',
      RIGHT: 'right',
      TOP: 'top',
      BOTTOM: 'bottom',
      mouseX: 0,
      mouseY: 0,
      mouseIsPressed: false,
      isDucking: false,
      get isDark() {
        return isDarkRef.current;
      },
      width: 600,
      height: 600,
      preload: null,
      setup: null,
      draw: null,
      onMousePress: null,
      onKeyPress: null,

      createCanvas(w, h) {
        canvas.width = w;
        canvas.height = h;
        p.width = w;
        p.height = h;
      },

      loadImage(path) {
        const part = path.includes('head')
          ? 'head'
          : path.includes('body')
          ? 'body'
          : 'hands';
        const lightSprite = createProceduralDroidSprite(part, false);
        const darkSprite = createProceduralDroidSprite(part, true);
        const holder = {
          lightSource: lightSprite,
          darkSource: darkSprite,
          customImg: null,
        };

        const img = new Image();
        img.onload = () => {
          if (img.naturalWidth > 0) {
            holder.customImg = img;
          }
        };
        img.onerror = () => {
          // Use procedural Droid sprite fallback
        };
        img.src = path;
        return holder;
      },

      background(r, g, b) {
        if (typeof r === 'string') {
          ctx.fillStyle = r;
        } else if (g === undefined) {
          ctx.fillStyle = `rgb(${r}, ${r}, ${r})`;
        } else {
          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        }
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = currentFill;
      },

      fill(c) {
        hasFill = true;
        if (typeof c === 'number') {
          currentFill = `rgb(${c}, ${c}, ${c})`;
        } else {
          currentFill = c;
        }
        ctx.fillStyle = currentFill;
      },

      noFill() {
        hasFill = false;
      },

      stroke(c) {
        hasStroke = true;
        if (typeof c === 'number') {
          currentStroke = `rgb(${c}, ${c}, ${c})`;
        } else {
          currentStroke = c;
        }
        ctx.strokeStyle = currentStroke;
      },

      noStroke() {
        hasStroke = false;
      },

      strokeWeight(w) {
        currentStrokeWeight = w;
        ctx.lineWidth = w;
      },

      line(x1, y1, x2, y2) {
        ctx.save();
        ctx.strokeStyle = currentStroke;
        ctx.lineWidth = currentStrokeWeight;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      },

      rect(x, y, w, h, r = 0) {
        ctx.save();
        ctx.beginPath();
        if (r > 0 && ctx.roundRect) {
          ctx.roundRect(x, y, w, h, r);
        } else {
          ctx.rect(x, y, w, h);
        }
        if (hasFill) {
          ctx.fillStyle = currentFill;
          ctx.fill();
        }
        if (hasStroke) {
          ctx.strokeStyle = currentStroke;
          ctx.lineWidth = currentStrokeWeight;
          ctx.stroke();
        }
        ctx.restore();
      },

      textAlign(h, v) {
        alignH = h || 'center';
        alignV = v === 'center' ? 'middle' : v || 'middle';
      },

      textSize(s) {
        currentTextSize = s;
      },

      text(str, x, y) {
        ctx.save();
        ctx.font = `700 ${currentTextSize}px "JetBrains Mono", "Plus Jakarta Sans", monospace`;
        ctx.textAlign = alignH;
        ctx.textBaseline = alignV;
        ctx.fillStyle = currentFill;
        ctx.fillText(String(str), x, y);
        ctx.restore();
      },

      image(imgHolder, x, y, w, h) {
        if (!imgHolder) return;
        const src =
          imgHolder.customImg ||
          (isDarkRef.current ? imgHolder.darkSource : imgHolder.lightSource);
        if (!src) return;
        ctx.drawImage(src, x, y, w, h);
      },

      /**
       * Draws a spinning Flying CD (Compact Disc) obstacle with iridescent data tracks
       * and center spindle hole!
       */
      drawFlyingCD(cx, cy, radius, angle, wingPhase) {
        const dark = isDarkRef.current;
        const discRim = dark ? '#F8F9FA' : '#121212';
        const discSurface = dark ? '#CBD5E1' : '#E2E8F0';
        const bgHole = dark ? '#121212' : '#FFFFFF';
        const shineA = dark ? '#4D96FF' : '#0D6EFD';
        const shineB = '#A855F7';

        ctx.save();
        ctx.translate(cx, cy);

        // Subtle pixel wing / speed-lines behind the flying CD
        const wingOffset = Math.sin(wingPhase) * 3;
        ctx.strokeStyle = discRim;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(radius + 2, -3 + wingOffset);
        ctx.lineTo(radius + 11, -5 + wingOffset);
        ctx.moveTo(radius + 4, 3 - wingOffset);
        ctx.lineTo(radius + 13, 3 - wingOffset);
        ctx.stroke();

        // Rotate the CD body
        ctx.rotate(angle);

        // Outer CD body
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fillStyle = discSurface;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = discRim;
        ctx.stroke();

        // Spinning iridescent rainbow/blue data-track wedges
        ctx.beginPath();
        ctx.arc(0, 0, radius - 3, 0.2, 1.05);
        ctx.strokeStyle = shineA;
        ctx.lineWidth = 3.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, radius - 3, Math.PI + 0.2, Math.PI + 1.05);
        ctx.strokeStyle = shineB;
        ctx.lineWidth = 3.5;
        ctx.stroke();

        // Inner clamping ring
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.42, 0, Math.PI * 2);
        ctx.strokeStyle = discRim;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Center transparent spindle hole
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = bgHole;
        ctx.fill();
        ctx.strokeStyle = discRim;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.restore();
      },
    };

    const updateMousePos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      p.mouseX = (e.clientX - rect.left) * scaleX;
      p.mouseY = (e.clientY - rect.top) * scaleY;
    };

    const handleMouseDown = (e) => {
      updateMousePos(e);
      p.mouseIsPressed = true;
      if (typeof p.onMousePress === 'function') {
        p.onMousePress();
      }
    };

    const handleMouseUp = () => {
      p.mouseIsPressed = false;
    };

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        p.isDucking = true;
      }
      if (
        e.code === 'Space' ||
        e.key === 'ArrowUp' ||
        e.key === 'w' ||
        e.key === 'W'
      ) {
        if (typeof p.onKeyPress === 'function') {
          p.onKeyPress(e);
        }
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        p.isDucking = false;
      }
    };

    canvas.addEventListener('mousemove', updateMousePos);
    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    sketch(p);
    if (typeof p.preload === 'function') p.preload();
    if (typeof p.setup === 'function') p.setup();

    const renderLoop = () => {
      if (typeof p.draw === 'function') {
        p.draw();
      }
      animFrameId = requestAnimationFrame(renderLoop);
    };
    animFrameId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animFrameId);
      canvas.removeEventListener('mousemove', updateMousePos);
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [sketch]);

  return <div ref={wrapperRef} className="flex justify-center items-center" />;
}

export default Skatch;
