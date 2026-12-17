/* ========================================
   Module 6 Mini-Game — "Batalla Final: Despacho de Comités"
   Committee Tower Defense against the Final Boss
   ======================================== */
const Modulo6Game = (() => {
    const WAVES = [
        {
            prompt: 'CASO 1: "Vigilar el cumplimiento de las normas de SST e investigar accidentes" — ¿Qué torre lo atiende?',
            ticket: '📋 Vigilar normas SST',
            options: [
                { key: '1', label: '🛡️ COPASST (Comité Paritario de SST)', short: '🛡️ COPASST' },
                { key: '2', label: '🤝 Comité de Convivencia Laboral', short: '🤝 Convivencia' },
                { key: '3', label: '🌈 Comité de Equidad y Diversidad', short: '🌈 Equidad' }
            ],
            correctIndex: 0,
            explanation: '¡Rayo cargado! El COPASST vigila las normas de Seguridad y Salud en el Trabajo.'
        },
        {
            prompt: 'CASO 2: "Prevenir conductas de acoso laboral y mediar conflictos" — ¿A qué comité va?',
            ticket: '💬 Prevención acoso laboral',
            options: [
                { key: '1', label: '🛡️ COPASST', short: '🛡️ COPASST' },
                { key: '2', label: '🤝 Comité de Convivencia Laboral', short: '🤝 Convivencia' },
                { key: '3', label: '🌈 Comité de Equidad y Diversidad', short: '🌈 Equidad' }
            ],
            correctIndex: 1,
            explanation: '¡Impacto dorado! El Comité de Convivencia Laboral previene el acoso laboral.'
        },
        {
            prompt: 'CASO 3: "Atender situaciones de violencia de género, inclusión y diversidad" — ¿A quién acudes?',
            ticket: '🏳️‍🌈 Inclusión y Equidad',
            options: [
                { key: '1', label: '🛡️ COPASST', short: '🛡️ COPASST' },
                { key: '2', label: '🤝 Comité de Convivencia Laboral', short: '🤝 Convivencia' },
                { key: '3', label: '🌈 Comité de Equidad de Género y Diversidad', short: '🌈 Equidad' }
            ],
            correctIndex: 2,
            explanation: '¡Golpe certero! El Comité de Equidad atiende violencia de género e inclusión.'
        },
        {
            prompt: 'CASO 4: Un colaborador sufre acoso laboral constante. ¿A qué comité debe acudir?',
            ticket: '🚨 Caso de acoso laboral',
            options: [
                { key: '1', label: 'Comité de Convivencia Laboral', short: '🤝 Convivencia' },
                { key: '2', label: 'COPASST', short: '🛡️ COPASST' },
                { key: '3', label: 'Solo soporte técnico', short: '💻 Soporte' }
            ],
            correctIndex: 0,
            explanation: '¡Correcto! Ante acoso laboral se acude al Comité de Convivencia Laboral.'
        },
        {
            prompt: 'ATAQUE FINAL: ¿Cuál es el correo oficial del Comité de Equidad de Género y Diversidad?',
            ticket: '📧 Canal oficial Equidad',
            options: [
                { key: 'V', label: 'VERDADERO: generoydiversidad@cun.edu.co', short: 'generoydiversidad@cun' },
                { key: 'F', label: 'FALSO: No tiene correo de contacto', short: 'Sin correo' }
            ],
            correctIndex: 0,
            explanation: '¡VICTORIA FINAL! El correo es generoydiversidad@cun.edu.co.'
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
            hintHtml: '👑 Activa la torre del comité correcto con <strong>1 · 2 · 3</strong> o <strong>clic</strong> para disparar el rayo al Jefe Final.'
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
            bossHit: 0,
            stars: ArcadeBase.createStars(55, WIDTH, HEIGHT),
            towers: [],
            beams: [],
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

        ArcadeBase.updateMissionHeader(idx + 1, WAVES.length, wave.prompt, state.timeLeft);

        const count = wave.options.length;
        const margin = count === 2 ? 210 : 145;
        const span = WIDTH - margin * 2;
        state.towers = wave.options.map((opt, i) => ({
            index: i,
            key: opt.key,
            short: opt.short,
            x: count === 1 ? WIDTH / 2 : margin + (span / (count - 1)) * i,
            y: 306,
            w: count === 2 ? 250 : 216,
            h: 68,
            color: ArcadeBase.COLORS[i % ArcadeBase.COLORS.length]
        }));

        ArcadeBase.renderOptionButtons(wave.options, fireTower);
        notifyHud();

        clearInterval(timerId);
        timerId = setInterval(() => {
            if (!state || state.locked || state.finished) return;
            state.timeLeft -= 1;
            ArcadeBase.updateTimerUI(state.timeLeft);
            if (state.timeLeft <= 0) handleTimeout();
        }, 1000);
    }

    function fireTower(idx) {
        if (!state || state.locked || state.finished) return;
        const tower = state.towers[idx];
        if (!tower) return;

        state.locked = true;
        clearInterval(timerId);

        const wave = WAVES[state.waveIndex];
        const isCorrect = idx === wave.correctIndex;

        ArcadeBase.markOptionButtons(idx, wave.correctIndex);

        if (isCorrect) {
            state.score += 1;
            state.combo += 1;
            state.maxCombo = Math.max(state.maxCombo, state.combo);
            state.bossHit = 22;
            state.beams.push({ x1: tower.x, y1: tower.y - 30, x2: WIDTH / 2, y2: 64, color: '#FFD166', life: 1.3 });
            ArcadeBase.spawnParticles(state.particles, WIDTH / 2, 64, '#FFD166', 32);
        } else {
            state.combo = 0;
            state.lives = Math.max(0, state.lives - 1);
            state.beams.push({ x1: WIDTH / 2, y1: 70, x2: tower.x, y2: tower.y - 20, color: '#E74C3C', life: 1.2 });
            ArcadeBase.spawnParticles(state.particles, tower.x, tower.y - 20, '#E74C3C', 22);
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
            module: 6,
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
        for (const t of state.towers) {
            if (
                pos.x >= t.x - t.w / 2 &&
                pos.x <= t.x + t.w / 2 &&
                pos.y >= t.y - t.h / 2 &&
                pos.y <= t.y + t.h / 2
            ) {
                fireTower(t.index);
                return;
            }
        }
    }

    function onKeyDown(e) {
        if (!state || state.locked || state.finished) return;
        if (!document.getElementById('view-quiz')?.classList.contains('active')) return;
        const num = parseInt(e.key, 10);
        if (num >= 1 && num <= state.towers.length) {
            fireTower(num - 1);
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
        if (state.bossHit > 0) state.bossHit -= dt;
        state.beams = state.beams.filter(b => {
            b.life -= 0.06 * dt;
            return b.life > 0;
        });
    }

    function draw(dt, timeSec) {
        ArcadeBase.drawBackground(ctx, state.stars, WIDTH, HEIGHT, dt, '#160d24', '#23163a', 'rgba(245, 166, 35, 0.11)');

        // Final Boss at top center
        const bossY = 60 + Math.sin(timeSec * 2.8) * 5;
        ctx.save();
        if (state.bossHit > 0) {
            ctx.translate((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6);
        }
        ctx.beginPath();
        ctx.arc(WIDTH / 2, bossY, 38, 0, Math.PI * 2);
        ctx.fillStyle = state.bossHit > 0 ? 'rgba(255, 209, 102, 0.5)' : 'rgba(241, 143, 1, 0.22)';
        ctx.fill();
        ctx.strokeStyle = '#FFD166';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.font = '36px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('👑', WIDTH / 2, bossY + 2);
        ctx.restore();

        // Active Ticket Card in center
        const wave = WAVES[state.waveIndex];
        ctx.save();
        ctx.fillStyle = 'rgba(22, 38, 56, 0.94)';
        ctx.strokeStyle = '#00F5D4';
        ctx.lineWidth = 2.5;
        ArcadeBase.roundRect(ctx, WIDTH / 2 - 165, 145, 330, 62, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 17px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(wave.ticket, WIDTH / 2, 176);
        ctx.restore();

        // Energy Beams
        for (const b of state.beams) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, b.life));
            ctx.strokeStyle = b.color;
            ctx.lineWidth = 6;
            ctx.shadowColor = b.color;
            ctx.shadowBlur = 16;
            ctx.beginPath();
            ctx.moveTo(b.x1, b.y1);
            ctx.lineTo(b.x2, b.y2);
            ctx.stroke();
            ctx.restore();
        }

        // Committee Towers at bottom
        for (const t of state.towers) {
            const left = t.x - t.w / 2;
            const top = t.y - t.h / 2;
            ctx.save();
            ctx.fillStyle = 'rgba(18, 28, 44, 0.95)';
            ctx.strokeStyle = t.color;
            ctx.lineWidth = 3;
            ArcadeBase.roundRect(ctx, left, top, t.w, t.h, 14);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = t.color;
            ctx.beginPath();
            ctx.arc(left + 22, t.y, 12, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 13px Orbitron, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(t.key, left + 22, t.y + 1);

            ctx.fillStyle = '#EAF2F8';
            ctx.font = 'bold 15px Inter, sans-serif';
            ctx.textAlign = 'left';
            ArcadeBase.drawWrappedText(ctx, t.short, left + 43, t.y - 4, t.w - 52, 16);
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
