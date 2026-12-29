(() => {
  const HEALTH_URL = 'https://astrion-server.amazzichi.workers.dev/health';
  const LATEST_RELEASE_API = 'https://api.github.com/repos/Lontrae/astrion/releases/latest';
  const SETUP_DOWNLOAD = 'https://github.com/Lontrae/astrion/releases/latest/download/Astrion-Setup.exe';
  const PORTABLE_DOWNLOAD = 'https://github.com/Lontrae/astrion/releases/latest/download/Astrion.exe';

  const CLASSES_DATA = {
    collector: {
      tag: 'Économie & Industrie',
      name: 'Collecteur',
      sub: 'Maître de l’industrie & du commerce',
      desc: 'Optimisé pour une économie colossale. Tes mines tournent en surrégime et tes transporteurs traversent la galaxie à pleine capacité.',
      accent: '#f59e0b',
      aura: 'rgba(245, 158, 11, 0.22)',
      ship: 'Foreuse (+0,03 % prod./unité)',
      bonuses: [
        '+25 % de production minière (Métal, Cristal, Deutérium)',
        '+10 % de production d’énergie planétaire',
        '+25 % de capacité de fret sur les Transporteurs',
        '+100 % de vitesse sur les Transporteurs',
        'Vaisseau exclusif : Foreuse (booste les mines)',
      ],
      stats: { Économie: 98, Puissance: 64, Vitesse: 82, Exploration: 60 },
    },
    general: {
      tag: 'Combat & Domination',
      name: 'Général',
      sub: 'Seigneur de guerre & conquérant',
      desc: 'Conçu pour les raids et les Attaques Groupées sur les Boss Pirates. Tes flottes frappent plus fort, plus vite et recyclent après la bataille.',
      accent: '#f43f5e',
      aura: 'rgba(244, 63, 94, 0.22)',
      ship: 'Faucheur (auto-recycleur 25 %)',
      bonuses: [
        '+2 niveaux effectifs aux Technologies de Combat (Armes, Bouclier, Coque)',
        '+100 % de vitesse pour les Vaisseaux de Combat & Recycleurs',
        '+2 emplacements de Flotte simultanés',
        'Recyclage automatique de 25 % des débris via les Faucheurs',
        'Vaisseau exclusif : Faucheur (cuirassé lourd auto-recycleur)',
      ],
      stats: { Économie: 66, Puissance: 98, Vitesse: 96, Exploration: 58 },
    },
    discoverer: {
      tag: 'Science & Expéditions',
      name: 'Explorateur',
      sub: 'Pionnier de l’espace profond & savant',
      desc: 'L’élite scientifique. Tes recherches s’achèvent plus vite, tes colonies sont plus vastes et tes expéditions rapportent des fortunes.',
      accent: '#22d3ee',
      aura: 'rgba(34, 211, 238, 0.22)',
      ship: 'Éclaireur (double les trouvailles)',
      bonuses: [
        '-25 % de temps de Recherche dans tout l’empire',
        '+150 % de gains lors des Expéditions spatiales (Position 16)',
        '+10 % de cases sur les planètes colonisées',
        '+2 emplacements d’Expédition simultanés',
        'Vaisseau exclusif : Éclaireur (multiplie les trouvailles d’expédition)',
      ],
      stats: { Économie: 78, Puissance: 72, Vitesse: 84, Exploration: 99 },
    },
  };

  const ARSENAL_DATA = {
    combat: [
      { name: 'Chasseur Léger', badge: 'Rapide', desc: 'Intercepteur agile idéal en escadrille pour saturer les tirs ennemis.', stats: ['Coque 4k', 'Bouclier 10', 'Att. 50'] },
      { name: 'Chasseur Lourd', badge: 'Assaut', desc: 'Blindage renforcé et tir doublé contre les chasseurs légers.', stats: ['Coque 10k', 'Bouclier 25', 'Att. 150'] },
      { name: 'Croiseur', badge: 'Anti-chasseur', desc: 'Pilier tactique dévastateur grâce à son Tir Rapide contre les nuées légères.', stats: ['Coque 27k', 'Bouclier 50', 'Att. 400'] },
      { name: 'Vaisseau de Bataille', badge: 'Ligne', desc: 'Colonne vertébrale des flottes offensives de milieu de partie.', stats: ['Coque 60k', 'Bouclier 200', 'Att. 1 000'] },
      { name: 'Traqueur', badge: 'Chasseur lourd', desc: 'Spécialisé dans l’interception des Vaisseaux de Bataille et Croiseurs.', stats: ['Coque 70k', 'Bouclier 400', 'Att. 700'] },
      { name: 'Bombardier', badge: 'Siège', desc: 'Brise méthodiquement les bunkers et lignes de défenses planétaires.', stats: ['Coque 75k', 'Bouclier 500', 'Att. 1 000'] },
      { name: 'Destructeur', badge: 'Cuirassé', desc: 'Navire lourd anti-traqueurs conçu pour percer les forteresses Boss T3.', stats: ['Coque 110k', 'Bouclier 500', 'Att. 2 000'] },
      { name: 'Étoile de la Mort', badge: 'Ultime', desc: 'Citadelle mobile planétaire armée d’un rayon gravitonique cataclysmique.', stats: ['Coque 9M', 'Bouclier 50k', 'Att. 200k'] },
      { name: 'Faucheur', badge: 'Excl. Général', desc: 'Cuirassé amiral qui recycle automatiquement 25 % des débris après bataille.', stats: ['Coque 140k', 'Bouclier 700', 'Att. 2 800'] },
    ],
    civil: [
      { name: 'Petit Transporteur', badge: 'Cargo', desc: 'Convoi rapide pour raids éclairs et livraisons entre potes.', stats: ['Fret 5 000', 'Vitesse 10 000'] },
      { name: 'Grand Transporteur', badge: 'Cargo lourd', desc: 'Capacité massive pour rapatrier les ressources de toutes tes colonies.', stats: ['Fret 25 000', 'Vitesse 7 500'] },
      { name: 'Vaisseau de Colonisation', badge: 'Expansion', desc: 'Fonde une nouvelle colonie sur un emplacement vide de la galaxie.', stats: ['Fret 7 500', 'Vitesse 2 500'] },
      { name: 'Recycleur', badge: 'Débris', desc: 'Récolte le métal et le cristal flottant dans les champs de débris orbitaux.', stats: ['Fret 20 000', 'Vitesse 2 000'] },
      { name: 'Sonde d’Espionnage', badge: 'Renseignement', desc: 'Ultra-rapide : révèle stocks, flottes, défenses et techs en 1 clic.', stats: ['Vitesse 100M', 'Scan 1–5'] },
      { name: 'Satellite Solaire', badge: 'Énergie', desc: 'Fournit de l’énergie en orbite selon la température planétaire.', stats: ['Orbite', 'Énergie auto'] },
      { name: 'Foreuse', badge: 'Excl. Collecteur', desc: 'Booste la production minière de +0,03 % par unité active.', stats: ['Orbite', '+Mines'] },
      { name: 'Éclaireur', badge: 'Excl. Explorateur', desc: 'Double les découvertes et gains en Expédition (position 16).', stats: ['Fret 10 000', 'Vitesse 12 000'] },
    ],
    defense: [
      { name: 'Lanceur de Missiles', badge: 'Défense', desc: 'Peu coûteux et efficace en masse pour absorber les salves.', stats: ['Coque 2k', 'Att. 80'] },
      { name: 'Artillerie Laser Légère', badge: 'Défense', desc: 'Batterie énergétique précise, idéale en première ligne.', stats: ['Coque 2k', 'Att. 100'] },
      { name: 'Artillerie Laser Lourde', badge: 'Défense', desc: 'Canon photonique puissant contre les chasseurs lourds.', stats: ['Coque 8k', 'Att. 250'] },
      { name: 'Canon de Gauss', badge: 'Lourd', desc: 'Accélérateur magnétique tirant des projectiles relativistes.', stats: ['Coque 35k', 'Att. 1 100'] },
      { name: 'Artillerie à Ions', badge: 'Bouclier', desc: 'Bouclier renforcé pour encaisser les tirs ennemis.', stats: ['Coque 8k', 'Bouclier 500'] },
      { name: 'Lanceur de Plasma', badge: 'Ultime', desc: 'Tourelle dévastatrice contre les vaisseaux capitaux.', stats: ['Coque 100k', 'Att. 3 000'] },
      { name: 'Petit & Grand Boucliers', badge: 'Dôme 3D', desc: 'Enveloppent la planète d’un dôme hexagonal visible en 3D.', stats: ['Bouclier 2k / 10k', 'Max 1'] },
      { name: 'Phalange de Capteurs', badge: 'Lunaire', desc: 'Scanne tous les mouvements de flotte des planètes voisines.', stats: ['Lune', '5 000 Deut.'] },
      { name: 'Porte de Saut Spatial', badge: 'Lunaire', desc: 'Téléporte instantanément ta flotte entre deux lunes alliées.', stats: ['Lune', 'Instantané'] },
    ],
  };

  // Render Class Showcase
  const classShowcase = document.getElementById('class-showcase');
  function renderClass(id) {
    const c = CLASSES_DATA[id];
    if (!c || !classShowcase) return;
    classShowcase.style.setProperty('--class-accent', c.accent);
    classShowcase.style.setProperty('--class-aura', c.aura);
    classShowcase.innerHTML = `
      <div>
        <span class="class-tag" style="color:${c.accent}">${c.tag}</span>
        <h3 class="class-name">${c.name}</h3>
        <p class="class-sub">${c.sub}</p>
        <p class="class-desc">${c.desc}</p>
        <ul class="class-bonuses">
          ${c.bonuses.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>
      <div class="class-side">
        <div class="exclusive-ship">
          <small>Vaisseau exclusif</small>
          <strong>${c.ship}</strong>
        </div>
        ${Object.entries(c.stats)
          .map(
            ([label, val]) => `
            <div class="stat-row">
              <div class="stat-row-head"><span>${label}</span><span>${val}/100</span></div>
              <div class="stat-bar"><div class="stat-fill" style="width:${val}%"></div></div>
            </div>`,
          )
          .join('')}
      </div>`;
  }

  document.querySelectorAll('.class-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.class-tab').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderClass(btn.dataset.class);
    });
  });
  renderClass('collector');

  // Render Arsenal Grid
  const arsenalGrid = document.getElementById('arsenal-grid');
  function renderArsenal(cat) {
    const list = ARSENAL_DATA[cat] || [];
    if (!arsenalGrid) return;
    arsenalGrid.innerHTML = list
      .map(
        (u) => `
        <article class="card unit-card">
          <div class="unit-head">
            <h3>${u.name}</h3>
            <span class="unit-badge">${u.badge}</span>
          </div>
          <p class="unit-desc">${u.desc}</p>
          <div class="unit-stats">
            ${u.stats.map((s) => `<span>${s}</span>`).join('')}
          </div>
        </article>`,
      )
      .join('');
  }

  document.querySelectorAll('.arsenal-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.arsenal-tab').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderArsenal(btn.dataset.cat);
    });
  });
  renderArsenal('combat');

  // Mobile Menu
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reveal on Scroll
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // Fetch helper
  async function fetchJsonTimeout(url, ms) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  // Live Cloudflare Server Status
  async function loadServerStatus() {
    const navPill = document.getElementById('nav-server-status');
    const heroPill = document.getElementById('hero-server-status');
    const heroStats = document.getElementById('hero-planet-stats');
    try {
      const data = await fetchJsonTimeout(HEALTH_URL, 6000);
      if (data && data.running) {
        const online = Number.isFinite(data.onlineCount) ? data.onlineCount : 0;
        const players = Number.isFinite(data.playersCount) ? data.playersCount : 0;
        const navText = online > 0 ? `En ligne · ${online}` : 'En ligne';
        const heroText = `${data.universeName || 'Horizon'} EN LIGNE · ${players} inscrit(s) · ${online} connecté(s)`;
        if (navPill) {
          navPill.classList.add('is-online');
          navPill.querySelector('.status-label').textContent = navText;
        }
        if (heroPill) {
          heroPill.classList.add('is-online');
          heroPill.querySelector('.status-label').textContent = heroText;
        }
        if (heroStats) {
          heroStats.textContent = `${String(data.universeName || 'HORIZON').toUpperCase()} · ÉCO x${data.ecoSpeed} · ${online} EN LIGNE`;
        }
      }
    } catch {
      if (navPill) navPill.querySelector('.status-label').textContent = '24h/24';
      if (heroPill) heroPill.querySelector('.status-label').textContent = 'Serveur Cloudflare · 24h/24';
    }
  }

  // Live GitHub Latest Release Detection
  async function loadLatestRelease() {
    const verEl = document.getElementById('release-version');
    const sizeEl = document.getElementById('release-size');
    const footerVerEl = document.getElementById('footer-version');
    const notesLink = document.getElementById('release-notes-link');
    try {
      const data = await fetchJsonTimeout(LATEST_RELEASE_API, 6000);
      const tag = typeof data?.tag_name === 'string' ? data.tag_name.trim() : '';
      const assets = Array.isArray(data?.assets) ? data.assets : [];
      const setupExe = assets.find((a) => String(a.name || '').toLowerCase() === 'astrion-setup.exe');
      if (tag) {
        if (verEl) verEl.textContent = tag;
        if (footerVerEl) footerVerEl.textContent = tag;
      }
      if (setupExe && Number(setupExe.size) > 0 && sizeEl) {
        const mb = (Number(setupExe.size) / (1024 * 1024)).toFixed(1).replace('.', ',');
        sizeEl.textContent = `${mb} Mo`;
      }
      if (typeof data?.html_url === 'string' && notesLink) {
        notesLink.href = data.html_url;
      }
      document.querySelectorAll('a.download-setup-link').forEach((a) => {
        a.href = SETUP_DOWNLOAD;
      });
      document.querySelectorAll('a.download-portable-link').forEach((a) => {
        a.href = PORTABLE_DOWNLOAD;
      });
    } catch {
      // Keep permanent download links
    }
  }

  loadServerStatus();
  loadLatestRelease();

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Starfield Backdrop Canvas
  const sfCanvas = document.getElementById('starfield-canvas');
  if (sfCanvas && !reducedMotion) {
    const ctx = sfCanvas.getContext('2d');
    let w = 0;
    let h = 0;
    const stars = Array.from({ length: 130 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.4,
      speed: 0.00004 + Math.random() * 0.00012,
      phase: Math.random() * Math.PI * 2,
      cyan: Math.random() < 0.28,
    }));
    let shoot = null;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      sfCanvas.width = Math.round(w * dpr);
      sfCanvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    let raf = null;
    const draw = (t) => {
      raf = null;
      if (document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const px = ((s.x + t * s.speed) % 1) * w;
        const py = s.y * h;
        const a = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * 0.0016 + s.phase));
        ctx.fillStyle = s.cyan ? `rgba(125, 211, 252, ${a})` : `rgba(226, 232, 240, ${a})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!shoot && Math.random() < 0.003) {
        shoot = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.35, vx: 9, vy: 3.5, life: 1 };
      }
      if (shoot) {
        shoot.x += shoot.vx;
        shoot.y += shoot.vy;
        shoot.life -= 0.024;
        if (shoot.life <= 0) shoot = null;
        else {
          const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 8, shoot.y - shoot.vy * 8);
          g.addColorStop(0, `rgba(224, 242, 254, ${shoot.life * 0.8})`);
          g.addColorStop(1, 'rgba(34, 211, 238, 0)');
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shoot.x, shoot.y);
          ctx.lineTo(shoot.x - shoot.vx * 8, shoot.y - shoot.vy * 8);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      } else if (!document.hidden && raf === null) {
        raf = requestAnimationFrame(draw);
      }
    });
    raf = requestAnimationFrame(draw);
  }

  // Hero Living Planet Orbital Canvas (100% Procedural)
  const pCanvas = document.getElementById('hero-planet-canvas');
  if (pCanvas) {
    const ctx = pCanvas.getContext('2d');
    const W = pCanvas.width;
    const H = pCanvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const R = 128;

    let t = 0;
    const renderPlanet = () => {
      t += 0.008;
      ctx.clearRect(0, 0, W, H);

      // Outer atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 1.65);
      halo.addColorStop(0, 'rgba(34, 211, 238, 0.34)');
      halo.addColorStop(0.5, 'rgba(14, 116, 144, 0.12)');
      halo.addColorStop(1, 'rgba(3, 7, 18, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.65, 0, Math.PI * 2);
      ctx.fill();

      // Back half of ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.28);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.25)';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.ellipse(0, 0, 215, 58, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Planet sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      const body = ctx.createRadialGradient(cx - 48, cy - 42, 16, cx, cy, R * 1.15);
      body.addColorStop(0, '#38bdf8');
      body.addColorStop(0.32, '#0369a1');
      body.addColorStop(0.7, '#0c2748');
      body.addColorStop(1, '#020617');
      ctx.fillStyle = body;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Subtle drifting atmospheric bands
      for (let i = 0; i < 6; i++) {
        const bx = cx - R + ((i * 74 + t * 24) % (R * 2.5)) - 40;
        const by = cy - 75 + i * 28;
        ctx.fillStyle = 'rgba(186, 230, 253, 0.14)';
        ctx.beginPath();
        ctx.ellipse(bx, by, 68, 12, -0.15, 0, Math.PI * 2);
        ctx.fill();
      }

      // Golden night-side city light clusters
      ctx.fillStyle = 'rgba(253, 224, 71, 0.65)';
      for (let i = 0; i < 24; i++) {
        const lx = cx + 22 + Math.sin(i * 3.1 + t * 0.25) * 62;
        const ly = cy - 42 + ((i * 19) % 92);
        ctx.fillRect(lx, ly, 2.2, 2.2);
      }
      ctx.restore();

      // Rim highlight + faint planetary shield arc
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, R + 1, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.arc(cx, cy, R + 16, -t * 0.4, -t * 0.4 + Math.PI * 1.45);
      ctx.stroke();
      ctx.setLineDash([]);

      // Front half of ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.28);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.48)';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.ellipse(0, 0, 215, 58, 0, 0, Math.PI);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 238, 66, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Orbiting Moon
      const mAng = t * 0.9;
      const mx = cx + Math.cos(mAng) * 196;
      const my = cy + Math.sin(mAng) * 96 - 18;
      ctx.fillStyle = '#e2e8f0';
      ctx.shadowColor = '#94a3b8';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(mx, my, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Orbiting fleet blips
      for (let i = 0; i < 4; i++) {
        const ang = t * (1.2 + i * 0.15) + i * 1.65;
        const sx = cx + Math.cos(ang) * (155 + i * 18);
        const sy = cy + Math.sin(ang) * (62 + i * 10);
        ctx.fillStyle = i === 0 ? '#fde047' : '#67e8f9';
        ctx.beginPath();
        ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion && !document.hidden) {
        requestAnimationFrame(renderPlanet);
      }
    };
    renderPlanet();
  }
})();
