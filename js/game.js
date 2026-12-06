/* ==========================================================================
   STORY LOVE — Main Game Loop, Map Renderer, Weather & Particle Effects
   ========================================================================== */

(function (global) {
  'use strict';

  const Game = {
    state: null,
    currentMap: null,
    rafId: null,
    lastTime: 0,
    particles: [],
    endingRafId: null,
    introRafId: null,

    init() {
      global.StoryLoveDialogue.init();
      global.StoryLovePlayer.init();
      global.StoryLoveStory.bindGame(this);
      this.startIntroParticles();
      this.bindGlobalKeys();
      window.addEventListener('resize', () => this.fitViewport());
    },

    bindGlobalKeys() {
      window.addEventListener('keydown', (e) => {
        if (global.StoryLoveUI.activeScreen !== 'game') return;

        if (e.key === 'Escape') {
          if (global.StoryLoveMissions.isActive) return;
          if (global.StoryLoveUI.isModalOpen()) {
            global.StoryLoveUI.closeModal();
          } else {
            global.StoryLoveUI.openPauseMenu(this);
          }
          return;
        }

        if (global.StoryLoveUI.isModalOpen() || global.StoryLoveMissions.isActive) return;

        // Dialogue advance via Space or Enter
        if (global.StoryLoveDialogue.isActive) {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            global.StoryLoveDialogue.advance();
          }
          return;
        }

        // Interaction via E or Enter
        if (e.key.toLowerCase() === 'e' || e.key === 'Enter') {
          e.preventDefault();
          this.tryInteract();
        }
      });

      const mobileInteract = document.getElementById('btn-mobile-interact');
      if (mobileInteract) {
        mobileInteract.addEventListener('click', () => {
          if (global.StoryLoveDialogue.isActive) {
            global.StoryLoveDialogue.advance();
          } else {
            this.tryInteract();
          }
        });
      }

      const interactPrompt = document.getElementById('interact-prompt');
      if (interactPrompt) {
        interactPrompt.addEventListener('click', () => this.tryInteract());
      }
    },

    async startGameWithState(state) {
      this.state = state;
      global.StoryLoveUI.showScreen('game');
      this.fitViewport();
      this.startLoop();
      await global.StoryLoveStory.enterState(this.state);
    },

    returnToIntro() {
      this.stopLoop();
      this.stopEndingCanvas();
      global.StoryLoveAudio.setMood('title');
      global.StoryLoveUI.showScreen('intro');
      this.refreshIntroButtons();
    },

    startNewFromSetup() {
      this.stopLoop();
      this.stopEndingCanvas();
      global.StoryLoveAudio.setMood('title');
      global.StoryLoveUI.showScreen('setup');
    },

    refreshIntroButtons() {
      const hasSave = global.StoryLoveSave.hasSave();
      const contBtn = document.getElementById('btn-continue-game');
      const loadBtn = document.getElementById('btn-load-from-intro');
      if (contBtn) contBtn.classList.toggle('hidden', !hasSave);
      if (loadBtn) loadBtn.classList.toggle('hidden', !hasSave);
    },

    loadMap(mapId, pos) {
      const map = global.StoryLoveData.MAPS[mapId];
      if (!map) return;
      this.currentMap = map;
      this.state.mapId = mapId;

      const stage = document.getElementById('game-stage');
      stage.className = `game-stage ${map.theme || 'theme-ch1-morning'}`;

      const backdrop = document.getElementById('map-backdrop');
      const props = document.getElementById('map-props');
      const entities = document.getElementById('map-entities');

      backdrop.innerHTML = global.StoryLoveArt.getMapBackdropSVG(map.decor);
      props.innerHTML = '';
      entities.innerHTML = '';

      // Render hotspot markers
      (map.hotspots || []).forEach((h) => {
        if (h.hidden) return;
        const marker = document.createElement('div');
        marker.className = 'hotspot-marker';
        marker.style.left = `${h.x}px`;
        marker.style.top = `${h.y}px`;
        marker.innerHTML = `<div class="hotspot-pulse" title="${global.StoryLoveUI.escapeHtml(h.label)}">${h.icon || '✦'}</div>`;
        props.appendChild(marker);
      });

      // Render static NPCs (e.g., lover waiting on map)
      const outfit = (this.state.flags && this.state.flags.loverOutfit) || 'uniform';
      (map.npcs || []).forEach((npc) => {
        const npcEl = document.createElement('div');
        npcEl.className = 'entity';
        npcEl.style.left = `${npc.x}px`;
        npcEl.style.top = `${npc.y}px`;
        npcEl.style.zIndex = Math.round(npc.y);
        const name = npc.role === 'lover' ? this.state.lover.name : (npc.name || '');
        const gender = npc.role === 'lover' ? this.state.lover.gender : 'female';
        npcEl.innerHTML = `
          <div class="entity-shadow"></div>
          ${name ? `<div class="entity-name-tag">${global.StoryLoveUI.escapeHtml(name)}</div>` : ''}
          <div class="entity-sprite">${global.StoryLoveArt.getSpriteSVG(gender, npc.facing || 'down', outfit)}</div>
        `;
        entities.appendChild(npcEl);
      });

      // Render companion entity if walking together
      if (map.companionFollow) {
        const compEl = document.createElement('div');
        compEl.id = 'entity-companion';
        compEl.className = 'entity';
        compEl.innerHTML = `
          <div class="entity-shadow"></div>
          <div class="entity-name-tag">${global.StoryLoveUI.escapeHtml(this.state.lover.name)}</div>
          <div class="entity-sprite" data-facing="down">${global.StoryLoveArt.getSpriteSVG(this.state.lover.gender, 'down', outfit)}</div>
        `;
        entities.appendChild(compEl);
      }

      // Render Player entity
      const pEl = document.createElement('div');
      pEl.id = 'entity-player';
      pEl.className = 'entity';
      pEl.innerHTML = `
        <div class="entity-shadow"></div>
        <div class="entity-name-tag">${global.StoryLoveUI.escapeHtml(this.state.player.name)}</div>
        <div class="entity-sprite">${global.StoryLoveArt.getSpriteSVG(this.state.player.gender, 'down', 'uniform')}</div>
      `;
      entities.appendChild(pEl);

      const spawn = pos || map.spawn || { x: 480, y: 360 };
      global.StoryLovePlayer.setPosition(spawn.x, spawn.y, Boolean(map.companionFollow));
      global.StoryLovePlayer.syncDOM(this.state);
      global.StoryLoveUI.updateHUD(this.state);
      this.initWeather(map.weather);
      this.fitViewport();
    },

    fitViewport() {
      const vp = document.getElementById('map-viewport');
      const world = document.getElementById('map-world');
      if (!vp || !world) return;
      const vw = vp.clientWidth;
      const vh = vp.clientHeight;
      if (!vw || !vh) return;
      const scale = Math.min(vw / 960, vh / 600);
      const offsetX = (vw - 960 * scale) / 2;
      const offsetY = (vh - 600 * scale) / 2;
      world.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
    },

    async tryInteract() {
      const hotspot = global.StoryLovePlayer.activeHotspot;
      if (!hotspot || !this.state) return;

      if (hotspot.requiresFlag && !this.state.flags[hotspot.requiresFlag]) {
        global.StoryLoveUI.toast(hotspot.lockedHint || 'Hãy hoàn thành sự kiện trước đó đã nhé.');
        return;
      }

      global.StoryLoveAudio.playSfx('click');
      if (hotspot.action === 'custom' && typeof hotspot.onInteract === 'function') {
        hotspot.onInteract();
      } else if (hotspot.action === 'event' && hotspot.eventId) {
        await global.StoryLoveStory.triggerEvent(hotspot.eventId, this.state);
      }
    },

    startLoop() {
      this.stopLoop();
      this.lastTime = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, (now - this.lastTime) / 1000);
        this.lastTime = now;

        const canMove =
          global.StoryLoveUI.activeScreen === 'game' &&
          !global.StoryLoveUI.isModalOpen() &&
          !global.StoryLoveMissions.isActive &&
          (!global.StoryLoveDialogue.isActive || global.StoryLoveDialogue.isWalkingMode);

        global.StoryLovePlayer.update(dt, this.currentMap, canMove, this.state);
        if (this.state) {
          this.state.playerPos = { x: global.StoryLovePlayer.x, y: global.StoryLovePlayer.y };
        }
        this.drawWeather(dt);
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    },

    stopLoop() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    },

    initWeather(type) {
      this.weatherType = type || 'petals';
      this.particles = [];
      const count = type === 'rain' ? 90 : type === 'fireworks' ? 35 : 28;
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * 1200,
          y: Math.random() * 700,
          vx: type === 'rain' ? -45 : (Math.random() - 0.3) * 28,
          vy: type === 'rain' ? 420 + Math.random() * 160 : 25 + Math.random() * 35,
          size: type === 'rain' ? 12 : 4 + Math.random() * 5,
          alpha: 0.35 + Math.random() * 0.55,
          hue: Math.random() * 360
        });
      }
    },

    drawWeather(dt) {
      const canvas = document.getElementById('weather-canvas');
      if (!canvas) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, w, h);

      const type = this.weatherType;
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y > h + 20) { p.y = -15; p.x = Math.random() * w; }
        if (p.x > w + 20) p.x = -10;
        if (p.x < -20) p.x = w + 10;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        if (type === 'rain') {
          ctx.strokeStyle = 'rgba(175, 205, 245, 0.7)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 3, p.y + p.size);
          ctx.stroke();
        } else if (type === 'leaves') {
          ctx.fillStyle = '#99cc8a';
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.size, p.size * 0.55, p.y * 0.02, 0, Math.PI * 2);
          ctx.fill();
        } else if (type === 'fireworks') {
          ctx.fillStyle = `hsl(${p.hue}, 90%, 78%)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y * 0.55, 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (type === 'sunbeams') {
          ctx.fillStyle = '#fff5cc';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // petals
          ctx.fillStyle = '#f9c2d1';
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.size, p.size * 0.6, p.x * 0.02, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    },

    startIntroParticles() {
      const canvas = document.getElementById('intro-particles');
      if (!canvas) return;
      const dots = Array.from({ length: 40 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.5 + Math.random() * 2.5,
        vy: -12 - Math.random() * 18,
        a: 0.25 + Math.random() * 0.6
      }));
      const render = () => {
        if (global.StoryLoveUI.activeScreen === 'intro') {
          if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
          }
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          dots.forEach((d) => {
            d.y += d.vy * 0.016;
            if (d.y < -10) { d.y = canvas.height + 10; d.x = Math.random() * canvas.width; }
            ctx.fillStyle = `rgba(247, 184, 200, ${d.a})`;
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fill();
          });
        }
        this.introRafId = requestAnimationFrame(render);
      };
      this.introRafId = requestAnimationFrame(render);
    },

    startEndingCanvas(endingType) {
      this.stopEndingCanvas();
      const canvas = document.getElementById('ending-canvas');
      if (!canvas) return;
      const sparks = Array.from({ length: endingType === 'happy' ? 55 : 28 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vy: endingType === 'happy' ? -24 - Math.random() * 25 : 15 + Math.random() * 15,
        r: 1.8 + Math.random() * 2.4,
        hue: Math.random() * 360
      }));
      const loop = () => {
        if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
        }
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        sparks.forEach((s) => {
          s.y += s.vy * 0.016;
          if (s.y < -10) s.y = canvas.height + 10;
          if (s.y > canvas.height + 10) s.y = -10;
          ctx.fillStyle = endingType === 'happy' ? `hsla(${s.hue}, 90%, 76%, 0.75)` : 'rgba(247, 184, 200, 0.45)';
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        });
        this.endingRafId = requestAnimationFrame(loop);
      };
      this.endingRafId = requestAnimationFrame(loop);
    },

    stopEndingCanvas() {
      if (this.endingRafId) {
        cancelAnimationFrame(this.endingRafId);
        this.endingRafId = null;
      }
    }
  };

  global.StoryLoveGame = Game;
})(window);
