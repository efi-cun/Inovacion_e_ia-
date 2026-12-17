/* ========================================
   Game Engine — Misión SST (RPG / Arcade)
   ======================================== */
const GameEngine = (() => {
    const STORAGE_KEY = 'sst_cun_game_state';
    let memoryState = null;
    let audioCtx = null;

    const RANKS = [
        { level: 1, xp: 0, title: 'Recluta SST', badge: '🔰' },
        { level: 2, xp: 150, title: 'Agente Preventivo', badge: '🛡️' },
        { level: 3, xp: 350, title: 'Brigadista CUN', badge: '🚨' },
        { level: 4, xp: 600, title: 'Inspector de Riesgos', badge: '🔍' },
        { level: 5, xp: 900, title: 'Guardián Maestro', badge: '⚡' },
        { level: 6, xp: 1250, title: 'Comandante SST', badge: '🏅' },
        { level: 7, xp: 1650, title: 'Leyenda CUNista', badge: '👑' }
    ];

    const AVATARS = [
        { id: 'shield', icon: '🛡️', label: 'Guardián' },
        { id: 'engineer', icon: '👷', label: 'Ingeniero/a' },
        { id: 'brigade', icon: '🚨', label: 'Brigadista' },
        { id: 'eco', icon: '🌱', label: 'Eco-Héroe' },
        { id: 'hero', icon: '🦸', label: 'Héroe SST' }
    ];

    const WORLDS = {
        1: {
            world: 'Mundo 1 · Base Central',
            title: 'Fundamentos de SST',
            subtitle: 'Política y Gestión Ambiental',
            bossName: 'Sombra de la Desinformación',
            bossIcon: '👾',
            xpReward: 150,
            coinReward: 50
        },
        2: {
            world: 'Mundo 2 · Zona de Alerta',
            title: 'Planes de Emergencia',
            subtitle: 'Brigada y rutas de evacuación',
            bossName: 'Titán del Caos',
            bossIcon: '🔥',
            xpReward: 150,
            coinReward: 50
        },
        3: {
            world: 'Mundo 3 · Laboratorio de Análisis',
            title: 'Accidente, Incidente y Enfermedad',
            subtitle: 'Clasificación y reporte',
            bossName: 'Espectro del Silencio',
            bossIcon: '⚡',
            xpReward: 200,
            coinReward: 75
        },
        4: {
            world: 'Mundo 4 · Campo de Inspección',
            title: 'Actos y Condiciones Inseguras',
            subtitle: 'Peligro y Riesgo',
            bossName: 'Trampa Invisible',
            bossIcon: '⚠️',
            xpReward: 200,
            coinReward: 75
        },
        5: {
            world: 'Mundo 5 · Fortaleza del Autocuidado',
            title: 'Peligros, Autocuidado y Equipos',
            subtitle: '7 tipos de peligros y prevención',
            bossName: 'Hidra de los 7 Peligros',
            bossIcon: '☣️',
            xpReward: 250,
            coinReward: 100
        },
        6: {
            world: 'Mundo 6 · Consejo Supremo',
            title: 'Comités de SST',
            subtitle: 'COPASST, Convivencia y Equidad',
            bossName: 'Jefe Final: Cultura Cero Riesgos',
            bossIcon: '👑',
            xpReward: 300,
            coinReward: 150
        }
    };

    const ACHIEVEMENTS = [
        { id: 'first_step', icon: '🌟', title: 'Primer Paso', desc: 'Explora tu primera zona de entrenamiento', xp: 25 },
        { id: 'first_boss', icon: '⚔️', title: 'Cazador Novato', desc: 'Derrota al jefe del Mundo 1', xp: 50 },
        { id: 'combo_master', icon: '🔥', title: 'Racha Imparable', desc: 'Consigue un combo x3 en batalla', xp: 50 },
        { id: 'perfection', icon: '💎', title: 'Perfección 3 Estrellas', desc: 'Derrota a un jefe con 100% de precisión', xp: 75 },
        { id: 'explorer', icon: '🧭', title: 'Explorador Total', desc: 'Explora 15 zonas de entrenamiento', xp: 75 },
        { id: 'hero_sst', icon: '🏆', title: 'Leyenda SST CUN', desc: 'Completa los 6 mundos de la aventura', xp: 150 }
    ];

    function defaultState() {
        return {
            playerName: 'Colaborador CUN',
            playerCedula: 'colaborador-cun',
            avatar: '🛡️',
            xp: 0,
            coins: 0,
            bestStreak: 0,
            exploredSections: [],
            exploredHiddenItems: [],
            moduleStars: {},
            achievements: [],
            muted: false
        };
    }

    function getState() {
        if (memoryState) return memoryState;
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                memoryState = { ...defaultState(), ...JSON.parse(raw) };
                return memoryState;
            }
        } catch {
            // Fallback to memoryState
        }
        memoryState = defaultState();
        saveState(memoryState);
        return memoryState;
    }

    function saveState(state) {
        memoryState = state;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
            // Keep memoryState when localStorage is unavailable
        }
    }

    function getLevelInfo(xp = getState().xp) {
        let current = RANKS[0];
        let next = RANKS[1];
        for (let i = 0; i < RANKS.length; i++) {
            if (xp >= RANKS[i].xp) {
                current = RANKS[i];
                next = RANKS[i + 1] || null;
            }
        }
        const prevXp = current.xp;
        const nextXp = next ? next.xp : current.xp;
        const progressPercent = next
            ? Math.min(100, Math.round(((xp - prevXp) / (nextXp - prevXp)) * 100))
            : 100;

        return {
            ...current,
            totalXp: xp,
            nextXp: next ? next.xp : null,
            progressPercent
        };
    }

    // ============ SOUND FX (Web Audio API) ============
    function getAudio() {
        if (getState().muted) return null;
        try {
            if (!audioCtx) {
                const Ctx = window.AudioContext || window.webkitAudioContext;
                if (Ctx) audioCtx = new Ctx();
            }
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            return audioCtx;
        } catch {
            return null;
        }
    }

    function playTone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0) {
        const ctx = getAudio();
        if (!ctx) return;
        const start = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(gainVal, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + duration);
    }

    const SoundFX = {
        click() {
            playTone(520, 0.06, 'triangle', 0.05);
        },
        xp() {
            playTone(660, 0.09, 'sine', 0.07, 0);
            playTone(880, 0.14, 'sine', 0.07, 0.07);
        },
        correct(combo = 1) {
            const base = 523.25 + Math.min(combo - 1, 4) * 65;
            playTone(base, 0.1, 'triangle', 0.09, 0);
            playTone(base * 1.25, 0.16, 'triangle', 0.09, 0.08);
        },
        wrong() {
            playTone(220, 0.14, 'sawtooth', 0.06, 0);
            playTone(165, 0.22, 'sawtooth', 0.06, 0.12);
        },
        victory() {
            [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
                playTone(f, 0.2, 'triangle', 0.09, idx * 0.1);
            });
        },
        defeat() {
            [330, 293.66, 246.94, 196].forEach((f, idx) => {
                playTone(f, 0.22, 'sawtooth', 0.05, idx * 0.12);
            });
        },
        levelUp() {
            [587.33, 739.99, 880, 1174.66].forEach((f, idx) => {
                playTone(f, 0.24, 'square', 0.05, idx * 0.09);
            });
        }
    };

    // ============ REWARDS & PROGRESSION ============
    function addRewards(xpAmount, coinAmount = 0, reasonText = '') {
        const state = getState();
        const prevLevel = getLevelInfo(state.xp).level;
        state.xp += xpAmount;
        state.coins += coinAmount;
        saveState(state);

        const newInfo = getLevelInfo(state.xp);
        if (reasonText) {
            showFloatingReward(reasonText, 'xp');
        }
        if (newInfo.level > prevLevel) {
            SoundFX.levelUp();
            showToast(`⬆️ ¡SUBISTE A NIVEL ${newInfo.level}!`, `${newInfo.badge} Nuevo rango: ${newInfo.title}`, 'levelup');
        }
        return newInfo;
    }

    function markSectionExplored(moduleNum, sectionId) {
        const state = getState();
        const key = `m${moduleNum}-${sectionId}`;
        if (state.exploredSections.includes(key)) return false;

        state.exploredSections.push(key);
        saveState(state);

        SoundFX.xp();
        addRewards(15, 5, '+15 XP · +5 🪙');
        unlockAchievement('first_step');
        if (state.exploredSections.length >= 15) {
            unlockAchievement('explorer');
        }
        return true;
    }

    function isHiddenExplored(key) {
        const items = getState().exploredHiddenItems || [];
        return items.includes(key);
    }

    function markHiddenExplored(key) {
        const state = getState();
        if (!state.exploredHiddenItems) state.exploredHiddenItems = [];
        if (state.exploredHiddenItems.includes(key)) return false;

        state.exploredHiddenItems.push(key);
        saveState(state);
        SoundFX.xp();
        addRewards(5, 2, '+5 XP · ¡Secreto descubierto!');
        return true;
    }

    function unlockAchievement(id) {
        const state = getState();
        if (state.achievements.includes(id)) return false;
        const ach = ACHIEVEMENTS.find(a => a.id === id);
        if (!ach) return false;

        state.achievements.push(id);
        state.xp += ach.xp;
        saveState(state);

        SoundFX.levelUp();
        showToast(`${ach.icon} Logro: ${ach.title}`, `${ach.desc} (+${ach.xp} XP)`, 'achievement');
        return true;
    }

    function recordBattleOutcome(moduleNum, percent, maxCombo, allPassed) {
        const state = getState();
        if (maxCombo > state.bestStreak) {
            state.bestStreak = maxCombo;
        }
        if (maxCombo >= 3) {
            unlockAchievement('combo_master');
        }

        const world = WORLDS[moduleNum];
        const passed = percent >= 80;
        let xpEarned = 0;
        let coinsEarned = 0;
        let stars = 0;

        if (passed) {
            stars = percent === 100 ? 3 : percent >= 90 ? 2 : 1;
            const prevStars = state.moduleStars[moduleNum] || 0;
            state.moduleStars[moduleNum] = Math.max(prevStars, stars);
            saveState(state);

            // Full reward first time clearing, replay bonus on replays
            const isFirstClear = prevStars === 0;
            xpEarned = isFirstClear ? world.xpReward : Math.round(world.xpReward * 0.25);
            coinsEarned = isFirstClear ? world.coinReward : Math.round(world.coinReward * 0.25);
            xpEarned += maxCombo * 15;

            addRewards(xpEarned, coinsEarned);
            SoundFX.victory();

            if (moduleNum === 1) unlockAchievement('first_boss');
            if (percent === 100) unlockAchievement('perfection');
            if (allPassed) unlockAchievement('hero_sst');
        } else {
            xpEarned = 20;
            coinsEarned = 5;
            addRewards(xpEarned, coinsEarned);
            SoundFX.defeat();
        }

        saveState(state);
        return { passed, stars, xpEarned, coinsEarned };
    }

    function updateProfile(name, avatarIcon) {
        const state = getState();
        if (name && name.trim()) {
            state.playerName = name.trim();
        }
        if (avatarIcon) {
            state.avatar = avatarIcon;
        }
        saveState(state);
        return state;
    }

    function toggleMute() {
        const state = getState();
        state.muted = !state.muted;
        saveState(state);
        if (!state.muted) SoundFX.click();
        return state.muted;
    }

    // ============ VISUAL FEEDBACK ============
    function showFloatingReward(text, variant = 'xp') {
        const el = document.createElement('div');
        el.className = `game-float-reward ${variant}`;
        el.textContent = text;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1400);
    }

    function showToast(title, subtitle, variant = 'achievement') {
        let container = document.getElementById('game-toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'game-toast-container';
            container.className = 'game-toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `game-toast ${variant}`;
        toast.innerHTML = `
            <div class="game-toast-title">${title}</div>
            <div class="game-toast-sub">${subtitle}</div>
        `;
        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 350);
        }, 3600);
    }

    return {
        AVATARS,
        WORLDS,
        ACHIEVEMENTS,
        getState,
        getLevelInfo,
        SoundFX,
        addRewards,
        markSectionExplored,
        isHiddenExplored,
        markHiddenExplored,
        unlockAchievement,
        recordBattleOutcome,
        updateProfile,
        toggleMute,
        showFloatingReward,
        showToast
    };
})();
