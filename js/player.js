/* ==========================================================================
   STORY LOVE — Player & Companion Movement, Collisions & Interaction Engine
   ========================================================================== */

(function (global) {
  'use strict';

  const MAP_W = 960;
  const MAP_H = 600;
  const PLAYER_RADIUS = 18;
  const SPEED = 235; // px per second

  const PlayerController = {
    x: 160,
    y: 420,
    facing: 'down',
    isMoving: false,

    companion: {
      active: false,
      x: 115,
      y: 420,
      facing: 'down',
      isMoving: false
    },

    keys: { up: false, down: false, left: false, right: false },
    activeHotspot: null,
    lastSpriteFacing: '',

    init() {
      this.bindKeyboard();
      this.bindTouchControls();
    },

    bindKeyboard() {
      window.addEventListener('keydown', (e) => {
        const key = e.key.toLowerCase();
        if (key === 'w' || e.key === 'ArrowUp') this.keys.up = true;
        if (key === 's' || e.key === 'ArrowDown') this.keys.down = true;
        if (key === 'a' || e.key === 'ArrowLeft') this.keys.left = true;
        if (key === 'd' || e.key === 'ArrowRight') this.keys.right = true;
      });

      window.addEventListener('keyup', (e) => {
        const key = e.key.toLowerCase();
        if (key === 'w' || e.key === 'ArrowUp') this.keys.up = false;
        if (key === 's' || e.key === 'ArrowDown') this.keys.down = false;
        if (key === 'a' || e.key === 'ArrowLeft') this.keys.left = false;
        if (key === 'd' || e.key === 'ArrowRight') this.keys.right = false;
      });

      window.addEventListener('blur', () => {
        this.resetKeys();
      });
    },

    bindTouchControls() {
      const dirButtons = document.querySelectorAll('.dpad-btn');
      dirButtons.forEach((btn) => {
        const dir = btn.getAttribute('data-dir');
        const setDir = (val) => {
          this.keys[dir] = val;
        };
        btn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          setDir(true);
        });
        btn.addEventListener('pointerup', () => setDir(false));
        btn.addEventListener('pointerleave', () => setDir(false));
        btn.addEventListener('pointercancel', () => setDir(false));
      });
    },

    resetKeys() {
      this.keys.up = false;
      this.keys.down = false;
      this.keys.left = false;
      this.keys.right = false;
      this.isMoving = false;
    },

    setPosition(x, y, withCompanion) {
      this.x = x;
      this.y = y;
      this.facing = 'down';
      this.isMoving = false;
      this.lastSpriteFacing = '';

      this.companion.active = Boolean(withCompanion);
      this.companion.x = Math.max(40, x - 48);
      this.companion.y = y + 6;
      this.companion.facing = 'down';
      this.companion.isMoving = false;
    },

    update(dt, map, canMove, state) {
      if (!map || !canMove) {
        this.isMoving = false;
        this.companion.isMoving = false;
        this.syncDOM(state);
        return;
      }

      let dx = 0;
      let dy = 0;
      if (this.keys.left) dx -= 1;
      if (this.keys.right) dx += 1;
      if (this.keys.up) dy -= 1;
      if (this.keys.down) dy += 1;

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;

        if (Math.abs(dx) > Math.abs(dy)) {
          this.facing = dx < 0 ? 'left' : 'right';
        } else {
          this.facing = dy < 0 ? 'up' : 'down';
        }

        const stepX = dx * SPEED * dt;
        const stepY = dy * SPEED * dt;

        // Axis-separated collision for smooth wall sliding
        const nextX = this.clamp(this.x + stepX, 34, MAP_W - 34);
        if (!this.hitsWall(nextX, this.y, map.walls)) {
          this.x = nextX;
        }
        const nextY = this.clamp(this.y + stepY, 55, MAP_H - 26);
        if (!this.hitsWall(this.x, nextY, map.walls)) {
          this.y = nextY;
        }
        this.isMoving = true;
      } else {
        this.isMoving = false;
      }

      // Companion smooth follow when walking together
      if (this.companion.active) {
        const targetX = this.x - (this.facing === 'right' ? 46 : this.facing === 'left' ? -46 : 36);
        const targetY = this.y + (this.facing === 'down' ? -24 : 18);
        const dist = Math.hypot(targetX - this.companion.x, targetY - this.companion.y);
        if (dist > 8) {
          const move = Math.min(dist, SPEED * 0.92 * dt);
          const vx = (targetX - this.companion.x) / dist;
          const vy = (targetY - this.companion.y) / dist;
          this.companion.x = this.clamp(this.companion.x + vx * move, 34, MAP_W - 34);
          this.companion.y = this.clamp(this.companion.y + vy * move, 55, MAP_H - 26);
          this.companion.facing = Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? 'left' : 'right') : (vy < 0 ? 'up' : 'down');
          this.companion.isMoving = true;
        } else {
          this.companion.isMoving = false;
        }
      }

      // Detect nearest hotspot
      this.activeHotspot = this.findNearestHotspot(map.hotspots || []);
      this.updateInteractPrompt();
      this.syncDOM(state);
    },

    hitsWall(x, y, walls) {
      if (!walls) return false;
      for (let i = 0; i < walls.length; i++) {
        const w = walls[i];
        if (
          x + PLAYER_RADIUS > w.x &&
          x - PLAYER_RADIUS < w.x + w.w &&
          y + 8 > w.y &&
          y - 14 < w.y + w.h
        ) {
          return true;
        }
      }
      return false;
    },

    findNearestHotspot(hotspots) {
      let best = null;
      let bestDist = Infinity;
      for (let i = 0; i < hotspots.length; i++) {
        const h = hotspots[i];
        if (h.hidden) continue;
        const d = Math.hypot(this.x - h.x, this.y - h.y);
        if (d <= (h.radius || 65) && d < bestDist) {
          best = h;
          bestDist = d;
        }
      }
      return best;
    },

    updateInteractPrompt() {
      const prompt = document.getElementById('interact-prompt');
      const label = document.getElementById('interact-label');
      if (!prompt || !label) return;
      if (this.activeHotspot) {
        label.textContent = this.activeHotspot.label || 'Tương tác';
        prompt.classList.remove('hidden');
      } else {
        prompt.classList.add('hidden');
      }
    },

    syncDOM(state) {
      const pEl = document.getElementById('entity-player');
      if (pEl) {
        pEl.style.left = `${this.x}px`;
        pEl.style.top = `${this.y}px`;
        pEl.style.zIndex = Math.round(this.y);
        pEl.classList.toggle('walking', this.isMoving);
        if (this.lastSpriteFacing !== this.facing) {
          this.lastSpriteFacing = this.facing;
          const sprite = pEl.querySelector('.entity-sprite');
          if (sprite && state) {
            sprite.innerHTML = global.StoryLoveArt.getSpriteSVG(state.player.gender, this.facing, 'uniform');
          }
        }
      }

      const cEl = document.getElementById('entity-companion');
      if (cEl && this.companion.active) {
        cEl.style.left = `${this.companion.x}px`;
        cEl.style.top = `${this.companion.y}px`;
        cEl.style.zIndex = Math.round(this.companion.y);
        cEl.classList.toggle('walking', this.companion.isMoving);
        const sprite = cEl.querySelector('.entity-sprite');
        if (sprite && state && sprite.dataset.facing !== this.companion.facing) {
          sprite.dataset.facing = this.companion.facing;
          const outfit = (state.flags && state.flags.loverOutfit) || 'uniform';
          sprite.innerHTML = global.StoryLoveArt.getSpriteSVG(state.lover.gender, this.companion.facing, outfit);
        }
      }
    },

    clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }
  };

  global.StoryLovePlayer = PlayerController;
})(window);
