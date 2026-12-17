/* ========================================
   Module 2 Mini-Game — "Tangram de Emergencias"
   Geometric Tangram Puzzle evaluating Evacuation & Brigade
   ======================================== */
const Modulo2Game = (() => {
    const WAVES = [
        {
            prompt: 'PIEZA 1/5 (Cima del Escudo): ¿Cuál es el PRIMER paso ante una emergencia?',
            slotName: 'Paso 1',
            options: [
                { key: 'A', label: 'Mantener la calma y evaluar el entorno', short: 'Mantener la calma' },
                { key: 'B', label: 'Correr gritando hacia el ascensor', short: 'Usar ascensor' },
                { key: 'C', label: 'Recoger todas las pertenencias primero', short: 'Recoger bolsos' }
            ],
            correctIndex: 0,
            explanation: '¡Pieza encajada! El primer paso ante toda emergencia es mantener la calma.'
        },
        {
            prompt: 'PIEZA 2/5 (Ala Izquierda): ¿Qué debes hacer inmediatamente después de mantener la calma?',
            slotName: 'Paso 2',
            options: [
                { key: 'A', label: 'Salir corriendo por cualquier pasillo', short: 'Improvisar ruta' },
                { key: 'B', label: 'Seguir las instrucciones de la Brigada de Emergencias', short: 'Seguir a la Brigada' },
                { key: 'C', label: 'Esperar sentado en el escritorio', short: 'Quedarse sentado' }
            ],
            correctIndex: 1,
            explanation: '¡Encaje perfecto! Sigue siempre las indicaciones de la Brigada de Emergencias.'
        },
        {
            prompt: 'PIEZA 3/5 (Ala Derecha): ¿Qué ruta debes usar para salir hacia el Punto de Reunión?',
            slotName: 'Paso 3',
            options: [
                { key: 'A', label: 'Ir al sótano o parqueadero cerrado', short: 'Ir al sótano' },
                { key: 'B', label: 'Tomar la ruta de evacuación señalizada hacia el Punto de Reunión', short: 'Ruta señalizada' },
                { key: 'C', label: 'Subir a la terraza del edificio', short: 'Subir a terraza' }
            ],
            correctIndex: 1,
            explanation: '¡Escudo reforzado! Dirígete por la ruta señalizada hasta el Punto de Reunión.'
        },
        {
            prompt: 'PIEZA 4/5 (Base Izquierda): ¿Qué es la Brigada de Emergencias de la CUN?',
            slotName: 'Brigada',
            options: [
                { key: 'A', label: 'Un grupo externo de vigilancia privada', short: 'Vigilancia externa' },
                { key: 'B', label: 'Trabajadores organizados y capacitados para prevenir y reaccionar', short: 'Colaboradores capacitados' },
                { key: 'C', label: 'Un comité deportivo y recreativo', short: 'Comité deportivo' }
            ],
            correctIndex: 1,
            explanation: '¡Correcto! La Brigada está formada por colaboradores capacitados para prevenir y actuar.'
        },
        {
            prompt: 'PIEZA 5/5 (Base Derecha): ¿Todas las sedes de la CUN tienen el mismo plan de emergencias?',
            slotName: 'Plan Sede',
            options: [
                { key: 'V', label: 'VERDADERO — Todas usan exactamente el mismo plan', short: 'Mismo plan' },
                { key: 'F', label: 'FALSO — Cada sede tiene su propio plan y se espera autorización para volver', short: 'Plan por sede' }
            ],
            correctIndex: 1,
            explanation: '¡Tangram completo! Cada sede tiene su propio plan y solo regresas cuando la brigada autorice.'
        }
    ];

    // 5 interlocking polygons forming an Emergency Shield Tangram on the left half
    const SLOTS = [
        { points: [[185, 62], [268, 134], [102, 134]], cx: 185, cy: 110, color: '#F18F01' },
        { points: [[102, 134], [185, 134], [185, 224], [116, 224]], cx: 147, cy: 179, color: '#2E86AB' },
        { points: [[185, 134], [268, 134], [254, 224], [185, 224]], cx: 223, cy: 179, color: '#9B59B6' },
        { points: [[116, 224], [185, 224], [185, 312]], cx: 162, cy: 254, color: '#16A085' },
        { points: [[185, 224], [254, 224], [185, 312]], cx: 208, cy: 254, color: '#2ECC71' }
    ];

    // Distinct tangram polygon shapes shown inside the right-hand tray
    const TRAY_SHAPES = [
        [[-58, -22], [58, -22], [44, 24], [-44, 24]],
        [[-58, 22], [0, -24], [58, 22]],
        [[-54, -22], [42, -22], [58, 22], [-38, 22]]
    ];

    const WIDTH = 760;
    const HEIGHT = 370;
    const WAVE_TIME = 28;

    let canvas = null;
    let ctx = null;
    let rafId = null;
    let timerId = null;
    let keyBound = false;
    let state = null;
    let callbacks = {};
    let lastTs = 0;

    function start(hostElement, opts = {}) {
        destroy();
        callbacks = opts;
        canvas = ArcadeBase.renderShell(hostElement, {
            width: WIDTH,
            height: HEIGHT,
            totalWaves: WAVES.length,
            timePerWave: WAVE_TIME,
            hintHtml: '🧩 <strong>Arrastra la pieza Tangram</strong> correcta hacia el espacio iluminado del escudo (o haz <strong>clic / teclas 1·2·3</strong> para encajarla).'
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
            solvedSlots: [],
            trayPieces: [],
            dragging: null,
            dragMoved: false,
            stars: ArcadeBase.createStars(34, WIDTH, HEIGHT),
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
        state.dragging = null;

        ArcadeBase.updateMissionHeader(idx + 1, WAVES.length, wave.prompt, state.timeLeft);

        const count = wave.options.length;
        const startY = count === 2 ? 128 : 92;
        const gapY = count === 2 ? 116 : 96;
        state.trayPieces = wave.options.map((opt, i) => ({
            index: i,
            key: opt.key,
            short: opt.short,
            homeX: 554,
            homeY: startY + i * gapY,
            x: 554,
            y: startY + i * gapY,
            w: 280,
            h: 72,
            shape: TRAY_SHAPES[i % TRAY_SHAPES.length],
            color: ArcadeBase.COLORS[i % ArcadeBase.COLORS.length]
        }));

        ArcadeBase.renderOptionButtons(wave.options, pickPiece);
        notifyHud();

        clearInterval(timerId);
        timerId = setInterval(() => {
            if (!state || state.locked || state.finished) return;
            state.timeLeft -= 1;
            ArcadeBase.updateTimerUI(state.timeLeft);
            if (state.timeLeft <= 0) handleTimeout();
        }, 1000);
    }

    function pickPiece(idx) {
        if (!state || state.locked || state.finished) return;
        const piece = state.trayPieces[idx];
        if (!piece) return;
        const slot = SLOTS[state.waveIndex];
        piece.x = slot.cx;
        piece.y = slot.cy;
        resolveChoice(idx);
    }

    function resolveChoice(idx) {
        if (!state || state.locked || state.finished) return;
        state.locked = true;
        state.dragging = null;
        clearInterval(timerId);

        const wave = WAVES[state.waveIndex];
        const slot = SLOTS[state.waveIndex];
        const isCorrect = idx === wave.correctIndex;

        ArcadeBase.markOptionButtons(idx, wave.correctIndex);

        if (isCorrect) {
            state.score += 1;
            state.combo += 1;
            state.maxCombo = Math.max(state.maxCombo, state.combo);
            state.solvedSlots.push({ slotIndex: state.waveIndex, correct: true });
            ArcadeBase.spawnParticles(state.particles, slot.cx, slot.cy, '#2ECC71', 28);
        } else {
            state.combo = 0;
            state.lives = Math.max(0, state.lives - 1);
            state.solvedSlots.push({ slotIndex: state.waveIndex, correct: false });
            // Return dragged piece smoothly to tray
            const p = state.trayPieces[idx];
            if (p) {
                p.x = p.homeX;
                p.y = p.homeY;
            }
            ArcadeBase.spawnParticles(state.particles, slot.cx, slot.cy, '#E74C3C', 22);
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
        state.dragging = null;
        clearInterval(timerId);
        state.combo = 0;
        state.lives = Math.max(0, state.lives - 1);
        state.solvedSlots.push({ slotIndex: state.waveIndex, correct: false });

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
            module: 2,
            score: state.score,
            total,
            percent,
            passed: percent >= 80,
            maxCombo: state.maxCombo
        };
        destroy();
        if (callbacks.onFinish) callbacks.onFinish(results);
    }

    // ============ POINTER DRAG / CLICK ============
    function onPointerDown(e) {
        if (!state || state.locked || state.finished) return;
        const pos = ArcadeBase.getCanvasPos(canvas, e.clientX, e.clientY, WIDTH, HEIGHT);
        for (const piece of state.trayPieces) {
            if (
                pos.x >= piece.x - piece.w / 2 &&
                pos.x <= piece.x + piece.w / 2 &&
                pos.y >= piece.y - piece.h / 2 &&
                pos.y <= piece.y + piece.h / 2
            ) {
                state.dragging = piece;
                state.dragMoved = false;
                if (typeof GameEngine !== 'undefined') GameEngine.SoundFX.click();
                return;
            }
        }
    }

    function onPointerMove(e) {
        if (!state || !state.dragging || state.locked) return;
        const pos = ArcadeBase.getCanvasPos(canvas, e.clientX, e.clientY, WIDTH, HEIGHT);
        if (Math.hypot(pos.x - state.dragging.homeX, pos.y - state.dragging.homeY) > 10) {
            state.dragMoved = true;
        }
        state.dragging.x = Math.max(60, Math.min(WIDTH - 60, pos.x));
        state.dragging.y = Math.max(40, Math.min(HEIGHT - 40, pos.y));
    }

    function onPointerUp() {
        if (!state || !state.dragging || state.locked) return;
        const piece = state.dragging;
        const slot = SLOTS[state.waveIndex];
        state.dragging = null;

        // Snap if dragged onto the Tangram board OR simply clicked without dragging
        const distToBoard = Math.hypot(piece.x - slot.cx, piece.y - slot.cy);
        if (!state.dragMoved || distToBoard < 155 || piece.x < 340) {
            piece.x = slot.cx;
            piece.y = slot.cy;
            resolveChoice(piece.index);
        } else {
            piece.x = piece.homeX;
            piece.y = piece.homeY;
        }
    }

    function onKeyDown(e) {
        if (!state || state.locked || state.finished) return;
        if (!document.getElementById('view-quiz')?.classList.contains('active')) return;
        const num = parseInt(e.key, 10);
        if (num >= 1 && num <= state.trayPieces.length) {
            pickPiece(num - 1);
        }
    }

    function bindEvents() {
        canvas.addEventListener('pointerdown', onPointerDown);
        canvas.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        if (!keyBound) {
            window.addEventListener('keydown', onKeyDown);
            keyBound = true;
        }
    }

    // ============ RENDER ============
    function loop(ts) {
        if (!state || state.finished || !ctx) return;
        const dt = Math.min((ts - lastTs) / 16.67, 2.5);
        lastTs = ts;
        draw(dt, ts / 1000);
        rafId = requestAnimationFrame(loop);
    }

    function drawPolygon(points, fill, stroke, lineW = 2.5, dashed = false) {
        ctx.save();
        if (dashed) ctx.setLineDash([6, 5]);
        ctx.beginPath();
        points.forEach(([x, y], idx) => {
            if (idx === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.closePath();
        if (fill) {
            ctx.fillStyle = fill;
            ctx.fill();
        }
        if (stroke) {
            ctx.strokeStyle = stroke;
            ctx.lineWidth = lineW;
            ctx.stroke();
        }
        ctx.restore();
    }

    function draw(dt, timeSec) {
        ArcadeBase.drawBackground(ctx, state.stars, WIDTH, HEIGHT, dt, '#0f172a', '#1e293b', 'rgba(0, 245, 212, 0.08)');

        // Left Board Panel (Tangram Silhouette)
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.strokeStyle = 'rgba(93, 173, 226, 0.35)';
        ctx.lineWidth = 2;
        ArcadeBase.roundRect(ctx, 24, 24, 324, 322, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 13px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TABLERO TANGRAM · ESCUDO SST', 186, 44);
        ctx.restore();

        // Draw 5 Tangram Slots on Left Board
        SLOTS.forEach((slot, idx) => {
            const solved = state.solvedSlots.find(s => s.slotIndex === idx);
            const isActive = idx === state.waveIndex && !state.locked;

            if (solved) {
                drawPolygon(
                    slot.points,
                    solved.correct ? slot.color : 'rgba(231, 76, 60, 0.45)',
                    '#FFFFFF',
                    2.5
                );
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 13px Inter, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(solved.correct ? '✓' : '✕', slot.cx, slot.cy);
            } else if (isActive) {
                const alpha = 0.22 + Math.sin(timeSec * 5) * 0.12;
                ctx.save();
                ctx.shadowColor = '#00F5D4';
                ctx.shadowBlur = 16;
                drawPolygon(slot.points, `rgba(0, 245, 212, ${alpha})`, '#00F5D4', 3, true);
                ctx.restore();

                ctx.fillStyle = '#00F5D4';
                ctx.font = 'bold 14px Orbitron, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(WAVES[idx].slotName.toUpperCase(), slot.cx, slot.cy);
            } else {
                drawPolygon(slot.points, 'rgba(255, 255, 255, 0.04)', 'rgba(148, 163, 184, 0.35)', 1.5, true);
                ctx.fillStyle = 'rgba(148, 163, 184, 0.75)';
                ctx.font = '700 14px Inter, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(`${idx + 1}`, slot.cx, slot.cy);
            }
        });

        // Right Tray Header
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
        ctx.strokeStyle = 'rgba(241, 143, 1, 0.35)';
        ctx.lineWidth = 2;
        ArcadeBase.roundRect(ctx, 372, 24, 364, 322, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFD166';
        ctx.font = 'bold 12.5px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PIEZAS (ARRASTRA O TOCA)', 554, 44);
        ctx.restore();

        // Draw Tray Tangram Pieces (dragged piece last so it floats on top)
        const orderedPieces = [...state.trayPieces].sort((a, b) =>
            a === state.dragging ? 1 : b === state.dragging ? -1 : 0
        );

        for (const p of orderedPieces) {
            const isDragged = p === state.dragging;
            const left = p.x - p.w / 2;
            const top = p.y - p.h / 2;

            ctx.save();
            if (isDragged) {
                ctx.shadowColor = '#00F5D4';
                ctx.shadowBlur = 18;
            }
            // Geometric Tangram card frame
            ctx.fillStyle = 'rgba(18, 32, 48, 0.96)';
            ctx.strokeStyle = isDragged ? '#00F5D4' : p.color;
            ctx.lineWidth = isDragged ? 3 : 2.5;
            ArcadeBase.roundRect(ctx, left, top, p.w, p.h, 12);
            ctx.fill();
            ctx.stroke();

            // Tangram geometric mini-polygon emblem inside the left side of piece
            const polyPts = p.shape.map(([px, py]) => [left + 32 + px * 0.34, p.y + py * 0.55]);
            drawPolygon(polyPts, p.color, '#FFFFFF', 1.5);

            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 13px Orbitron, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(p.key, left + 32, p.y + 1);

            ctx.fillStyle = '#EAF2F8';
            ctx.font = 'bold 15px Inter, sans-serif';
            ctx.textAlign = 'left';
            ArcadeBase.drawWrappedText(ctx, p.short, left + 64, p.y - 4, p.w - 76, 17);
            ctx.restore();
        }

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
        window.removeEventListener('pointerup', onPointerUp);
        if (canvas) {
            canvas.removeEventListener('pointerdown', onPointerDown);
            canvas.removeEventListener('pointermove', onPointerMove);
        }
        canvas = null;
        ctx = null;
    }

    return { start, destroy };
})();
