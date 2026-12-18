(() => {
    const storageKeys = {
        soundEnabled: "nkinzo.soundEnabled",
        volume: "nkinzo.soundVolume"
    };
    const defaultVolume = 0.3;

    let storageAvailable = true;
    let soundEnabled = readBoolean(storageKeys.soundEnabled, false);
    let volume = readVolume();
    let audioContext = null;
    let masterGain = null;
    let lastEffectTime = 0;
    let audioWarningShown = false;

    const navigation = document.querySelector(".navbar");
    if (!navigation) {
        return;
    }

    const controls = document.createElement("div");
    controls.className = "portfolio-sound";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "Website sound controls");
    controls.innerHTML = `
        <button class="sound-toggle" type="button" aria-pressed="false">
            <svg class="sound-icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M3 8v4h3l4 3V5L6 8H3z"></path>
                <path class="sound-wave" d="M13 7a4 4 0 0 1 0 6M15 5a7 7 0 0 1 0 10"></path>
                <path class="sound-muted" d="m13 8 4 4m0-4-4 4"></path>
            </svg>
            <span data-sound-label>SOUND OFF</span>
        </button>
        <label class="sound-volume">
            <span>VOL</span>
            <input type="range" min="0" max="1" step="0.05" value="0.3" aria-label="Sound volume">
        </label>
        <span class="sound-status" role="status" aria-live="polite"></span>
    `;
    navigation.append(controls);

    const soundButton = controls.querySelector(".sound-toggle");
    const volumeInput = controls.querySelector(".sound-volume input");
    const soundLabel = controls.querySelector("[data-sound-label]");
    const status = controls.querySelector(".sound-status");
    const mainPages = new Set(["index.html", "home.html", "portfolio.html", "contact.html"]);

    function readSetting(key) {
        if (!storageAvailable) {
            return null;
        }

        try {
            return window.localStorage.getItem(key);
        } catch (error) {
            storageAvailable = false;
            console.warn("Sound preferences cannot be read from local storage.", error);
            return null;
        }
    }

    function writeSetting(key, value) {
        if (!storageAvailable) {
            return;
        }

        try {
            window.localStorage.setItem(key, value);
        } catch (error) {
            storageAvailable = false;
            console.warn("Sound preferences cannot be saved to local storage.", error);
        }
    }

    function readBoolean(key, fallback) {
        const value = readSetting(key);
        return value === null ? fallback : value === "true";
    }

    function readVolume() {
        const storedValue = readSetting(storageKeys.volume);
        if (storedValue === null) {
            return defaultVolume;
        }

        const parsedValue = Number(storedValue);
        return Number.isFinite(parsedValue)
            ? Math.min(1, Math.max(0, parsedValue))
            : defaultVolume;
    }

    function setStatus(message) {
        status.textContent = message;
    }

    function updateControls() {
        soundButton.setAttribute("aria-pressed", String(soundEnabled));
        soundButton.setAttribute(
            "aria-label",
            soundEnabled ? "Mute all website sounds" : "Enable website sounds"
        );
        soundLabel.textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";
        controls.querySelector(".sound-muted").style.opacity = soundEnabled ? "0" : "1";
        volumeInput.value = String(volume);
    }

    function updateMasterVolume(immediate) {
        if (audioContext && masterGain) {
            const gain = soundEnabled ? 1 : 0;
            if (immediate) {
                masterGain.gain.setValueAtTime(gain, audioContext.currentTime);
            } else {
                masterGain.gain.setTargetAtTime(gain, audioContext.currentTime, 0.025);
            }
        }
    }

    function getAudioContext() {
        if (!audioContext) {
            const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextConstructor) {
                if (!audioWarningShown) {
                    audioWarningShown = true;
                    setStatus("UI sound effects are not supported by this browser.");
                }
                return null;
            }

            try {
                audioContext = new AudioContextConstructor();
                masterGain = audioContext.createGain();
                masterGain.connect(audioContext.destination);
                updateMasterVolume(true);
            } catch (error) {
                audioContext = null;
                masterGain = null;
                if (!audioWarningShown) {
                    audioWarningShown = true;
                    setStatus("UI sound effects could not be initialized.");
                    console.warn("UI sound effects could not be initialized.", error);
                }
                return null;
            }
        }

        return audioContext;
    }

    function scheduleEffect(context, type) {
        const now = performance.now();
        if (now - lastEffectTime < 85) {
            return;
        }
        lastEffectTime = now;

        const sounds = {
            click: { start: 620, end: 440, duration: 0.055, peak: 0.05, wave: "triangle" },
            card: { start: 330, end: 470, duration: 0.09, peak: 0.055, wave: "sine" },
            transition: { start: 190, end: 95, duration: 0.16, peak: 0.06, wave: "sine" }
        };
        const sound = sounds[type];
        if (!sound || !masterGain) {
            return;
        }

        const startTime = context.currentTime;
        const oscillator = context.createOscillator();
        const envelope = context.createGain();

        oscillator.type = sound.wave;
        oscillator.frequency.setValueAtTime(sound.start, startTime);
        oscillator.frequency.exponentialRampToValueAtTime(sound.end, startTime + sound.duration);

        envelope.gain.setValueAtTime(0.0001, startTime);
        envelope.gain.exponentialRampToValueAtTime(sound.peak * volume, startTime + 0.008);
        envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + sound.duration);

        oscillator.connect(envelope);
        envelope.connect(masterGain);
        oscillator.start(startTime);
        oscillator.stop(startTime + sound.duration);
    }

    function playEffect(type) {
        if (!soundEnabled || volume === 0) {
            return;
        }

        const context = getAudioContext();
        if (!context) {
            return;
        }

        if (context.state === "suspended") {
            context.resume()
                .then(() => scheduleEffect(context, type))
                .catch((error) => {
                    if (!audioWarningShown) {
                        audioWarningShown = true;
                        setStatus("The browser blocked UI sound playback.");
                        console.warn("The browser blocked UI sound playback.", error);
                    }
                });
            return;
        }

        scheduleEffect(context, type);
    }

    function isMainPageNavigation(link) {
        if (!link || (link.target && link.target !== "_self")) {
            return false;
        }

        const destination = new URL(link.href, window.location.href);
        const pageName = destination.pathname.split("/").pop().toLowerCase();
        return destination.protocol === window.location.protocol &&
            destination.host === window.location.host &&
            mainPages.has(pageName) &&
            destination.href !== window.location.href &&
            !destination.hash;
    }

    soundButton.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        writeSetting(storageKeys.soundEnabled, String(soundEnabled));
        updateMasterVolume(true);

        if (!soundEnabled) {
            setStatus("All website sounds are muted.");
        } else {
            setStatus("Website sound effects are on.");
            playEffect("click");
        }

        updateControls();
    });

    volumeInput.addEventListener("input", () => {
        volume = Math.min(1, Math.max(0, Number(volumeInput.value)));
        writeSetting(storageKeys.volume, String(volume));
        updateMasterVolume(false);
    });

    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }

        if (event.target.closest(".portfolio-sound, #map")) {
            return;
        }

        const link = event.target.closest("a");
        if (link) {
            if (isMainPageNavigation(link)) {
                return;
            }
            playEffect(link.closest(".activity-card") ? "card" : "click");
            return;
        }

        if (event.target.closest("button")) {
            playEffect("click");
        }
    });

    window.addEventListener("storage", (event) => {
        if (event.key && !Object.values(storageKeys).includes(event.key)) {
            return;
        }

        soundEnabled = readBoolean(storageKeys.soundEnabled, false);
        volume = readVolume();

        updateMasterVolume(true);
        updateControls();
    });

    window.portfolioAudio = {
        playTransition() {
            playEffect("transition");
        }
    };

    updateControls();
})();
