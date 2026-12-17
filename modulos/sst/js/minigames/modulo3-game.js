/* ========================================
   Module 3 Mini-Game — "Ajedrez SST: Jaque al Riesgo"
   Tactical Chess Capture Game (AT / Incidente / EL)
   ======================================== */
const Modulo3Game = (() => {
    const COLS = 7;
    const ROWS = 5;
    const TILE_W = 98;
    const TILE_H = 60;
    const BOARD_X = (760 - COLS * TILE_W) / 2;
    const BOARD_Y = 44;

    const WAVES = [
        {
            prompt: 'JUGADA 1 (♖ Torre): "Caída en escaleras con fractura en muñeca" — Captura la clasificación:',
            pieceIcon: '♖',
            pieceName: 'Torre',
            playerPos: { c: 3, r: 2 },
            targets: [
                { c: 1, r: 2, enemy: '♟️' },
                { c: 3, r: 0, enemy: '♝' },
                { c: 5, r: 2, enemy: '♞' }
            ],
            options: [
                { key: '1', label: 'Accidente de Trabajo (AT)', short: 'Accidente AT' },
                { key: '2', label: 'Incidente Laboral', short: 'Incidente' },
                { key: '3', label: 'Enfermedad Laboral (EL)', short: 'Enfermedad EL' }
            ],
            correctIndex: 0,
            explanation: '¡Captura con Torre! Al haber lesión repentina (fractura) en el trabajo es Accidente de Trabajo (AT).'
        },
        {
            prompt: 'JUGADA 2 (♗ Alfil): "Resbalón en pasillo sin caída ni lesión" — Captura en diagonal:',
            pieceIcon: '♗',
            pieceName: 'Alfil',
            playerPos: { c: 3, r: 2 },
            targets: [
                { c: 1, r: 0, enemy: '♟️' },
                { c: 5, r: 0, enemy: '♜' },
                { c: 1, r: 4, enemy: '♞' }
            ],
            options: [
                { key: '1', label: 'Accidente de Trabajo (AT)', short: 'Accidente AT' },
                { key: '2', label: 'Incidente Laboral', short: 'Incidente' },
                { key: '3', label: 'Enfermedad Laboral (EL)', short: 'Enfermedad EL' }
            ],
            correctIndex: 1,
            explanation: '¡Jaque con Alfil! Un incidente casi ocurre pero NO causa daño ni lesión.'
        },
        {
            prompt: 'JUGADA 3 (♘ Caballo): "Lumbalgia crónica por mala postura prolongada" — Salta en L:',
            pieceIcon: '♘',
            pieceName: 'Caballo',
            playerPos: { c: 3, r: 2 },
            targets: [
                { c: 1, r: 1, enemy: '♟️' },
                { c: 5, r: 1, enemy: '♝' },
                { c: 4, r: 4, enemy: '♜' }
            ],
            options: [
                { key: '1', label: 'Accidente de Trabajo (AT)', short: 'Accidente AT' },
                { key: '2', label: 'Incidente Laboral', short: 'Incidente' },
                { key: '3', label: 'Enfermedad Laboral (EL)', short: 'Enfermedad EL' }
            ],
            correctIndex: 2,
            explanation: '¡Salto maestro! Se contrae por exposición prolongada a factores de riesgo (EL).'
        },
        {
            prompt: 'JUGADA 4 (♕ Dama): "Objeto pesado cae cerca sin golpear a nadie" — Captura:',
            pieceIcon: '♕',
            pieceName: 'Dama',
            playerPos: { c: 3, r: 3 },
            targets: [
                { c: 1, r: 1, enemy: '♟️' },
                { c: 3, r: 0, enemy: '♞' },
                { c: 5, r: 1, enemy: '♝' }
            ],
            options: [
                { key: '1', label: 'Accidente de Trabajo (AT)', short: 'Accidente AT' },
                { key: '2', label: 'Incidente Laboral', short: 'Incidente' },
                { key: '3', label: 'Enfermedad Laboral (EL)', short: 'Enfermedad EL' }
            ],
            correctIndex: 1,
            explanation: '¡Buena jugada! Es un Incidente: no hubo lesión, pero advierte un peligro real.'
        },
        {
            prompt: 'JUGADA 5 (♖ Torre): ¿A qué correo se debe reportar un accidente de trabajo en la CUN?',
            pieceIcon: '♖',
            pieceName: 'Torre',
            playerPos: { c: 3, r: 2 },
            targets: [
                { c: 1, r: 2, enemy: '♛' },
                { c: 3, r: 0, enemy: '♜' },
                { c: 5, r: 2, enemy: '♝' }
            ],
            options: [
                { key: '1', label: 'sst@cun.edu.co', short: 'sst@cun.edu.co' },
                { key: '2', label: 'rrhh@cun.edu.co', short: 'rrhh@cun.edu.co' },
                { key: '3', label: 'soporte@cun.edu.co', short: 'soporte@cun.edu.co' }
            ],
            correctIndex: 0,
            explanation: '¡Pieza capturada! Todo accidente laboral se reporta a sst@cun.edu.co.'
        },
        {
            prompt: 'JAQUE MATE (♕ Dama): ¿Cuándo debes reportar un accidente de trabajo?',
            pieceIcon: '♕',
            pieceName: 'Dama',
            playerPos: { c: 3, r: 3 },
            targets: [
                { c: 1, r: 1, enemy: '♟️' },
                { c: 3, r: 0, enemy: '♚' },
                { c: 5, r: 1, enemy: '♞' }
            ],
            options: [
                { key: '1', label: 'Esperar al final del turno o semana', short: 'Al final del turno' },
                { key: '2', label: 'Inmediatamente al líder y al área SST', short: 'Inmediatamente' },
                { key: '3', label: 'Solo si genera incapacidad mayor a 5 días', short: 'Solo si es grave' }
            ],
            correctIndex: 1,
            explanation: '¡JAQUE MATE! Se notifica inmediatamente al líder y al área de SST.'
        }
    ];

    const WIDTH = 760;
    const HEIGHT = 370;
    const WAVE_TIME = 26;

    let canvas = null;
    let ctx = null;
    let rafId = null;
    let timerId = null;
    let keyBound = false;
    let state = null;
    let callbacks = {};
    let lastTs = 0;

    function cellCenter(c, r) {
        return {
            x: BOARD_X + c * TILE_W + TILE_W / 2,
            y: BOARD_Y + r * TILE_H + TILE_H / 2
        };
    }

    function start(hostElement, opts = {}) {
        destroy();
        callbacks = opts;
        canvas = ArcadeBase.renderShell(hostElement, {
            width: WIDTH,
            height: HEIGHT,
            totalWaves: WAVES.length,
            timePerWave: WAVE_TIME,
            hintHtml: '♟️ Haz <strong>clic sobre la pieza negra</strong> con la respuesta correcta para capturarla (o usa teclas <strong>1 · 2 · 3</strong>).'
        });
        ctx = canvas.getContext('2d');

        state = {
            waveIndex: 0,
            score: 0,
            lives: 3,
            combo: 0,
            maxCombo: 0,
            timeLeft: WAVE_TIME,
            locked: false,
            finished: false,
            piecePos: { x: 0, y: 0 },
            targetPos: { x: 0, y: 0 },
            hoverIdx: -1,
            stars: ArcadeBase.createStars(30, WIDTH, HEIGHT),
            particles: []
        };

        setupWave(0);
        bindEvents();
        lastTs = performance.now();
        rafId = requestAnimationFrame(loop);
    }

    function setupWave(idx) {
        if (idx >= WAVES.length) {
            finishGame();
            return;
        }
        const wave = WAVES[idx];
        state.waveIndex = idx;
        state.timeLeft = WAVE_TIME;
        state.locked = false;
        state.hoverIdx = -1;

        const startPt = cellCenter(wave.playerPos.c, wave.playerPos.r);
        state.piecePos = { x: startPt.x, y: startPt.y };
        state.targetPos = { x: startPt.x, y: startPt.y };

        ArcadeBase.updateMissionHeader(idx + 1, WAVES.length, wave.prompt, state.timeLeft);
        ArcadeBase.renderOptionButtons(wave.options, captureTarget);
        notifyHud();

        clearInterval(timerId);
        timerId = setInterval(() => {
            if (!state || state.locked || state.finished) return;
            state.timeLeft -= 1;
            ArcadeBase.updateTimerUI(state.timeLeft);
            if (state.timeLeft <= 0) handleTimeout();
        }, 1000);
    }

    function captureTarget(idx) {
        if (!state || state.locked || state.finished) return;
        const wave = WAVES[state.waveIndex];
        const target = wave.targets[idx];
        if (!target) return;

        state.locked = true;
        clearInterval(timerId);

        const dest = cellCenter(target.c, target.r);
        state.targetPos = { x: dest.x, y: dest.y };

        const isCorrect = idx === wave.correctIndex;
        ArcadeBase.markOptionButtons(idx, wave.correctIndex);
        ArcadeBase.spawnParticles(state.particles, dest.x, dest.y, isCorrect ? '#2ECC71' : '#E74C3C', 28);

        if (isCorrect) {
            state.score += 1;
            state.combo += 1;
            state.maxCombo = Math.max(state.maxCombo, state.combo);
        } else {
            state.combo = 0;
            state.lives = Math.max(0, state.lives - 1);
        }

        ArcadeBase.notifyResultFeedback(isCorrect, state.combo);
        ArcadeBase.showOverlay(isCorrect, wave.explanation);
        notifyHud();

        setTimeout(() => {
            if (!state || state.finished) return;
            setupWave(state.waveIndex + 1);
        }, 1650);
    }

    function handleTimeout() {
        if (!state || state.locked || state.finished) return;
        state.locked = true;
        clearInterval(timerId);
        state.combo = 0;
        state.lives = Math.max(0, state.lives - 1);

        const wave = WAVES[state.waveIndex];
        ArcadeBase.markOptionButtons(null, wave.correctIndex);
        ArcadeBase.notifyResultFeedback(false, 0);
        ArcadeBase.showOverlay(false, `Tiempo agotado. ${wave.explanation}`);
        notifyHud();

        setTimeout(() => {
            if (!state || state.finished) return;
            setupWave(state.waveIndex + 1);
        }, 1650);
    }

    function notifyHud() {
        if (callbacks.onWaveUpdate) {
            callbacks.onWaveUpdate({
                current: Math.min(state.waveIndex + 1, WAVES.length),
                total: WAVES.length,
                lives: state.lives,
                combo: state.combo,
                maxCombo: state.maxCombo,
                bossHp: Math.max(0, WAVES.length - state.score),
                bossMaxHp: WAVES.length
            });
        }
    }

    function finishGame() {
        if (!state || state.finished) return;
        state.finished = true;
        clearInterval(timerId);
        const total = WAVES.length;
        const percent = Math.round((state.score / total) * 100);
        const results = {
            module: 3,
            score: state.score,
            total,
            percent,
            passed: percent >= 80,
            maxCombo: state.maxCombo
        };
        destroy();
        if (callbacks.onFinish) callbacks.onFinish(results);
    }

    function hitTestTarget(pos) {
        const wave = WAVES[state.waveIndex];
        for (let i = 0; i < wave.targets.length; i++) {
            const t = wave.targets[i];
            const x = BOARD_X + t.c * TILE_W;
            const y = BOARD_Y + t.r * TILE_H;
            if (pos.x >= x && pos.x <= x + TILE_W && pos.y >= y && pos.y <= y + TILE_H) {
                return i;
            }
        }
        return -1;
    }

    function onPointerMove(e) {
        if (!state || state.locked) return;
        const pos = ArcadeBase.getCanvasPos(canvas, e.clientX, e.clientY, WIDTH, HEIGHT);
        state.hoverIdx = hitTestTarget(pos);
    }

    function onCanvasClick(e) {
        if (!state || state.locked || state.finished) return;
        const pos = ArcadeBase.getCanvasPos(canvas, e.clientX, e.clientY, WIDTH, HEIGHT);
        const idx = hitTestTarget(pos);
        if (idx !== -1) captureTarget(idx);
    }

    function onKeyDown(e) {
        if (!state || state.locked || state.finished) return;
        if (!document.getElementById('view-quiz')?.classList.contains('active')) return;
        if (e.key === '1') captureTarget(0);
        if (e.key === '2') captureTarget(1);
        if (e.key === '3') captureTarget(2);
    }

    function bindEvents() {
        canvas.addEventListener('pointermove', onPointerMove);
        canvas.addEventListener('click', onCanvasClick);
        if (!keyBound) {
            window.addEventListener('keydown', onKeyDown);
            keyBound = true;
        }
    }

    function loop(ts) {
        if (!state || state.finished || !ctx) return;
        const dt = Math.min((ts - lastTs) / 16.67, 2.5);
        lastTs = ts;
        update(dt);
        draw(dt, ts / 1000);
        rafId = requestAnimationFrame(loop);
    }

    function update(dt) {
        state.piecePos.x += (state.targetPos.x - state.piecePos.x) * Math.min(1, 0.25 * dt);
        state.piecePos.y += (state.targetPos.y - state.piecePos.y) * Math.min(1, 0.25 * dt);
    }

    function draw(dt, timeSec) {
        ArcadeBase.drawBackground(ctx, state.stars, WIDTH, HEIGHT, dt, '#111622', '#1d2436', 'rgba(241, 143, 1, 0.06)');

        const wave = WAVES[state.waveIndex];
        const files = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

        // Board Frame
        ctx.save();
        ctx.fillStyle = '#0b121c';
        ctx.strokeStyle = '#F5A623';
        ctx.lineWidth = 3;
        ArcadeBase.roundRect(ctx, BOARD_X - 10, BOARD_Y - 10, COLS * TILE_W + 20, ROWS * TILE_H + 20, 12);
        ctx.fill();
        ctx.stroke();

        // Top HUD label on board
        ctx.fillStyle = '#FFD166';
        ctx.font = 'bold 13px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`TABLERO TÁCTICO · TU PIEZA: ${wave.pieceIcon} ${wave.pieceName.toUpperCase()}`, WIDTH / 2, 20);
        ctx.restore();

        // Chessboard Squares
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const x = BOARD_X + c * TILE_W;
                const y = BOARD_Y + r * TILE_H;
                const isLight = (r + c) % 2 === 0;
                ctx.fillStyle = isLight ? '#2a394a' : '#182330';
                ctx.fillRect(x, y, TILE_W, TILE_H);

                // Subtle coordinates on edges
                if (r === ROWS - 1) {
                    ctx.fillStyle = 'rgba(255,255,255,0.28)';
                    ctx.font = '600 9px Orbitron, sans-serif';
                    ctx.textAlign = 'right';
                    ctx.fillText(files[c], x + TILE_W - 4, y + TILE_H - 4);
                }
            }
        }

        // Legal chess capture paths from player piece to targets
        const startPt = cellCenter(wave.playerPos.c, wave.playerPos.r);
        wave.targets.forEach((t, i) => {
            const dest = cellCenter(t.c, t.r);
            const color = ArcadeBase.COLORS[i % ArcadeBase.COLORS.length];
            const isHover = state.hoverIdx === i;

            // Highlight target square
            const sx = BOARD_X + t.c * TILE_W;
            const sy = BOARD_Y + t.r * TILE_H;
            ctx.save();
            ctx.fillStyle = isHover ? 'rgba(0, 245, 212, 0.25)' : 'rgba(241, 143, 1, 0.14)';
            ctx.fillRect(sx + 2, sy + 2, TILE_W - 4, TILE_H - 4);
            ctx.strokeStyle = isHover ? '#00F5D4' : color;
            ctx.lineWidth = isHover ? 3 : 2;
            ctx.strokeRect(sx + 2, sy + 2, TILE_W - 4, TILE_H - 4);

            // Legal move line (for Knight draw L-path, others straight/diagonal)
            ctx.setLineDash([5, 5]);
            ctx.strokeStyle = isHover ? '#00F5D4' : 'rgba(255, 255, 255, 0.35)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(startPt.x, startPt.y);
            if (wave.pieceName === 'Caballo') {
                ctx.lineTo(dest.x, startPt.y);
            }
            ctx.lineTo(dest.x, dest.y);
            ctx.stroke();
            ctx.restore();

            // Enemy black piece & option label
            if (!state.locked || i !== wave.correctIndex) {
                ctx.save();
                ctx.font = '26px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = '#0F172A';
                ctx.fillText(t.enemy, dest.x, dest.y - 8);

                // Badge + short label
                ctx.fillStyle = color;
                ArcadeBase.roundRect(ctx, sx + 3, sy + TILE_H - 23, TILE_W - 6, 20, 6);
                ctx.fill();
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 11px Inter, sans-serif';
                ctx.fillText(`${wave.options[i].key}: ${wave.options[i].short}`, dest.x, sy + TILE_H - 13);
                ctx.restore();
            }
        });

        // White Player Chess Piece (glowing)
        const pulse = Math.sin(timeSec * 4) * 2;
        ctx.save();
        ctx.shadowColor = '#00F5D4';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(state.piecePos.x, state.piecePos.y, 21 + pulse * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = '#EAF2F8';
        ctx.fill();
        ctx.strokeStyle = '#00F5D4';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.fillStyle = '#162638';
        ctx.font = '26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(wave.pieceIcon, state.piecePos.x, state.piecePos.y + 1);
        ctx.restore();

        ArcadeBase.updateAndDrawParticles(ctx, state.particles, dt);
    }

    function destroy() {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        clearInterval(timerId);
        timerId = null;
        if (keyBound) {
            window.removeEventListener('keydown', onKeyDown);
            keyBound = false;
        }
        if (canvas) {
            canvas.removeEventListener('pointermove', onPointerMove);
            canvas.removeEventListener('click', onCanvasClick);
        }
        canvas = null;
        ctx = null;
    }

    return { start, destroy };
})();
