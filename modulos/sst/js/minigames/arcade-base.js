/* ========================================
   Shared Arcade Canvas Helper
   ======================================== */
const ArcadeBase = (() => {
    const COLORS = ['#2E86AB', '#9B59B6', '#F18F01', '#16A085'];

    function renderShell(host, { width, height, totalWaves, timePerWave, hintHtml }) {
        host.innerHTML = `
            <div class="arcade-mission-bar">
                <div class="arcade-wave-pill" id="arcade-wave-pill">OLEADA 1 / ${totalWaves}</div>
                <div class="arcade-prompt" id="arcade-prompt"></div>
                <div class="arcade-timer-pill" id="arcade-timer-pill">⏱ ${timePerWave}s</div>
            </div>
            <div class="arcade-canvas-wrap">
                <canvas id="sst-arcade-canvas" width="${width}" height="${height}"></canvas>
                <div class="arcade-feedback-overlay hidden" id="arcade-feedback-overlay"></div>
            </div>
            <div class="arcade-controls-hint">${hintHtml}</div>
            <div class="arcade-quick-options" id="arcade-quick-options"></div>
        `;
        return document.getElementById('sst-arcade-canvas');
    }

    function updateMissionHeader(waveNum, totalWaves, prompt, timeLeft) {
        const waveEl = document.getElementById('arcade-wave-pill');
        const promptEl = document.getElementById('arcade-prompt');
        const overlay = document.getElementById('arcade-feedback-overlay');
        if (waveEl) waveEl.textContent = `OLEADA ${waveNum} / ${totalWaves}`;
        if (promptEl) promptEl.textContent = prompt;
        if (overlay) overlay.classList.add('hidden');
        updateTimerUI(timeLeft);
    }

    function updateTimerUI(timeLeft) {
        const el = document.getElementById('arcade-timer-pill');
        if (!el) return;
        el.textContent = `⏱ ${timeLeft}s`;
        el.classList.toggle('urgent', timeLeft <= 6);
    }

    function showOverlay(isCorrect, text) {
        const overlay = document.getElementById('arcade-feedback-overlay');
        if (!overlay) return;
        overlay.classList.remove('hidden', 'good', 'bad');
        overlay.classList.add(isCorrect ? 'good' : 'bad');
        overlay.innerHTML = `<span>${isCorrect ? '⚔️' : '💥'}</span> <span>${text}</span>`;
    }

    function renderOptionButtons(options, onPick) {
        const quickBox = document.getElementById('arcade-quick-options');
        if (!quickBox) return;
        quickBox.innerHTML = options.map((opt, i) => `
            <button type="button" class="arcade-opt-btn" data-opt-index="${i}">
                <span class="arcade-opt-key" style="background:${COLORS[i % COLORS.length]}">${opt.key}</span>
                <span>${opt.label}</span>
            </button>
        `).join('');

        quickBox.querySelectorAll('.arcade-opt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                onPick(parseInt(btn.dataset.optIndex, 10));
            });
        });
    }

    function markOptionButtons(selectedIdx, correctIdx) {
        const buttons = document.querySelectorAll('.arcade-opt-btn');
        buttons.forEach(b => (b.disabled = true));
        if (buttons[correctIdx]) buttons[correctIdx].classList.add('correct');
        if (selectedIdx !== null && selectedIdx !== correctIdx && buttons[selectedIdx]) {
            buttons[selectedIdx].classList.add('incorrect');
        }
    }

    function createStars(count, w, h) {
        return Array.from({ length: count }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 1.7 + 0.5,
            s: Math.random() * 0.5 + 0.2
        }));
    }

    function drawBackground(ctx, stars, w, h, dt, topColor = '#0a121d', botColor = '#152538', gridColor = 'rgba(46, 134, 171, 0.14)') {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, topColor);
        bgGrad.addColorStop(1, botColor);
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = gridColor;
        ctx.lineWidth = 1;
        for (let x = 0; x <= w; x += 38) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        for (let y = 0; y <= h; y += 38) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        if (stars) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
            for (const s of stars) {
                s.y += s.s * dt;
                if (s.y > h) {
                    s.y = 0;
                    s.x = Math.random() * w;
                }
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function spawnParticles(particles, x, y, color, count) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 3.8 + 1.1;
            particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                r: Math.random() * 4 + 1.8,
                color,
                life: 1
            });
        }
    }

    function updateAndDrawParticles(ctx, particles, dt) {
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.life -= 0.035 * dt;
            if (p.life <= 0) {
                particles.splice(i, 1);
                continue;
            }
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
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

    function drawWrappedText(c, text, x, y, maxW, lineH, maxLines = 2) {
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
        const visible = lines.slice(0, maxLines);
        const startY = y - ((visible.length - 1) * lineH) / 2 + 4;
        visible.forEach((ln, idx) => {
            c.fillText(ln, x, startY + idx * lineH);
        });
    }

    function getCanvasPos(canvas, clientX, clientY, width, height) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: ((clientX - rect.left) / rect.width) * width,
            y: ((clientY - rect.top) / rect.height) * height
        };
    }

    function notifyResultFeedback(isCorrect, combo) {
        if (typeof GameEngine === 'undefined') return;
        if (isCorrect) {
            GameEngine.SoundFX.correct(combo);
            GameEngine.showFloatingReward(
                combo >= 2 ? `🔥 COMBO x${combo}!` : '⚔️ ¡Golpe Certero!',
                combo >= 2 ? 'combo' : 'xp'
            );
        } else {
            GameEngine.SoundFX.wrong();
            GameEngine.showFloatingReward('💔 -1 Vida', 'damage');
        }
    }

    return {
        COLORS,
        renderShell,
        updateMissionHeader,
        updateTimerUI,
        showOverlay,
        renderOptionButtons,
        markOptionButtons,
        createStars,
        drawBackground,
        spawnParticles,
        updateAndDrawParticles,
        roundRect,
        drawWrappedText,
        getCanvasPos,
        notifyResultFeedback
    };
})();
