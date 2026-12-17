/* ========================================
   App Controller — Main Application Logic
   ======================================== */
const App = (() => {
    const modules = { 1: Modulo1, 2: Modulo2, 3: Modulo3, 4: Modulo4, 5: Modulo5, 6: Modulo6 };
    const arcadeGames = {
        1: typeof Modulo1Game !== 'undefined' ? Modulo1Game : null,
        2: typeof Modulo2Game !== 'undefined' ? Modulo2Game : null,
        3: typeof Modulo3Game !== 'undefined' ? Modulo3Game : null,
        4: typeof Modulo4Game !== 'undefined' ? Modulo4Game : null,
        5: typeof Modulo5Game !== 'undefined' ? Modulo5Game : null,
        6: typeof Modulo6Game !== 'undefined' ? Modulo6Game : null
    };

    function destroyArcadeGames() {
        Object.values(arcadeGames).forEach(g => {
            if (g && typeof g.destroy === 'function') g.destroy();
        });
    }
    let currentModule = null;
    let currentSection = 0;
    let timerInterval = null;
    let battleState = {
        lives: 3,
        maxLives: 3,
        combo: 0,
        maxCombo: 0,
        bossHp: 0,
        bossMaxHp: 0
    };

    // ============ INITIALIZATION ============
    function init() {
        // Load saved theme
        initTheme();

        // Start default session and prepare dashboard immediately
        AuthManager.ensureGuestSession();
        setupEventListeners();
        showDashboard();

        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            loadingScreen.classList.add('fade-out');
            document.getElementById('app').classList.remove('hidden');

            setTimeout(() => loadingScreen.remove(), 500);
        }, 1500);
    }

    // ============ EVENT LISTENERS ============
    function setupEventListeners() {
        // Auth
        document.getElementById('btn-login').addEventListener('click', handleLogin);
        document.getElementById('btn-register').addEventListener('click', handleRegister);
        document.getElementById('show-register').addEventListener('click', e => { e.preventDefault(); toggleAuth('register'); });
        document.getElementById('show-login').addEventListener('click', e => { e.preventDefault(); toggleAuth('login'); });

        // Dashboard
        document.getElementById('btn-logout').addEventListener('click', handleLogout);
        document.getElementById('btn-links').addEventListener('click', () => toggleModal('modal-links', true));
        document.getElementById('close-links-modal').addEventListener('click', () => toggleModal('modal-links', false));
        document.querySelector('#modal-links .modal-overlay').addEventListener('click', () => toggleModal('modal-links', false));

        document.getElementById('close-info-modal').addEventListener('click', () => toggleModal('modal-info', false));
        document.querySelector('#modal-info .modal-overlay').addEventListener('click', () => toggleModal('modal-info', false));

        // Module navigation
        document.getElementById('btn-back-dashboard').addEventListener('click', showDashboard);
        document.getElementById('btn-prev-section').addEventListener('click', () => navigateSection(-1));
        document.getElementById('btn-next-section').addEventListener('click', () => navigateSection(1));

        // Quiz
        document.getElementById('btn-back-module').addEventListener('click', () => {
            destroyArcadeGames();
            showModule(currentModule);
        });
        document.getElementById('btn-next-question').addEventListener('click', handleNextQuestion);
        document.getElementById('btn-retry-quiz').addEventListener('click', () => startQuiz(currentModule));
        document.getElementById('btn-go-dashboard').addEventListener('click', showDashboard);

        // Certificate disabled
        document.getElementById('btn-certificate')?.addEventListener('click', showCertificate);
        document.getElementById('btn-back-from-cert')?.addEventListener('click', showDashboard);
        document.getElementById('btn-download-cert')?.addEventListener('click', downloadCertificate);

        // Enter key on inputs
        document.getElementById('login-password').addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
        document.getElementById('reg-password').addEventListener('keydown', e => { if (e.key === 'Enter') handleRegister(); });

        // Game HUD & Modals
        document.getElementById('btn-sound').addEventListener('click', handleToggleSound);
        document.getElementById('btn-achievements').addEventListener('click', openAchievementsModal);
        document.getElementById('close-achievements-modal').addEventListener('click', () => toggleModal('modal-achievements', false));
        document.querySelector('#modal-achievements .modal-overlay').addEventListener('click', () => toggleModal('modal-achievements', false));

        document.getElementById('btn-profile').addEventListener('click', openProfileModal);
        document.getElementById('btn-avatar-quick').addEventListener('click', openProfileModal);
        document.getElementById('close-profile-modal').addEventListener('click', () => toggleModal('modal-profile', false));
        document.querySelector('#modal-profile .modal-overlay').addEventListener('click', () => toggleModal('modal-profile', false));
        document.getElementById('btn-save-profile').addEventListener('click', handleSaveProfile);

        // Theme toggle
        document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
        document.getElementById('theme-toggle-float').addEventListener('click', toggleTheme);
    }

    // ============ VIEW MANAGEMENT ============
    function showView(viewId) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        const view = document.getElementById(`view-${viewId}`);
        if (view) view.classList.add('active');
        window.scrollTo(0, 0);
    }

    function showLanding() {
        showView('landing');
    }

    function showDashboard() {
        destroyArcadeGames();
        let user = AuthManager.getCurrentUser();
        if (!user) {
            AuthManager.ensureGuestSession();
            user = AuthManager.getCurrentUser();
        }

        showView('dashboard');
        clearInterval(timerInterval);

        document.getElementById('user-greeting').textContent = `Sesión iniciada · ${GameEngine.getState().playerName}`;
        document.getElementById('date-start').textContent = `Inicio: ${user.progress?.fechaInicio || '—'}`;

        renderGameHUD();
        updateProgress();
        updateModuleCards();
        updateCertificateSection();
    }

    // ============ AUTH HANDLERS ============
    function handleLogin() {
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;

        const result = AuthManager.login(email, password);
        if (result.success) {
            showDashboard();
        } else {
            showError('login-error', result.message);
        }
    }

    function handleRegister() {
        const name = document.getElementById('reg-name').value.trim();
        const cedula = document.getElementById('reg-id').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-password').value;

        const result = AuthManager.register(name, cedula, email, password);
        if (result.success) {
            const loginResult = AuthManager.login(email, password);
            if (loginResult.success) showDashboard();
        } else {
            showError('register-error', result.message);
        }
    }

    function handleLogout() {
        AuthManager.logout();
        clearInterval(timerInterval);
        showLanding();
        document.getElementById('login-email').value = '';
        document.getElementById('login-password').value = '';
    }

    function toggleAuth(type) {
        document.getElementById('login-form').classList.toggle('active', type === 'login');
        document.getElementById('register-form').classList.toggle('active', type === 'register');
        hideError('login-error');
        hideError('register-error');
    }

    function showError(elementId, message) {
        const el = document.getElementById(elementId);
        el.textContent = message;
        el.classList.remove('hidden');
    }

    function hideError(elementId) {
        document.getElementById(elementId).classList.add('hidden');
    }

    // ============ PROGRESS ============
    function updateProgress() {
        const user = AuthManager.getCurrentUser();
        if (!user || !user.progress) return;

        const p = user.progress;
        document.getElementById('progress-percent').textContent = `${p.progresoGeneral}%`;
        document.getElementById('progress-fill').style.width = `${p.progresoGeneral}%`;

        const completed = Object.values(p.modulos).filter(m => m.completado).length;
        document.getElementById('modules-completed').textContent = `${completed} de 6 mundos conquistados`;
    }

    function updateModuleCards() {
        const user = AuthManager.getCurrentUser();
        if (!user) return;
        const gameState = GameEngine.getState();

        for (let i = 1; i <= 6; i++) {
            const card = document.getElementById(`card-modulo${i}`);
            const status = document.getElementById(`status-${i}`);
            const mprogress = document.getElementById(`mprogress-${i}`);
            const starsEl = document.getElementById(`stars-${i}`);
            const ctaEl = document.getElementById(`cta-${i}`);
            const moduleStatus = ProgressManager.getModuleStatus(user.cedula || user.userId, i);
            const stars = gameState.moduleStars[i] || 0;

            card.classList.remove('locked', 'in-progress', 'completed');
            if (starsEl) {
                starsEl.textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
            }

            if (moduleStatus === 'completed') {
                card.classList.add('completed');
                status.textContent = '✅';
                mprogress.style.width = '100%';
                if (ctaEl) ctaEl.textContent = '🔄 REJUGAR NIVEL';
            } else if (moduleStatus === 'available') {
                card.classList.add('in-progress');
                status.textContent = '⚔️';
                mprogress.style.width = '0%';
                if (ctaEl) ctaEl.textContent = '▶ JUGAR NIVEL';
            } else {
                card.classList.add('locked');
                status.textContent = '🔒';
                mprogress.style.width = '0%';
                if (ctaEl) ctaEl.textContent = '🔒 BLOQUEADO';
            }
        }

        // Click handlers
        document.querySelectorAll('.module-card').forEach(card => {
            card.onclick = () => {
                const modNum = parseInt(card.dataset.module);
                const userId = user.cedula || user.userId;
                if (ProgressManager.isModuleUnlocked(userId, modNum)) {
                    GameEngine.SoundFX.click();
                    showModule(modNum);
                } else {
                    GameEngine.SoundFX.wrong();
                    card.style.animation = 'shake 0.5s ease';
                    setTimeout(() => card.style.animation = '', 500);
                }
            };
        });
    }

    function updateCertificateSection() {
        const section = document.getElementById('certificate-section');
        if (section) {
            section.classList.add('hidden');
        }
    }

    // ============ MODULE VIEW ============
    function showModule(moduleNum) {
        const mod = modules[moduleNum];
        if (!mod) return;

        currentModule = moduleNum;
        currentSection = 0;

        showView('module');

        document.getElementById('mod-header-num').textContent = `MUNDO ${String(moduleNum).padStart(2, '0')}`;
        document.getElementById('mod-header-title').textContent = mod.titulo;

        startTimer(mod.tiempo);
        renderSection();
    }

    function renderSection() {
        const mod = modules[currentModule];
        const section = mod.secciones[currentSection];
        const content = document.getElementById('module-content');

        content.innerHTML = section.contenido();

        // Style boss evaluation button inside final section
        content.querySelectorAll('button[onclick*="startQuiz"]').forEach(btn => {
            btn.textContent = '⚔️ Enfrentar al Jefe del Mundo';
        });

        // Award exploration XP on first visit to this section
        GameEngine.markSectionExplored(currentModule, section.id);

        // Update dots
        const dots = document.getElementById('section-dots');
        dots.innerHTML = '';
        mod.secciones.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.className = `section-dot ${i === currentSection ? 'active' : ''} ${i < currentSection ? 'completed' : ''}`;
            dot.onclick = () => { GameEngine.SoundFX.click(); currentSection = i; renderSection(); };
            dots.appendChild(dot);
        });

        // Update nav buttons
        document.getElementById('btn-prev-section').disabled = currentSection === 0;
        const nextBtn = document.getElementById('btn-next-section');
        if (currentSection === mod.secciones.length - 1) {
            nextBtn.textContent = 'Volver al Mapa 🗺️';
        } else {
            nextBtn.textContent = 'Siguiente Zona →';
        }

        // Init drag & drop if needed
        if (currentModule === 4 && section.id === 'clasificar') {
            setTimeout(() => Modulo4.initDragDrop(), 100);
        }

        // Init tabs
        initTabs();

        // Init scroll reveal
        initRevealAnimations();

        // Init mind map / concept map popups & neon discovery guides
        initMapPopups();
        initNeonGuides();
    }

    function navigateSection(direction) {
        const mod = modules[currentModule];
        const newSection = currentSection + direction;

        if (newSection < 0) return;
        if (newSection >= mod.secciones.length) {
            showDashboard();
            return;
        }

        currentSection = newSection;
        renderSection();
        window.scrollTo(0, 0);
    }

    // ============ TIMER ============
    function startTimer(minutes) {
        clearInterval(timerInterval);
        let remaining = minutes * 60;
        const timerEl = document.getElementById('mod-timer');

        timerInterval = setInterval(() => {
            const m = Math.floor(remaining / 60);
            const s = remaining % 60;
            timerEl.textContent = `⏱ ${m}:${String(s).padStart(2, '0')}`;

            if (remaining <= 0) {
                clearInterval(timerInterval);
                timerEl.textContent = '⏱ Tiempo estimado cumplido';
            }
            remaining--;
        }, 1000);
    }

    // ============ QUIZ (BOSS BATTLE) ============
    async function startQuiz(moduleNum) {
        currentModule = moduleNum;
        destroyArcadeGames();

        const arcadeStage = document.getElementById('arcade-game-stage');
        const questionBox = document.getElementById('quiz-question-box');
        const feedbackBox = document.getElementById('quiz-feedback');
        const world = GameEngine.WORLDS[moduleNum];
        const state = GameEngine.getState();

        document.getElementById('battle-player-avatar').textContent = state.avatar;
        document.getElementById('battle-player-name').textContent = state.playerName;
        document.getElementById('battle-boss-name').textContent = world ? world.bossName : 'Jefe del Nivel';
        document.getElementById('battle-boss-icon').textContent = world ? world.bossIcon : '👾';

        const gameEngine = arcadeGames[moduleNum];
        if (gameEngine) {
            questionBox.classList.add('hidden');
            feedbackBox.classList.add('hidden');
            arcadeStage.classList.remove('hidden');

            showView('quiz');
            document.getElementById('quiz-title').textContent = `🎮 Misión Arcade — ${world ? world.bossName : 'Jefe'}`;
            document.getElementById('quiz-subtitle').textContent = `Mundo ${String(moduleNum).padStart(2, '0')} — ${modules[moduleNum].titulo}`;

            gameEngine.start(arcadeStage, {
                onWaveUpdate: (hud) => {
                    battleState = {
                        lives: hud.lives,
                        maxLives: 3,
                        combo: hud.combo,
                        maxCombo: hud.maxCombo,
                        bossHp: hud.bossHp,
                        bossMaxHp: hud.bossMaxHp
                    };
                    document.getElementById('quiz-counter').textContent = `${hud.current}/${hud.total}`;
                    document.getElementById('quiz-progress-fill').style.width = `${Math.round((hud.current / hud.total) * 100)}%`;
                    updateBattleHUD();
                },
                onFinish: (results) => {
                    arcadeStage.classList.add('hidden');
                    showQuizResult(results);
                }
            });
            return;
        }

        // Modules 2-6: standard Boss Battle quiz
        arcadeStage.classList.add('hidden');
        arcadeStage.innerHTML = '';
        questionBox.classList.remove('hidden');

        const questions = await ActivitiesEngine.startActivities(moduleNum);

        if (!questions) {
            alert('Error al cargar las preguntas. Intenta de nuevo.');
            return;
        }

        battleState = {
            lives: 3,
            maxLives: 3,
            combo: 0,
            maxCombo: 0,
            bossHp: questions.length,
            bossMaxHp: questions.length
        };

        updateBattleHUD();

        ActivitiesEngine.setOnCompleteCallback((isCorrect, explanation) => {
            const feedback = document.getElementById('quiz-feedback');
            feedback.classList.remove('hidden', 'correct', 'incorrect');
            feedback.classList.add(isCorrect ? 'correct' : 'incorrect');
            document.getElementById('feedback-icon').textContent = isCorrect ? '⚔️' : '💥';
            document.getElementById('feedback-text').textContent = explanation || (isCorrect ? '¡Golpe certero al jefe!' : '¡El jefe contraatacó!');

            if (isCorrect) {
                battleState.combo += 1;
                battleState.maxCombo = Math.max(battleState.maxCombo, battleState.combo);
                battleState.bossHp = Math.max(0, battleState.bossHp - 1);
                GameEngine.SoundFX.correct(battleState.combo);

                const bossAvatar = document.getElementById('battle-boss-icon');
                bossAvatar.classList.remove('hit');
                void bossAvatar.offsetWidth;
                bossAvatar.classList.add('hit');

                if (battleState.combo >= 2) {
                    GameEngine.showFloatingReward(`🔥 COMBO x${battleState.combo}!`, 'combo');
                } else {
                    GameEngine.showFloatingReward('⚔️ ¡Golpe Certero!', 'xp');
                }
            } else {
                battleState.combo = 0;
                battleState.lives = Math.max(0, battleState.lives - 1);
                GameEngine.SoundFX.wrong();
                GameEngine.showFloatingReward('💔 -1 Vida', 'damage');
            }

            updateBattleHUD();

            const isLast = !ActivitiesEngine.nextItem();
            const nextBtn = document.getElementById('btn-next-question');
            nextBtn.textContent = isLast ? 'Ver Resultado de Batalla 🏆' : 'Siguiente Turno →';
        });

        showView('quiz');
        document.getElementById('quiz-title').textContent = `⚔️ ${world ? world.bossName : 'Batalla de Jefe'}`;
        document.getElementById('quiz-subtitle').textContent = `Mundo ${String(moduleNum).padStart(2, '0')} — ${modules[moduleNum].titulo}`;

        renderQuestion();
    }

    function updateBattleHUD() {
        const hearts = '❤️'.repeat(battleState.lives) + '🖤'.repeat(Math.max(0, battleState.maxLives - battleState.lives));
        document.getElementById('battle-hearts').textContent = hearts;

        const hpPct = battleState.bossMaxHp > 0
            ? Math.round((battleState.bossHp / battleState.bossMaxHp) * 100)
            : 0;
        document.getElementById('boss-hp-fill').style.width = `${hpPct}%`;
        document.getElementById('battle-boss-hp-text').textContent = `HP ${hpPct}%`;

        const comboEl = document.getElementById('battle-combo');
        if (battleState.combo >= 2) {
            comboEl.textContent = `🔥 COMBO x${battleState.combo}`;
            comboEl.classList.remove('hidden');
        } else {
            comboEl.classList.add('hidden');
        }
    }

    function renderQuestion() {
        const question = ActivitiesEngine.getCurrentItem();
        if (!question) return showQuizResult();

        const progress = ActivitiesEngine.getProgress();
        document.getElementById('quiz-counter').textContent = `${progress.current}/${progress.total}`;
        document.getElementById('quiz-progress-fill').style.width = `${progress.percent}%`;

        const quizQuestion = document.querySelector('.quiz-question');
        quizQuestion.innerHTML = ActivitiesEngine.renderItem(question);

        document.getElementById('quiz-feedback').classList.add('hidden');
    }

    function handleNextQuestion() {
        const question = ActivitiesEngine.getCurrentItem();
        if (question) {
            renderQuestion();
        } else {
            showQuizResult();
        }
    }

    function showQuizResult(customResults = null) {
        const results = customResults || ActivitiesEngine.getResults();
        const maxCombo = typeof results.maxCombo === 'number' ? results.maxCombo : battleState.maxCombo;
        showView('quiz-result');

        const icon = document.getElementById('result-icon');
        const starsEl = document.getElementById('result-stars');
        const title = document.getElementById('result-title');
        const message = document.getElementById('result-message');
        const scoreValue = document.getElementById('score-value');
        const scoreCircle = document.querySelector('.score-circle');

        scoreValue.textContent = results.percent;
        document.getElementById('correct-count').textContent = results.score;
        document.getElementById('incorrect-count').textContent = results.total - results.score;

        const dashBtn = document.getElementById('btn-go-dashboard');
        let allPassed = false;
        if (results.passed) {
            const user = AuthManager.getCurrentUser();
            const userId = user.cedula || user.userId;
            ProgressManager.completeModule(userId, currentModule, results.percent);
            allPassed = ProgressManager.isCourseComplete(userId);
        }

        const outcome = GameEngine.recordBattleOutcome(
            currentModule,
            results.percent,
            maxCombo,
            allPassed
        );

        starsEl.textContent = '⭐'.repeat(outcome.stars) + '☆'.repeat(3 - outcome.stars);
        document.getElementById('reward-xp').textContent = `+${outcome.xpEarned} XP`;
        document.getElementById('reward-coins').textContent = `+${outcome.coinsEarned} 🪙`;

        if (results.passed) {
            icon.textContent = '🏆';
            title.textContent = '¡Jefe Derrotado!';
            message.textContent = '¡Victoria! Has conquistado este mundo satisfactoriamente.';
            scoreCircle.classList.remove('fail');
            dashBtn.classList.remove('hidden');
            launchConfetti();
        } else {
            icon.textContent = '💥';
            title.textContent = '¡El Jefe Resistió!';
            message.textContent = `Necesitas al menos ${ActivitiesEngine.getPassScore()}% de precisión para derrotar al jefe. ¡Inténtalo de nuevo!`;
            scoreCircle.classList.add('fail');
            dashBtn.classList.add('hidden');
        }
    }

    // ============ GAME HUD & MODALS ============
    function renderGameHUD() {
        const state = GameEngine.getState();
        const levelInfo = GameEngine.getLevelInfo(state.xp);
        const totalStars = Object.values(state.moduleStars || {}).reduce((acc, s) => acc + s, 0);

        document.getElementById('hud-avatar').textContent = state.avatar;
        document.getElementById('hud-level').textContent = `NV ${levelInfo.level}`;
        document.getElementById('hud-player-name').textContent = state.playerName;
        document.getElementById('hud-rank-title').textContent = `${levelInfo.badge} ${levelInfo.title}`;
        document.getElementById('hud-xp-fill').style.width = `${levelInfo.progressPercent}%`;
        document.getElementById('hud-xp-text').textContent = levelInfo.nextXp
            ? `${state.xp} / ${levelInfo.nextXp} XP`
            : `${state.xp} XP (MÁX)`;
        document.getElementById('hud-stars-total').textContent = `⭐ ${totalStars} / 18`;
        document.getElementById('hud-coins').textContent = state.coins;
        document.getElementById('hud-best-streak').textContent = state.bestStreak;
        document.getElementById('achievements-count').textContent = `${state.achievements.length}/${GameEngine.ACHIEVEMENTS.length}`;
        document.getElementById('sound-icon').textContent = state.muted ? '🔇' : '🔊';
    }

    function handleToggleSound() {
        GameEngine.toggleMute();
        renderGameHUD();
    }

    function openAchievementsModal() {
        GameEngine.SoundFX.click();
        const unlocked = GameEngine.getState().achievements;
        const container = document.getElementById('achievements-list');
        container.innerHTML = `<div class="achievements-grid">${GameEngine.ACHIEVEMENTS.map(a => {
            const isUnlocked = unlocked.includes(a.id);
            return `
                <div class="achievement-item ${isUnlocked ? 'unlocked' : 'locked'}">
                    <div class="achievement-icon">${isUnlocked ? a.icon : '🔒'}</div>
                    <div class="achievement-info">
                        <strong>${a.title}</strong>
                        <p>${a.desc}</p>
                    </div>
                    <span class="achievement-xp">+${a.xp} XP</span>
                </div>
            `;
        }).join('')}</div>`;
        toggleModal('modal-achievements', true);
    }

    let selectedAvatar = null;
    function openProfileModal() {
        GameEngine.SoundFX.click();
        const state = GameEngine.getState();
        selectedAvatar = state.avatar;
        document.getElementById('profile-name-input').value = state.playerName;

        const picker = document.getElementById('avatar-picker');
        picker.innerHTML = GameEngine.AVATARS.map(av => `
            <button type="button" class="avatar-option ${av.icon === selectedAvatar ? 'selected' : ''}" data-avatar="${av.icon}">
                <span>${av.icon}</span>
                <span>${av.label}</span>
            </button>
        `).join('');

        picker.querySelectorAll('.avatar-option').forEach(btn => {
            btn.addEventListener('click', () => {
                GameEngine.SoundFX.click();
                selectedAvatar = btn.dataset.avatar;
                picker.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
            });
        });

        toggleModal('modal-profile', true);
    }

    function handleSaveProfile() {
        const nameInput = document.getElementById('profile-name-input').value.trim();
        GameEngine.updateProfile(nameInput || 'Colaborador CUN', selectedAvatar);
        GameEngine.SoundFX.xp();
        toggleModal('modal-profile', false);
        showDashboard();
    }

    // ============ CERTIFICATE ============
    function showCertificate() {
        return;
    }

    function downloadCertificate() {
        return;
    }

    // ============ MODAL ============
    function toggleModal(id, show) {
        const modal = document.getElementById(id);
        if (show) modal.classList.remove('hidden');
        else modal.classList.add('hidden');
    }

    // ============ TABS ============
    function initTabs() {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tabId = btn.dataset.tab;
                const container = btn.closest('.tabs-container');

                container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                container.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                const target = container.querySelector(`#tab-${tabId}`);
                if (target) target.classList.add('active');
            });
        });
    }

    // ============ SCROLL REVEAL ============
    function initRevealAnimations() {
        const reveals = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        reveals.forEach(el => observer.observe(el));
    }

    // ============ CONFETTI ============
    function launchConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const colors = ['#1B3A5C', '#2E86AB', '#F18F01', '#2ECC71', '#E74C3C', '#8E44AD'];

        for (let i = 0; i < 150; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                w: Math.random() * 10 + 5,
                h: Math.random() * 6 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                vy: Math.random() * 3 + 2,
                vx: Math.random() * 2 - 1,
                rotation: Math.random() * 360,
                rotSpeed: Math.random() * 10 - 5
            });
        }

        let frame = 0;
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                p.y += p.vy;
                p.x += p.vx;
                p.rotation += p.rotSpeed;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation * Math.PI / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });

            frame++;
            if (frame < 180) {
                requestAnimationFrame(animate);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }

        animate();
    }

    // ============ THEME MANAGEMENT ============
    function initTheme() {
        const saved = localStorage.getItem('sst_cun_theme');
        const theme = saved || 'dark';
        applyTheme(theme);
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('sst_cun_theme', next);
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const icon = theme === 'dark' ? '🌙' : '☀️';
        const knob = document.getElementById('theme-knob');
        const floatIcon = document.getElementById('theme-icon-float');
        if (knob) knob.textContent = icon;
        if (floatIcon) floatIcon.textContent = icon;
    }

    // ============ MAP POPUPS ============
    function initMapPopups() {
        // Remove existing overlay if any
        const existing = document.getElementById('mm-popup-overlay');
        if (existing) existing.remove();

        // Create overlay
        const overlay = document.createElement('div');
        overlay.id = 'mm-popup-overlay';
        overlay.className = 'mm-popup-overlay';
        overlay.innerHTML = `
            <div class="mm-popup">
                <div class="mm-popup-icon" id="mm-popup-icon"></div>
                <div class="mm-popup-title" id="mm-popup-title"></div>
                <div class="mm-popup-text" id="mm-popup-text"></div>
                <button class="mm-popup-close" id="mm-popup-close">Entendido ✓</button>
            </div>
        `;
        document.body.appendChild(overlay);

        // Close handlers
        overlay.addEventListener('click', e => {
            if (e.target === overlay) overlay.classList.remove('active');
        });
        document.getElementById('mm-popup-close').addEventListener('click', () => {
            overlay.classList.remove('active');
        });

        // Attach popup handler to SVG map nodes that do not already have inline onclick (Modules 2 & 3)
        document.querySelectorAll('.mm-node[data-info], .cm-box[data-info]').forEach(node => {
            node.style.cursor = 'pointer';
            if (!node.getAttribute('onclick')) {
                node.addEventListener('click', () => {
                    const icon = node.getAttribute('data-icon') || '💡';
                    const title = node.getAttribute('data-title') || '';
                    const info = node.getAttribute('data-info') || '';
                    showInfoModal(title, info, icon);
                });
            }
        });
    }

    // ============ NEON DISCOVERY GUIDES ============
    function initNeonGuides() {
        const prefix = `m${currentModule}-s${currentSection}`;

        function bindNeonTarget(el, key, triggerEl = el) {
            if (GameEngine.isHiddenExplored(key)) {
                el.classList.add('neon-explored');
            } else {
                el.classList.add('neon-guide');
            }
            triggerEl.addEventListener('click', () => {
                el.classList.remove('neon-guide');
                el.classList.add('neon-explored');
                GameEngine.markHiddenExplored(key);
            });
        }

        document.querySelectorAll('#module-content .flip-card').forEach((card, i) => {
            bindNeonTarget(card, `${prefix}-flip-${i}`);
        });

        document.querySelectorAll('#module-content .accordion').forEach((acc, i) => {
            const header = acc.querySelector('.accordion-header') || acc;
            bindNeonTarget(acc, `${prefix}-acc-${i}`, header);
        });

        document.querySelectorAll('#module-content .mm-node[data-info], #module-content .cm-box[data-info]').forEach((node, i) => {
            bindNeonTarget(node, `${prefix}-node-${i}`);
        });

        document.querySelectorAll('#module-content .tab-btn').forEach((btn, i) => {
            if (btn.classList.contains('active')) {
                btn.classList.add('neon-explored');
            } else {
                bindNeonTarget(btn, `${prefix}-tab-${i}`);
            }
        });

        document.querySelectorAll('#module-content .scenario-card').forEach((card, i) => {
            const key = `${prefix}-scen-${i}`;
            if (GameEngine.isHiddenExplored(key)) {
                card.classList.add('neon-explored');
            } else {
                card.classList.add('neon-guide');
            }
            card.querySelectorAll('.scenario-option').forEach(opt => {
                opt.addEventListener('click', () => {
                    card.classList.remove('neon-guide');
                    card.classList.add('neon-explored');
                    GameEngine.markHiddenExplored(key);
                });
            });
        });

        document.querySelectorAll('#module-content button[onclick*="openVideoPopup"]').forEach((btn, i) => {
            bindNeonTarget(btn, `${prefix}-vid-${i}`);
        });
    }

    // ============ VIDEO POPUP ============
    function openVideoPopup(title, videoSrc) {
        // Remove existing if any
        const existing = document.getElementById('video-popup-overlay');
        if (existing) existing.remove();

        const popup = document.createElement('div');
        popup.className = 'modal active';
        popup.innerHTML = `
            <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
            <div class="modal-content" style="max-width:800px; padding:1rem;">
                <div class="modal-header" style="margin-bottom:1rem">
                    <h2 style="font-size:1.2rem">${title}</h2>
                    <button class="modal-close" onclick="this.closest('.modal').remove()">✕</button>
                </div>
                <div class="video-container">
                    <video controls autoplay style="position:absolute;top:0;left:0;width:100%;height:100%">
                        <source src="${videoSrc}" type="video/mp4">
                    </video>
                </div>
            </div>
        `;
        document.body.appendChild(popup);
    }

    function showInfoModal(title, text, icon = 'ℹ️') {
        document.getElementById('modal-info-title').textContent = `${icon} ${title}`;
        document.getElementById('modal-info-text').textContent = text;
        toggleModal('modal-info', true);
    }

    // ============ PUBLIC API ============
    return {
        init,
        showDashboard,
        startQuiz,
        showModule,
        openVideoPopup,
        showInfoModal
    };
})();

// ============ START ============
document.addEventListener('DOMContentLoaded', App.init);
