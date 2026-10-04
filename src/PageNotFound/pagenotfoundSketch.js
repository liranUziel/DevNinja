export const sketch = (p) => {
  const widht = 600;
  const hight = 600;
  const groundY = hight - 60;

  let bodyImage;
  let headImage;
  let handsImage;

  let player = {
    x: 48,
    handsY: groundY,
    handMotion: 0,
    handFPS: 8,
    state: 'idel',
    handsOffset: 4,
    y: groundY,
    vy: 0,
    gravity: 0.62,
    jumpPower: -13.2,
    size: 52,
    isGrounded: true,
  };

  let gameMode = 0;
  let runnerStarted = false;
  let isGameOver = false;
  let score = 0;
  let highScore = 0;
  let gameSpeed = 5.5;
  let frameCounter = 0;

  let obstacles = [];
  let groundDots = Array.from({ length: 24 }, (_, i) => ({
    x: i * 28 + (i % 3) * 7,
    y: groundY + 6 + (i % 4) * 3,
    w: 2 + (i % 3) * 2,
  }));

  let line = {
    weight: 5,
    length: 0,
    startX: widht / 2,
    startY: hight / 2 + 32,
    endX: widht / 2,
    endY: hight / 2 + 32,
  };

  const text404 = {
    x: widht / 2,
    y: hight / 2,
    text: '404',
    size: 100,
  };

  const textPageNotFound = {
    x: widht / 2,
    y: hight / 2 + 100,
    text: 'Page Not Found',
    size: 40,
  };

  const rect = {
    x: 0,
    y: hight / 2 + 34,
    width: widht,
    hight: hight,
  };

  const resetRunner = () => {
    player.y = groundY;
    player.handsY = groundY;
    player.vy = 0;
    player.isGrounded = true;
    obstacles = [];
    score = 0;
    gameSpeed = 5.5;
    frameCounter = 0;
    isGameOver = false;
    runnerStarted = true;
  };

  const triggerJump = () => {
    if (gameMode !== 3) return;
    if (isGameOver) {
      resetRunner();
      return;
    }
    if (!runnerStarted) {
      runnerStarted = true;
    }
    if (player.isGrounded) {
      player.vy = player.jumpPower;
      player.isGrounded = false;
    }
  };

  p.onMousePress = () => {
    if (gameMode === 0) {
      // Click on the '0' in the center of '404'
      if (
        p.mouseX >= 265 &&
        p.mouseX <= 335 &&
        p.mouseY >= 250 &&
        p.mouseY <= 340
      ) {
        gameMode = 1;
      }
    } else if (gameMode === 3) {
      triggerJump();
    }
  };

  p.onKeyPress = (e) => {
    if (gameMode === 3) {
      e.preventDefault();
      triggerJump();
    }
  };

  const drawPlayer = () => {
    // Update jump physics when running
    if (runnerStarted && !isGameOver) {
      player.y += player.vy;
      // Fast-fall if ducking while airborne
      const activeGravity = p.isDucking ? player.gravity * 2.1 : player.gravity;
      player.vy += activeGravity;
      if (player.y >= groundY) {
        player.y = groundY;
        player.vy = 0;
        player.isGrounded = true;
      }
    }

    // Idle / Running hand bobbing animation from original sketch
    if (player.state === 'idel') {
      player.handFPS--;
      if (player.handFPS <= 0) {
        if (player.handMotion === 0) {
          player.handsOffset = Math.min(5, player.handsOffset + 1);
          if (player.handsOffset >= 5) player.handMotion = 1;
        } else {
          player.handsOffset = Math.max(0, player.handsOffset - 1);
          if (player.handsOffset <= 0) player.handMotion = 0;
        }
        player.handFPS = runnerStarted && !isGameOver ? 4 : 12;
      }
    }

    const duckOffset = p.isDucking && player.isGrounded ? 10 : 0;
    const drawY = player.y - player.size;
    const headDrawY = drawY + duckOffset;
    const handsDrawY = drawY - player.handsOffset + duckOffset * 0.5;

    p.image(bodyImage, player.x, drawY, player.size, player.size);
    p.image(headImage, player.x, headDrawY, player.size, player.size);
    p.image(handsImage, player.x, handsDrawY, player.size, player.size);
  };

  const drawDinoGame = (fgColor, bgColor, mutedColor, accentColor) => {
    // Draw Horizon Ground Line
    p.stroke(fgColor);
    p.strokeWeight(2);
    p.line(20, groundY, widht - 20, groundY);
    p.noStroke();

    // Draw & update scrolling ground pebbles
    p.fill(mutedColor);
    groundDots.forEach((dot) => {
      if (runnerStarted && !isGameOver) {
        dot.x -= gameSpeed;
        if (dot.x < 20) dot.x = widht - 25;
      }
      p.rect(dot.x, dot.y, dot.w, 2);
    });

    // Spawn & update obstacles (ground monoliths + flying CDs!)
    if (runnerStarted && !isGameOver) {
      frameCounter += 1;
      if (frameCounter % 6 === 0) {
        score += 1;
        if (score > highScore) highScore = score;
        if (score % 100 === 0) {
          gameSpeed = Math.min(11.5, gameSpeed + 0.45);
        }
      }

      const minGap = Math.max(195, 320 - gameSpeed * 12);
      const lastObs = obstacles[obstacles.length - 1];
      if (!lastObs || widht - lastObs.x >= minGap + (frameCounter % 85)) {
        if (Math.random() < 0.05 || !lastObs) {
          // Spawn Flying CDs (~38% chance once score >= 5, or right away for variety)
          const spawnFlyingCD =
            obstacles.length > 0 && Math.random() < 0.38;

          if (spawnFlyingCD) {
            // 3 altitudes: low (jump over), mid (duck or jump), high (stay grounded)
            const altitudes = [
              groundY - 22,
              groundY - 46,
              groundY - 76,
            ];
            const chosenY =
              altitudes[Math.floor(Math.random() * altitudes.length)];
            obstacles.push({
              type: 'cd',
              x: widht - 25,
              y: chosenY,
              r: 14,
              w: 28,
              h: 28,
              angle: 0,
              wingPhase: Math.random() * Math.PI * 2,
              speedBoost: 1.15,
            });
          } else {
            const isTall = Math.random() > 0.45;
            const isDouble = Math.random() > 0.6;
            obstacles.push({
              type: 'ground',
              x: widht - 30,
              w: isDouble ? 34 : 20,
              h: isTall ? 46 : 32,
            });
          }
        }
      }

      obstacles.forEach((obs) => {
        if (obs.type === 'cd') {
          obs.x -= gameSpeed * obs.speedBoost;
          obs.angle -= 0.22;
          obs.wingPhase += 0.3;
        } else {
          obs.x -= gameSpeed;
        }
      });
      obstacles = obstacles.filter((obs) => obs.x + obs.w > 15);

      // Collision check (with ducking hitbox adjustment)
      const duckOffset = p.isDucking && player.isGrounded ? 12 : 0;
      const px = player.x + 11;
      const py = player.y - player.size + 8 + duckOffset;
      const pw = player.size - 22;
      const ph = player.size - 10 - duckOffset;

      for (const obs of obstacles) {
        if (obs.type === 'cd') {
          const ox = obs.x - obs.r + 3;
          const oy = obs.y - obs.r + 3;
          const ow = obs.r * 2 - 6;
          const oh = obs.r * 2 - 6;

          if (px < ox + ow && px + pw > ox && py < oy + oh && py + ph > oy) {
            isGameOver = true;
            break;
          }
        } else {
          const ox = obs.x + 3;
          const oy = groundY - obs.h + 3;
          const ow = obs.w - 6;
          const oh = obs.h - 3;

          if (px < ox + ow && px + pw > ox && py < oy + oh && py + ph > oy) {
            isGameOver = true;
            break;
          }
        }
      }
    }

    // Render obstacles (Ground monoliths & Spinning Flying CDs)
    obstacles.forEach((obs) => {
      if (obs.type === 'cd') {
        p.drawFlyingCD(obs.x, obs.y, obs.r, obs.angle, obs.wingPhase);
      } else {
        const oy = groundY - obs.h;
        p.fill(fgColor);
        p.rect(obs.x, oy, obs.w, obs.h, 3);
        // Inner detail slots
        p.fill(bgColor);
        p.rect(obs.x + 4, oy + 6, obs.w - 8, 3);
        p.rect(obs.x + 4, oy + 14, obs.w - 8, 3);
      }
    });

    // Draw Player (Droid)
    drawPlayer();

    // Draw Scoreboard at top right
    p.fill(fgColor);
    p.textAlign(p.RIGHT, p.TOP);
    p.textSize(16);
    const hiStr = String(highScore).padStart(5, '0');
    const scStr = String(score).padStart(5, '0');
    p.text(`HI ${hiStr}   ${scStr}`, widht - 28, 28);

    // Draw Instructions or Game Over overlay
    if (!runnerStarted) {
      p.textAlign(p.CENTER, p.CENTER);
      p.textSize(18);
      p.fill(fgColor);
      p.text(
        'PRESS SPACE OR CLICK TO START DINO RUN',
        widht / 2,
        hight / 2 - 20
      );
      p.textSize(13);
      p.fill(mutedColor);
      p.text(
        'Space / ↑ to Jump · ↓ / S to Duck under Flying CDs',
        widht / 2,
        hight / 2 + 12
      );
    } else if (isGameOver) {
      p.textAlign(p.CENTER, p.CENTER);
      p.textSize(28);
      p.fill(fgColor);
      p.text('G A M E   O V E R', widht / 2, hight / 2 - 20);
      p.textSize(14);
      p.fill(accentColor);
      p.text('[ CLICK OR PRESS SPACE TO RETRY ]', widht / 2, hight / 2 + 18);
    }
  };

  p.preload = function () {
    bodyImage = p.loadImage('/Droid/body.png');
    headImage = p.loadImage('/Droid/head.png');
    handsImage = p.loadImage('/Droid/hands.png');
  };

  p.setup = function () {
    p.createCanvas(widht, hight);
  };

  p.draw = function () {
    const isDark = p.isDark;
    const bgColor = isDark ? '#121212' : '#FFFFFF';
    const fgColor = isDark ? '#F8F9FA' : '#121212';
    const mutedColor = isDark ? '#94A3B8' : '#64748B';
    const accentColor = isDark ? '#4D96FF' : '#0D6EFD';

    p.background(bgColor);

    if (gameMode < 2) {
      p.fill(fgColor);
      p.textAlign(p.CENTER, p.CENTER);
      p.textSize(text404.size);
      p.text(text404.text, text404.x, text404.y);
    }

    if (gameMode < 1) {
      p.fill(fgColor);
      p.textAlign(p.CENTER, p.CENTER);
      p.textSize(textPageNotFound.size);
      p.text(textPageNotFound.text, textPageNotFound.x, textPageNotFound.y);
    }

    if (p.mouseIsPressed === true && gameMode === 0) {
      if (
        p.mouseX >= 265 &&
        p.mouseX <= 335 &&
        p.mouseY >= 250 &&
        p.mouseY <= 340
      ) {
        gameMode = 1;
      }
    }

    if (gameMode === 1) {
      // Masking rectangle in current background color below the slot line so 404 sinks into the floor
      p.noStroke();
      p.fill(bgColor);
      p.rect(rect.x, rect.y, rect.width, rect.hight);

      // Expanding slot line in foreground ink
      p.stroke(fgColor);
      p.strokeWeight(line.weight);
      p.line(
        line.startX - line.length,
        line.startY,
        line.endX + line.length,
        line.endY
      );
      p.noStroke();

      if (line.length <= 100) {
        line.length += 5;
      }
      if (line.length >= 100) {
        if (text404.y < 400) {
          text404.y += 3;
        } else {
          gameMode = 2;
        }
      }
    }

    if (gameMode === 2) {
      if (line.length > 0) {
        p.stroke(fgColor);
        p.strokeWeight(line.weight);
        p.line(
          line.startX - line.length,
          line.startY,
          line.endX + line.length,
          line.endY
        );
        p.noStroke();
      }
      if (line.length >= 0) {
        line.length -= 5;
      }
      if (line.length < 0) {
        gameMode = 3;
      }
    }

    if (gameMode === 3) {
      drawDinoGame(fgColor, bgColor, mutedColor, accentColor);
    }
  };

  console.log('Hell0 there, y0u seem t0 be l0st, I wander h0w y0u g0t here');
};
