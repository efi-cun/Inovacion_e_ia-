/* ========================================
   Module 5 Mini-Game — "Defensa de Escudos"
   Shield Defense against the 7 Workplace Hazards
   ======================================== */
const Modulo5Game = (() => {
    const WAVES = [
        {
            prompt: 'PELIGRO ENTRANTE: "🦠 Virus y bacterias" — ¡Activa el escudo correcto!',
            meteorIcon: '🦠',
            meteorLabel: 'Virus y bacterias',
            options: [
                { key: '1', label: 'Peligro Biológico', short: 'Biológico' },
                { key: '2', label: 'Peligro Físico', short: 'Físico' },
                { key: '3', label: 'Peligro Químico', short: 'Químico' },
                { key: '4', label: 'Peligro Biomecánico', short: 'Biomecánico' }
            ],
            correctIndex: 0,
            explanation: '¡Bloqueado! Virus, bacterias y hongos pertenecen al Peligro Biológico.'
        },
        {
            prompt: 'PELIGRO ENTRANTE: "🔊 Ruido excesivo en zona de trabajo" — ¡Activa el escudo!',
            meteorIcon: '🔊',
            meteorLabel: 'Ruido excesivo',
            options: [
                { key: '1', label: 'Peligro Químico', short: 'Químico' },
                { key: '2', label: 'Peligro Físico', short: 'Físico' },
                { key: '3', label: 'Peligro Psicosocial', short: 'Psicosocial' },
                { key: '4', label: 'Peligro Natural', short: 'Natural' }
            ],
            correctIndex: 1,
            explanation: '¡Escudo perfecto! Ruido, vibraciones e iluminación son Peligros Físicos.'
        },
        {
            prompt: 'PELIGRO ENTRANTE: "🧪 Vapores tóxicos y sustancias" — ¡Activa el escudo!',
            meteorIcon: '🧪',
            meteorLabel: 'Vapores tóxicos',
            options: [
                { key: '1', label: 'Peligro Biomecánico', short: 'Biomecánico' },
                { key: '2', label: 'Peligro de Seguridad', short: 'Seguridad' },
                { key: '3', label: 'Peligro Químico', short: 'Químico' },
                { key: '4', label: 'Peligro Biológico', short: 'Biológico' }
            ],
            correctIndex: 2,
            explanation: '¡Neutralizado! Gases, polvos y vapores tóxicos son Peligro Químico.'
        },
        {
            prompt: 'PELIGRO ENTRANTE: "💪 Posturas inadecuadas (causan lumbalgia o hernias)" — ¡Escudo!',
            meteorIcon: '💪',
            meteorLabel: 'Posturas inadecuadas',
            options: [
                { key: '1', label: 'Peligro Natural', short: 'Natural' },
                { key: '2', label: 'Peligro Psicosocial', short: 'Psicosocial' },
                { key: '3', label: 'Peligro Físico', short: 'Físico' },
                { key: '4', label: 'Peligro Biomecánico', short: 'Biomecánico' }
            ],
            correctIndex: 3,
            explanation: '¡Excelente defensa! Las posturas forzadas y cargas son Peligro Biomecánico.'
        },
        {
            prompt: 'AUTOCUIDADO: ¿Qué son las PAUSAS ACTIVAS durante la jornada laboral?',
            meteorIcon: '🧘',
            meteorLabel: 'Pausas Activas',
            options: [
                { key: '1', label: 'Periodos de recuperación tras la tensión generada por el trabajo', short: 'Recuperación laboral' },
                { key: '2', label: 'Actividades deportivas extremas obligatorias', short: 'Deporte extremo' },
                { key: '3', label: 'Vacaciones largas fuera de la ciudad', short: 'Vacaciones largas' }
            ],
            correctIndex: 0,
            explanation: '¡Así es! Las pausas activas recuperan cuerpo y mente tras la tensión laboral.'
        },
        {
            prompt: 'EQUIPOS: ¿Se pueden encender máquinas sin orden para probar cómo funcionan?',
            meteorIcon: '⚙️',
            meteorLabel: 'Operar máquinas',
            options: [
                { key: 'V', label: 'VERDADERO — Cualquiera puede encenderlas', short: 'VERDADERO' },
                { key: 'F', label: 'FALSO — Solo operar equipos autorizados y con capacitación', short: 'FALSO' }
            ],
            correctIndex: 1,
            explanation: '¡Protección total! Nunca enciendas máquinas sin orden ni capacitación.'
        }
    ];

    const WIDTH = 760;
    const HEIGHT = 370;
    const WAVE_TIME = 24;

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
            hintHtml: '🛡️ Detén el meteoro antes de que impacte: elige el escudo con <strong>1 · 2 · 3 · 4</strong> o <strong>clic</strong>.'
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
            meteorY: 66,
            shieldFlash: 0,
            stars: ArcadeBase.createStars(42, WIDTH, HEIGHT),
            pads: [],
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
        state.meteorY = 64;
        state.shieldFlash = 0;

        ArcadeBase.updateMissionHeader(idx + 1, WAVES.length, wave.prompt, state.timeLeft);

        const count = wave.options.length;
        const margin = count === 2 ? 210 : count === 3 ? 130 : 95;
        const span = WIDTH - margin * 2;
        state.pads = wave.options.map((opt, i) => ({
            index: i,
            key: opt.key,
            short: opt.short,
            x: count === 1 ? WIDTH / 2 : margin + (span / (count - 1)) * i,
            y: 316,
            w: count === 4 ? 170 : 216,
            h: 58,
            color: ArcadeBase.COLORS[i % ArcadeBase.COLORS.length]
        }));

        ArcadeBase.renderOptionButtons(wave.options, activateShield);
        notifyHud();

        clearInterval(timerId);
        timerId = setInterval(() => {
            if (!state || state.locked || state.finished) return;
            state.timeLeft -= 1;
            ArcadeBase.updateTimerUI(state.timeLeft);
            if (state.timeLeft <= 0) handleTimeout();
        }, 1000);
    }

    function activateShield(idx) {
        if (!state || state.locked || state.finished) return;
        state.locked = true;
        clearInterval(timerId);

        const wave = WAVES[state.waveIndex];
        const isCorrect = idx === wave.correctIndex;
        state.shieldFlash = 22;

        ArcadeBase.markOptionButtons(idx, wave.correctIndex);
        ArcadeBase.spawnParticles(state.particles, WIDTH / 2, state.meteorY, isCorrect ? '#2ECC71' : '#E74C3C', 28);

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
        ArcadeBase.showOverlay(false, `¡Impacto! ${wave.explanation}`);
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
            module: 5,
            score: state.score,
            total,
            percent,
            passed: percent >= 80,
            maxCombo: state.maxCombo
        };
        destroy();
        if (callbacks.onFinish) callbacks.onFinish(results);
    }

    function onCanvasClick(e) {
        if (!state || state.locked || state.finished) return;
        const pos = ArcadeBase.getCanvasPos(canvas, e.clientX, e.clientY, WIDTH, HEIGHT);
        for (const p of state.pads) {
            if (
                pos.x >= p.x - p.w / 2 &&
                pos.x <= p.x + p.w / 2 &&
                pos.y >= p.y - p.h / 2 &&
                pos.y <= p.y + p.h / 2
            ) {
                activateShield(p.index);
                return;
            }
        }
    }

    function onKeyDown(e) {
        if (!state || state.locked || state.finished) return;
        if (!document.getElementById('view-quiz')?.classList.contains('active')) return;
        const num = parseInt(e.key, 10);
        if (num >= 1 && num <= state.pads.length) {
            activateShield(num - 1);
        }
    }

    function bindEvents() {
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
        if (!state.locked) {
            // Descend gently over the 24s window from y=64 to y=200
            const progress = (WAVE_TIME - state.timeLeft) / WAVE_TIME;
            state.meteorY = 64 + progress * 130;
        }
        if (state.shieldFlash > 0) state.shieldFlash -= dt;
    }

    function draw(dt, timeSec) {
        ArcadeBase.drawBackground(ctx, state.stars, WIDTH, HEIGHT, dt, '#0f1626', '#1b2842', 'rgba(155, 89, 182, 0.11)');

        const wave = WAVES[state.waveIndex];

        // Descending Hazard Meteor
        if (!state.locked) {
            ctx.save();
            const wobble = Math.sin(timeSec * 4) * 16;
            const mx = WIDTH / 2 + wobble;
            ctx.beginPath();
            ctx.arc(mx, state.meteorY, 36, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(231, 76, 60, 0.25)';
            ctx.fill();
            ctx.strokeStyle = '#E74C3C';
            ctx.lineWidth = 3;
            ctx.stroke();

            ctx.font = '32px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(wave.meteorIcon, mx, state.meteorY);

            ctx.fillStyle = '#FFD166';
            ctx.font = 'bold 16px Inter, sans-serif';
            ctx.fillText(wave.meteorLabel, mx, state.meteorY + 52);
            ctx.restore();
        }

        // Hero & Energy Shield Dome
        ctx.save();
        ctx.beginPath();
        ctx.arc(WIDTH / 2, 245, 48, Math.PI * 1.1, Math.PI * 1.9);
        ctx.strokeStyle = state.shieldFlash > 0 ? '#2ECC71' : '#00F5D4';
        ctx.lineWidth = state.shieldFlash > 0 ? 6 : 3.5;
        ctx.stroke();

        ctx.font = '30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🧑‍💼', WIDTH / 2, 245);
        ctx.restore();

        // Shield Reactor Pads at bottom
        for (const p of state.pads) {
            const left = p.x - p.w / 2;
            const top = p.y - p.h / 2;
            ctx.save();
            ctx.fillStyle = 'rgba(15, 25, 35, 0.94)';
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 2.5;
            ArcadeBase.roundRect(ctx, left, top, p.w, p.h, 12);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(left + 20, p.y, 12, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 13px Orbitron, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(p.key, left + 20, p.y + 1);

            ctx.fillStyle = '#EAF2F8';
            ctx.font = 'bold 14.5px Inter, sans-serif';
            ctx.textAlign = 'left';
            ArcadeBase.drawWrappedText(ctx, p.short, left + 39, p.y - 4, p.w - 46, 16);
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
        if (canvas) canvas.removeEventListener('click', onCanvasClick);
        canvas = null;
        ctx = null;
    }

    return { start, destroy };
})();
