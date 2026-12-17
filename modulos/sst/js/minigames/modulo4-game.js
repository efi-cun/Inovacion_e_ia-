/* ========================================
   Module 4 Mini-Game — "Tiro al Blanco SST"
   Moving Bullseye Shooting Range (Actos, Condiciones & GTC 45)
   ======================================== */
const Modulo4Game = (() => {
    const WAVES = [
        {
            prompt: 'BLANCO 1: "💧 Piso mojado sin señalizar" — ¡Dispara al blanco correcto!',
            options: [
                { key: '1', label: 'Acto Inseguro (comportamiento del trabajador)', short: 'Acto Inseguro' },
                { key: '2', label: 'Condición Insegura (circunstancia del entorno)', short: 'Condición Insegura' }
            ],
            correctIndex: 1,
            explanation: '¡En el centro! Un piso mojado sin señalizar es una Condición Insegura del entorno.'
        },
        {
            prompt: 'BLANCO 2: "👷 Trabajador sin usar sus EPP" — ¡Apunta y dispara!',
            options: [
                { key: '1', label: 'Acto Inseguro (omisión o comportamiento humano)', short: 'Acto Inseguro' },
                { key: '2', label: 'Condición Insegura (falla física del área)', short: 'Condición Insegura' }
            ],
            correctIndex: 0,
            explanation: '¡Diana perfecta! No usar los EPP es un Acto Inseguro del colaborador.'
        },
        {
            prompt: 'BLANCO 3: "⚡ Cables eléctricos expuestos" — ¡Dispara a su clasificación!',
            options: [
                { key: '1', label: 'Acto Inseguro', short: 'Acto Inseguro' },
                { key: '2', label: 'Condición Insegura', short: 'Condición Insegura' }
            ],
            correctIndex: 1,
            explanation: '¡Tiro certero! Un cable expuesto es una Condición Insegura en la instalación.'
        },
        {
            prompt: 'BLANCO 4: "🪑 No usar elementos ergonómicos adecuadamente" — ¡Dispara!',
            options: [
                { key: '1', label: 'Acto Inseguro', short: 'Acto Inseguro' },
                { key: '2', label: 'Condición Insegura', short: 'Condición Insegura' }
            ],
            correctIndex: 0,
            explanation: '¡Excelente puntería! Es un comportamiento inadecuado del trabajador (Acto Inseguro).'
        },
        {
            prompt: 'BLANCO GTC 45: ¿Cómo se define un PELIGRO según la GTC 45?',
            options: [
                { key: '1', label: 'Fuente, situación o acto con potencial de daño', short: 'Potencial de daño' },
                { key: '2', label: 'Solo la probabilidad matemática de caer', short: 'Solo probabilidad' },
                { key: '3', label: 'Únicamente la severidad de una lesión', short: 'Solo severidad' }
            ],
            correctIndex: 0,
            explanation: '¡Diana GTC 45! Peligro es la fuente, situación o acto con potencial de daño.'
        },
        {
            prompt: 'TIRO FINAL: El RIESGO es la combinación de probabilidad y severidad.',
            options: [
                { key: '1', label: 'VERDADERO — Riesgo = Probabilidad × Severidad', short: 'VERDADERO' },
                { key: '2', label: 'FALSO — No depende de la probabilidad', short: 'FALSO' }
            ],
            correctIndex: 0,
            explanation: '¡Tiro ganador! Riesgo = Probabilidad × Severidad según la GTC 45.'
        }
    ];

    const WIDTH = 760;
    const HEIGHT = 370;
    const WAVE_TIME = 25;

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
            hintHtml: '🎯 Apunta con el <strong>mouse / dedo</strong> y haz <strong>clic</strong> sobre el blanco móvil correcto (o pulsa <strong>1 · 2 · 3</strong>).'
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
            aim: { x: WIDTH / 2, y: HEIGHT / 2 },
            targets: [],
            darts: [],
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
        state.darts = [];

        ArcadeBase.updateMissionHeader(idx + 1, WAVES.length, wave.prompt, state.timeLeft);

        const count = wave.options.length;
        const margin = count === 2 ? 210 : 145;
        const span = WIDTH - margin * 2;
        state.targets = wave.options.map((opt, i) => {
            const baseX = count === 1 ? WIDTH / 2 : margin + (span / (count - 1)) * i;
            return {
                index: i,
                key: opt.key,
                short: opt.short,
                baseX,
                x: baseX,
                y: count === 3 && i === 1 ? 128 : 178,
                radius: 42,
                phase: i * 1.9,
                speed: 1.5 + i * 0.35,
                color: ArcadeBase.COLORS[i % ArcadeBase.COLORS.length],
                hit: false
            };
        });

        ArcadeBase.renderOptionButtons(wave.options, shootTarget);
        notifyHud();

        clearInterval(timerId);
        timerId = setInterval(() => {
            if (!state || state.locked || state.finished) return;
            state.timeLeft -= 1;
            ArcadeBase.updateTimerUI(state.timeLeft);
            if (state.timeLeft <= 0) handleTimeout();
        }, 1000);
    }

    function shootTarget(idx) {
        if (!state || state.locked || state.finished) return;
        const t = state.targets[idx];
        if (!t) return;

        state.locked = true;
        clearInterval(timerId);
        t.hit = true;

        // Visual dart trail from bottom launcher to target center
        state.darts.push({
            x1: WIDTH / 2,
            y1: HEIGHT - 18,
            x2: t.x,
            y2: t.y,
            life: 1.2
        });

        const wave = WAVES[state.waveIndex];
        const isCorrect = idx === wave.correctIndex;

        ArcadeBase.markOptionButtons(idx, wave.correctIndex);
        ArcadeBase.spawnParticles(state.particles, t.x, t.y, isCorrect ? '#2ECC71' : '#E74C3C', 28);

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
            module: 4,
            score: state.score,
            total,
            percent,
            passed: percent >= 80,
            maxCombo: state.maxCombo
        };
        destroy();
        if (callbacks.onFinish) callbacks.onFinish(results);
    }

    function onPointerMove(e) {
        if (!state) return;
        state.aim = ArcadeBase.getCanvasPos(canvas, e.clientX, e.clientY, WIDTH, HEIGHT);
    }

    function onCanvasClick(e) {
        if (!state || state.locked || state.finished) return;
        const pos = ArcadeBase.getCanvasPos(canvas, e.clientX, e.clientY, WIDTH, HEIGHT);
        for (const t of state.targets) {
            const distCircle = Math.hypot(pos.x - t.x, pos.y - t.y);
            const inSign =
                pos.x >= t.x - 108 &&
                pos.x <= t.x + 108 &&
                pos.y >= t.y + 42 &&
                pos.y <= t.y + 84;
            if (distCircle <= t.radius + 10 || inSign) {
                shootTarget(t.index);
                return;
            }
        }
    }

    function onKeyDown(e) {
        if (!state || state.locked || state.finished) return;
        if (!document.getElementById('view-quiz')?.classList.contains('active')) return;
        const num = parseInt(e.key, 10);
        if (num >= 1 && num <= state.targets.length) {
            shootTarget(num - 1);
        }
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
        update(dt, ts / 1000);
        draw(dt, ts / 1000);
        rafId = requestAnimationFrame(loop);
    }

    function update(dt, timeSec) {
        if (!state.locked) {
            for (const t of state.targets) {
                t.x = t.baseX + Math.sin(timeSec * t.speed + t.phase) * 34;
            }
        }
        state.darts = state.darts.filter(d => {
            d.life -= 0.05 * dt;
            return d.life > 0;
        });
    }

    function drawBullseye(t) {
        const rings = [
            { r: t.radius, c: t.color },
            { r: t.radius * 0.72, c: '#FFFFFF' },
            { r: t.radius * 0.44, c: '#E74C3C' },
            { r: t.radius * 0.18, c: '#FFD166' }
        ];
        for (const ring of rings) {
            ctx.beginPath();
            ctx.arc(t.x, t.y, ring.r, 0, Math.PI * 2);
            ctx.fillStyle = ring.c;
            ctx.fill();
        }
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Sign board attached below the bullseye
        const signW = 216;
        const signH = 42;
        const left = t.x - signW / 2;
        const top = t.y + t.radius + 8;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
        ctx.strokeStyle = t.color;
        ctx.lineWidth = 2.5;
        ArcadeBase.roundRect(ctx, left, top, signW, signH, 10);
        ctx.fill();
        ctx.stroke();

        // Key circle
        ctx.fillStyle = t.color;
        ctx.beginPath();
        ctx.arc(left + 20, top + signH / 2, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 13px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(t.key, left + 20, top + signH / 2 + 1);

        ctx.fillStyle = '#EAF2F8';
        ctx.font = 'bold 15px Inter, sans-serif';
        ctx.textAlign = 'left';
        ArcadeBase.drawWrappedText(ctx, t.short, left + 40, top + signH / 2 - 2, signW - 48, 16, 1);
    }

    function draw(dt) {
        ArcadeBase.drawBackground(ctx, state.stars, WIDTH, HEIGHT, dt, '#141a29', '#1e293b', 'rgba(241, 143, 1, 0.08)');

        // Shooting gallery rails
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(30, 128);
        ctx.lineTo(WIDTH - 30, 128);
        ctx.moveTo(30, 178);
        ctx.lineTo(WIDTH - 30, 178);
        ctx.stroke();

        // Title banner
        ctx.fillStyle = '#FFD166';
        ctx.font = 'bold 13px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('GALERÍA DE TIRO AL BLANCO · APUNTA Y DISPARA', WIDTH / 2, 24);

        // Moving Bullseye Targets
        for (const t of state.targets) {
            drawBullseye(t);
        }

        // Flying Dart / Arrow laser
        for (const d of state.darts) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, d.life));
            ctx.strokeStyle = '#00F5D4';
            ctx.lineWidth = 4;
            ctx.shadowColor = '#00F5D4';
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.moveTo(d.x1, d.y1);
            ctx.lineTo(d.x2, d.y2);
            ctx.stroke();
            ctx.font = '24px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🎯', d.x2, d.y2);
            ctx.restore();
        }

        // Bottom Launcher & Crosshair Reticle
        ctx.save();
        ctx.fillStyle = '#2E86AB';
        ctx.strokeStyle = '#00F5D4';
        ctx.lineWidth = 2;
        ArcadeBase.roundRect(ctx, WIDTH / 2 - 28, HEIGHT - 32, 56, 28, 10);
        ctx.fill();
        ctx.stroke();
        ctx.font = '18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🏹', WIDTH / 2, HEIGHT - 17);
        ctx.restore();

        // Crosshair following cursor
        ctx.save();
        ctx.strokeStyle = '#00F5D4';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(state.aim.x, state.aim.y, 18, 0, Math.PI * 2);
        ctx.moveTo(state.aim.x - 25, state.aim.y);
        ctx.lineTo(state.aim.x + 25, state.aim.y);
        ctx.moveTo(state.aim.x, state.aim.y - 25);
        ctx.lineTo(state.aim.x, state.aim.y + 25);
        ctx.stroke();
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
