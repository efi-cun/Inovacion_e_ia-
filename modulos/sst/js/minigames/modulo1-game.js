/* ========================================
   Module 1 Mini-Game — "Defensor SST: Misión Espacial"
   Playable HTML5 Canvas Arcade Shooter evaluating Module 1
   ======================================== */
const Modulo1Game = (() => {
    const WAVES = [
        {
            prompt: '¿Qué significa la sigla SG-SST?',
            options: [
                { key: 'A', label: 'Sistema de Gestión de Seguridad y Salud en el Trabajo', short: 'Seguridad y Salud en el Trabajo' },
                { key: 'B', label: 'Sistema General de Servicios Sociales y Tributarios', short: 'Servicios Sociales y Tributarios' },
                { key: 'C', label: 'Servicio Global de Soporte y Tecnología', short: 'Soporte y Tecnología' },
                { key: 'D', label: 'Sistema de Garantía Salarial Total', short: 'Garantía Salarial Total' }
            ],
            correctIndex: 0,
            explanation: '¡Impacto directo! SG-SST es el Sistema de Gestión de Seguridad y Salud en el Trabajo.'
        },
        {
            prompt: '¿Cuál es la ARL oficial de los colaboradores de la CUN?',
            options: [
                { key: 'A', label: 'Positiva Seguros', short: 'Positiva' },
                { key: 'B', label: 'AURORA Seguros de Vida', short: 'AURORA Seguros' },
                { key: 'C', label: 'Sura Riesgos', short: 'Sura' },
                { key: 'D', label: 'Colmena ARL', short: 'Colmena' }
            ],
            correctIndex: 1,
            explanation: '¡Exacto! Nuestra ARL es AURORA Seguros de Vida.'
        },
        {
            prompt: '¿Cuál es un objetivo clave de la Gestión Ambiental CUNista?',
            options: [
                { key: 'A', label: 'Aumentar el consumo de papel en oficinas', short: 'Aumentar papel' },
                { key: 'B', label: 'Usar más plásticos desechables', short: 'Más plástico' },
                { key: 'C', label: 'Ignorar la normativa ambiental', short: 'Ignorar normas' },
                { key: 'D', label: 'Prevenir y controlar los impactos ambientales', short: 'Prevenir impactos' }
            ],
            correctIndex: 3,
            explanation: '¡Golpe crítico! La Gestión Ambiental previene y controla los impactos ambientales.'
        },
        {
            prompt: 'VERDADERO O FALSO: La Política SST de la CUN compromete a identificar peligros y valorar riesgos.',
            options: [
                { key: 'V', label: 'VERDADERO — Sí es compromiso institucional', short: 'VERDADERO' },
                { key: 'F', label: 'FALSO — No hace parte de la política', short: 'FALSO' }
            ],
            correctIndex: 0,
            explanation: '¡Verdadero! Identificar peligros y valorar riesgos es pilar de la Política SST.'
        },
        {
            prompt: '¿Qué busca prevenir principalmente el SG-SST en la jornada laboral?',
            options: [
                { key: 'A', label: 'Accidentes de Trabajo (AT) y Enfermedades Laborales (EL)', short: 'Prevenir AT y EL' },
                { key: 'B', label: 'Únicamente retrasos administrativos', short: 'Retrasos admin' },
                { key: 'C', label: 'Solo daños en equipos de cómputo', short: 'Daños de PC' },
                { key: 'D', label: 'Cambios de horario académico', short: 'Horarios' }
            ],
            correctIndex: 0,
            explanation: '¡Misión cumplida! El SG-SST previene Accidentes de Trabajo (AT) y Enfermedades Laborales (EL).'
        }
    ];

    const WIDTH = 760;
    const HEIGHT = 370;
    const WAVE_TIME = 25;
    const ORB_COLORS = ['#2E86AB', '#9B59B6', '#F18F01', '#16A085'];

    let container = null;
    let canvas = null;
    let ctx = null;
    let rafId = null;
    let timerId = null;
    let keyHandlersBound = false;

    let state = null;
    let callbacks = {};

    function start(hostElement, opts = {}) {
        destroy();
        container = hostElement;
        callbacks = opts;

        state = {
            waveIndex: 0,
            score: 0,
            lives: 3,
            combo: 0,
            maxCombo: 0,
            timeLeft: WAVE_TIME,
            locked: false,
            finished: false,
            shipX: WIDTH / 2,
            targetShipX: WIDTH / 2,
            keys: { left: false, right: false },
            bossX: WIDTH / 2,
            bossDir: 1,
            bossHitTimer: 0,
            playerHitTimer: 0,
            stars: Array.from({ length: 48 }, () => ({
                x: Math.random() * WIDTH,
                y: Math.random() * HEIGHT,
                r: Math.random() * 1.8 + 0.6,
                s: Math.random() * 0.6 + 0.25
            })),
            capsules: [],
            particles: [],
            lasers: [],
            banner: null
        };

        renderShell();
        setupWave(0);
        bindEvents();
        lastTs = performance.now();
        rafId = requestAnimationFrame(loop);
    }

    function renderShell() {
        container.innerHTML = `
            <div class="arcade-mission-bar">
                <div class="arcade-wave-pill" id="arcade-wave-pill">OLEADA 1 / ${WAVES.length}</div>
                <div class="arcade-prompt" id="arcade-prompt"></div>
                <div class="arcade-timer-pill" id="arcade-timer-pill">⏱ ${WAVE_TIME}s</div>
            </div>
            <div class="arcade-canvas-wrap">
                <canvas id="sst-arcade-canvas" width="${WIDTH}" height="${HEIGHT}"></canvas>
                <div class="arcade-feedback-overlay hidden" id="arcade-feedback-overlay"></div>
            </div>
            <div class="arcade-controls-hint">
                🎮 Mueve la nave con <strong>← → / Mouse / Dedo</strong> y dispara a la cápsula correcta con <strong>Clic o Espacio</strong> (también puedes pulsar una opción abajo).
            </div>
            <div class="arcade-quick-options" id="arcade-quick-options"></div>
        `;
        canvas = document.getElementById('sst-arcade-canvas');
        ctx = canvas.getContext('2d');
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
        state.banner = null;

        document.getElementById('arcade-wave-pill').textContent = `OLEADA ${idx + 1} / ${WAVES.length}`;
        document.getElementById('arcade-prompt').textContent = wave.prompt;
        updateTimerUI();

        const overlay = document.getElementById('arcade-feedback-overlay');
        if (overlay) overlay.classList.add('hidden');

        // Position floating target capsules cleanly inside arena
        const count = wave.options.length;
        const marginX = count === 2 ? 190 : 102;
        const span = WIDTH - marginX * 2;
        state.capsules = wave.options.map((opt, i) => {
            const baseX = count === 1 ? WIDTH / 2 : marginX + (span / (count - 1)) * i;
            return {
                index: i,
                key: opt.key,
                short: opt.short,
                baseX,
                x: baseX,
                y: 120 + (i % 2) * 58,
                phase: i * 1.4,
                w: count === 2 ? 210 : 172,
                h: 62,
                color: ORB_COLORS[i % ORB_COLORS.length],
                alive: true
            };
        });

        // Sync clickable option cards below canvas
        const quickBox = document.getElementById('arcade-quick-options');
        quickBox.innerHTML = wave.options.map((opt, i) => `
            <button type="button" class="arcade-opt-btn" data-opt-index="${i}">
                <span class="arcade-opt-key" style="background:${ORB_COLORS[i % ORB_COLORS.length]}">${opt.key}</span>
                <span>${opt.label}</span>
            </button>
        `).join('');

        quickBox.querySelectorAll('.arcade-opt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const optIdx = parseInt(btn.dataset.optIndex, 10);
                fireAtCapsule(optIdx);
            });
        });

        notifyHud();

        clearInterval(timerId);
        timerId = setInterval(() => {
            if (!state || state.locked || state.finished) return;
            state.timeLeft -= 1;
            updateTimerUI();
            if (state.timeLeft <= 0) {
                handleWaveTimeout();
            }
        }, 1000);
    }

    function updateTimerUI() {
        const el = document.getElementById('arcade-timer-pill');
        if (!el || !state) return;
        el.textContent = `⏱ ${state.timeLeft}s`;
        el.classList.toggle('urgent', state.timeLeft <= 6);
    }

    function fireAtCapsule(optIndex) {
        if (!state || state.locked || state.finished) return;
        const cap = state.capsules[optIndex];
        if (!cap || !cap.alive) return;

        state.locked = true;
        clearInterval(timerId);
        state.targetShipX = cap.x;
        state.shipX = cap.x;

        // Player laser from ship to capsule
        state.lasers.push({
            x1: state.shipX,
            y1: HEIGHT - 48,
            x2: cap.x,
            y2: cap.y,
            color: '#00f5d4',
            life: 1
        });

        const wave = WAVES[state.waveIndex];
        const isCorrect = optIndex === wave.correctIndex;
        cap.alive = false;
        spawnExplosion(cap.x, cap.y, isCorrect ? '#2ECC71' : '#E74C3C', 22);

        const buttons = document.querySelectorAll('.arcade-opt-btn');
        buttons.forEach(b => (b.disabled = true));
        if (buttons[wave.correctIndex]) buttons[wave.correctIndex].classList.add('correct');
        if (!isCorrect && buttons[optIndex]) buttons[optIndex].classList.add('incorrect');

        if (isCorrect) {
            state.score += 1;
            state.combo += 1;
            state.maxCombo = Math.max(state.maxCombo, state.combo);
            state.bossHitTimer = 18;

            // Secondary beam hitting the boss
            state.lasers.push({
                x1: cap.x,
                y1: cap.y,
                x2: state.bossX,
                y2: 46,
                color: '#FFD166',
                life: 1.2
            });
            spawnExplosion(state.bossX, 46, '#FFD166', 28);

            if (typeof GameEngine !== 'undefined') {
                GameEngine.SoundFX.correct(state.combo);
                GameEngine.showFloatingReward(
                    state.combo >= 2 ? `🔥 COMBO x${state.combo}!` : '⚔️ ¡Impacto al Jefe!',
                    state.combo >= 2 ? 'combo' : 'xp'
                );
            }
            showOverlay(true, wave.explanation);
        } else {
            state.combo = 0;
            state.lives = Math.max(0, state.lives - 1);
            state.playerHitTimer = 18;

            state.lasers.push({
                x1: state.bossX,
                y1: 54,
                x2: state.shipX,
                y2: HEIGHT - 34,
                color: '#E74C3C',
                life: 1.2
            });
            spawnExplosion(state.shipX, HEIGHT - 34, '#E74C3C', 18);

            if (typeof GameEngine !== 'undefined') {
                GameEngine.SoundFX.wrong();
                GameEngine.showFloatingReward('💔 -1 Vida', 'damage');
            }
            showOverlay(false, wave.explanation);
        }

        notifyHud();
        setTimeout(() => {
            if (!state || state.finished) return;
            setupWave(state.waveIndex + 1);
        }, 1650);
    }

    function handleWaveTimeout() {
        if (!state || state.locked || state.finished) return;
        state.locked = true;
        clearInterval(timerId);
        state.combo = 0;
        state.lives = Math.max(0, state.lives - 1);
        state.playerHitTimer = 18;

        const wave = WAVES[state.waveIndex];
        const buttons = document.querySelectorAll('.arcade-opt-btn');
        buttons.forEach(b => (b.disabled = true));
        if (buttons[wave.correctIndex]) buttons[wave.correctIndex].classList.add('correct');

        if (typeof GameEngine !== 'undefined') {
            GameEngine.SoundFX.wrong();
            GameEngine.showFloatingReward('⏱ Tiempo agotado · -1 Vida', 'damage');
        }
        showOverlay(false, `Tiempo agotado. ${wave.explanation}`);
        notifyHud();

        setTimeout(() => {
            if (!state || state.finished) return;
            setupWave(state.waveIndex + 1);
        }, 1650);
    }

    function showOverlay(isCorrect, text) {
        const overlay = document.getElementById('arcade-feedback-overlay');
        if (!overlay) return;
        overlay.classList.remove('hidden', 'good', 'bad');
        overlay.classList.add(isCorrect ? 'good' : 'bad');
        overlay.innerHTML = `<span>${isCorrect ? '⚔️' : '💥'}</span> <span>${text}</span>`;
    }

    function spawnExplosion(x, y, color, count) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 3.8 + 1.2;
            state.particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                r: Math.random() * 4 + 2,
                color,
                life: 1
            });
        }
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
        const passed = percent >= 80;
        const results = {
            module: 1,
            score: state.score,
            total,
            percent,
            passed,
            maxCombo: state.maxCombo
        };
        destroy();
        if (callbacks.onFinish) {
            callbacks.onFinish(results);
        }
    }

    // ============ INPUT EVENTS ============
    function getCanvasCoords(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: ((clientX - rect.left) / rect.width) * WIDTH,
            y: ((clientY - rect.top) / rect.height) * HEIGHT
        };
    }

    function onPointerMove(e) {
        if (!state || state.locked) return;
        const pos = getCanvasCoords(e.clientX, e.clientY);
        state.targetShipX = Math.max(42, Math.min(WIDTH - 42, pos.x));
    }

    function onCanvasClick(e) {
        if (!state || state.locked || state.finished) return;
        const pos = getCanvasCoords(e.clientX, e.clientY);

        // Direct hit if clicked inside a capsule
        for (const cap of state.capsules) {
            if (!cap.alive) continue;
            if (
                pos.x >= cap.x - cap.w / 2 &&
                pos.x <= cap.x + cap.w / 2 &&
                pos.y >= cap.y - cap.h / 2 &&
                pos.y <= cap.y + cap.h / 2
            ) {
                fireAtCapsule(cap.index);
                return;
            }
        }

        // Otherwise fire straight up toward nearest capsule in ship's column
        fireClosestAboveShip();
    }

    function fireClosestAboveShip() {
        if (!state || state.locked) return;
        let best = null;
        let bestDist = Infinity;
        for (const cap of state.capsules) {
            if (!cap.alive) continue;
            const d = Math.abs(cap.x - state.shipX);
            if (d < bestDist && d <= cap.w * 0.65) {
                bestDist = d;
                best = cap;
            }
        }
        if (best) {
            fireAtCapsule(best.index);
        } else if (typeof GameEngine !== 'undefined') {
            // Visual warning laser miss without losing life
            state.lasers.push({
                x1: state.shipX,
                y1: HEIGHT - 48,
                x2: state.shipX,
                y2: 75,
                color: 'rgba(93, 173, 226, 0.55)',
                life: 0.7
            });
            GameEngine.SoundFX.click();
        }
    }

    function onKeyDown(e) {
        if (!state || state.finished) return;
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') state.keys.left = true;
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') state.keys.right = true;
        if (e.key === ' ' || e.key === 'Enter') {
            if (document.getElementById('view-quiz')?.classList.contains('active')) {
                e.preventDefault();
                fireClosestAboveShip();
            }
        }
    }

    function onKeyUp(e) {
        if (!state) return;
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') state.keys.left = false;
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') state.keys.right = false;
    }

    function bindEvents() {
        canvas.addEventListener('pointermove', onPointerMove);
        canvas.addEventListener('click', onCanvasClick);
        if (!keyHandlersBound) {
            window.addEventListener('keydown', onKeyDown);
            window.addEventListener('keyup', onKeyUp);
            keyHandlersBound = true;
        }
    }

    // ============ RENDER LOOP ============
    let lastTs = 0;
    function loop(ts) {
        if (!state || state.finished || !ctx) return;
        const dt = Math.min((ts - lastTs) / 16.67, 2.5);
        lastTs = ts;
        update(dt, ts / 1000);
        draw(ts / 1000);
        rafId = requestAnimationFrame(loop);
    }

    function update(dt, timeSec) {
        // Stars
        for (const s of state.stars) {
            s.y += s.s * dt;
            if (s.y > HEIGHT) {
                s.y = 0;
                s.x = Math.random() * WIDTH;
            }
        }

        // Ship steering
        if (state.keys.left) state.targetShipX -= 7 * dt;
        if (state.keys.right) state.targetShipX += 7 * dt;
        state.targetShipX = Math.max(42, Math.min(WIDTH - 42, state.targetShipX));
        state.shipX += (state.targetShipX - state.shipX) * Math.min(1, 0.25 * dt);

        // Boss patrol
        state.bossX += state.bossDir * 1.45 * dt;
        if (state.bossX > WIDTH - 90) state.bossDir = -1;
        if (state.bossX < 90) state.bossDir = 1;

        if (state.bossHitTimer > 0) state.bossHitTimer -= dt;
        if (state.playerHitTimer > 0) state.playerHitTimer -= dt;

        // Floating capsules gentle hover
        for (const cap of state.capsules) {
            if (!cap.alive) continue;
            cap.x = cap.baseX + Math.sin(timeSec * 1.6 + cap.phase) * 14;
        }

        // Lasers decay
        state.lasers = state.lasers.filter(l => {
            l.life -= 0.08 * dt;
            return l.life > 0;
        });

        // Particles
        state.particles = state.particles.filter(p => {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.life -= 0.035 * dt;
            return p.life > 0;
        });
    }

    function draw(timeSec) {
        // Space background
        const bgGrad = ctx.createLinearGradient(0, 0, 0, HEIGHT);
        bgGrad.addColorStop(0, '#0a121d');
        bgGrad.addColorStop(1, '#152538');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, WIDTH, HEIGHT);

        // Cyber grid floor
        ctx.strokeStyle = 'rgba(46, 134, 171, 0.14)';
        ctx.lineWidth = 1;
        for (let x = 0; x <= WIDTH; x += 38) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, HEIGHT);
            ctx.stroke();
        }
        for (let y = 0; y <= HEIGHT; y += 38) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(WIDTH, y);
            ctx.stroke();
        }

        // Stars
        ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
        for (const s of state.stars) {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Aim guide line from ship
        if (!state.locked) {
            ctx.save();
            ctx.setLineDash([5, 6]);
            ctx.strokeStyle = 'rgba(0, 245, 212, 0.25)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(state.shipX, HEIGHT - 50);
            ctx.lineTo(state.shipX, 82);
            ctx.stroke();
            ctx.restore();
        }

        // Boss at top
        const bossY = 42 + Math.sin(timeSec * 3) * 4;
        ctx.save();
        if (state.bossHitTimer > 0) {
            ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6);
        }
        ctx.beginPath();
        ctx.arc(state.bossX, bossY, 28, 0, Math.PI * 2);
        ctx.fillStyle = state.bossHitTimer > 0 ? 'rgba(255, 209, 102, 0.45)' : 'rgba(231, 76, 60, 0.25)';
        ctx.fill();
        ctx.strokeStyle = '#E74C3C';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.font = '30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('👾', state.bossX, bossY + 2);
        ctx.restore();

        // Target capsules
        for (const cap of state.capsules) {
            if (!cap.alive) continue;
            const left = cap.x - cap.w / 2;
            const top = cap.y - cap.h / 2;

            ctx.save();
            ctx.fillStyle = 'rgba(18, 32, 48, 0.92)';
            ctx.strokeStyle = cap.color;
            ctx.lineWidth = 2.5;
            roundRect(ctx, left, top, cap.w, cap.h, 12);
            ctx.fill();
            ctx.stroke();

            // Key badge circle
            ctx.fillStyle = cap.color;
            ctx.beginPath();
            ctx.arc(left + 21, cap.y, 13, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 14px Orbitron, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(cap.key, left + 21, cap.y + 1);

            // Short label inside capsule
            ctx.fillStyle = '#EAF2F8';
            ctx.font = 'bold 13.5px Inter, sans-serif';
            ctx.textAlign = 'left';
            drawWrappedText(ctx, cap.short, left + 40, cap.y - 5, cap.w - 48, 16);
            ctx.restore();
        }

        // Lasers
        for (const l of state.lasers) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, l.life));
            ctx.strokeStyle = l.color;
            ctx.lineWidth = 5;
            ctx.shadowColor = l.color;
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.moveTo(l.x1, l.y1);
            ctx.lineTo(l.x2, l.y2);
            ctx.stroke();
            ctx.restore();
        }

        // Particles
        for (const p of state.particles) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // Player Ship at bottom
        const shipY = HEIGHT - 32;
        ctx.save();
        if (state.playerHitTimer > 0) {
            ctx.translate((Math.random() - 0.5) * 8, 0);
        }
        // Thruster glow
        ctx.fillStyle = '#F18F01';
        ctx.beginPath();
        ctx.moveTo(state.shipX - 8, shipY + 14);
        ctx.lineTo(state.shipX + 8, shipY + 14);
        ctx.lineTo(state.shipX, shipY + 24 + Math.sin(timeSec * 28) * 4);
        ctx.closePath();
        ctx.fill();

        // Ship hull
        ctx.fillStyle = state.playerHitTimer > 0 ? '#E74C3C' : '#2E86AB';
        ctx.strokeStyle = '#00F5D4';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(state.shipX, shipY - 20);
        ctx.lineTo(state.shipX + 24, shipY + 14);
        ctx.lineTo(state.shipX - 24, shipY + 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.font = '18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🛡️', state.shipX, shipY + 2);
        ctx.restore();
    }

    function roundRect(c, x, y, w, h, r) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.arcTo(x + w, y, x + w, y + h, r);
        c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r);
        c.arcTo(x, y, x + w, y, r);
        c.closePath();
    }

    function drawWrappedText(c, text, x, y, maxW, lineH) {
        const words = text.split(' ');
        let line = '';
        const lines = [];
        for (const word of words) {
            const test = line ? `${line} ${word}` : word;
            if (c.measureText(test).width > maxW && line) {
                lines.push(line);
                line = word;
            } else {
                line = test;
            }
        }
        if (line) lines.push(line);
        const startY = y - ((lines.length - 1) * lineH) / 2 + 5;
        lines.slice(0, 2).forEach((ln, idx) => {
            c.fillText(ln, x, startY + idx * lineH);
        });
    }

    function destroy() {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        clearInterval(timerId);
        timerId = null;
        if (keyHandlersBound) {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('keyup', onKeyUp);
            keyHandlersBound = false;
        }
        if (canvas) {
            canvas.removeEventListener('pointermove', onPointerMove);
            canvas.removeEventListener('click', onCanvasClick);
        }
        canvas = null;
        ctx = null;
    }

    return {
        start,
        destroy
    };
})();
