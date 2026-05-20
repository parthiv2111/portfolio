(function () {
    /* ─── Data ──────────────────────────────────────── */
    const data = window.portfolioData;
    if (!data) return;

    const $ = (id) => document.getElementById(id);
    const qs = (sel, ctx = document) => ctx.querySelector(sel);

    /* ─── Basics ─────────────────────────────────────── */
    $("brand-name").setAttribute("aria-label", data.basics.name);
    $("hero-role-text").textContent = data.basics.role;
    $("hero-name").textContent = data.basics.name;
    $("hero-summary").textContent = data.basics.summary;
    $("about-text").textContent = data.basics.about;

    // Avatar initials
    const initials = data.basics.name.split(" ").map(w => w[0]).join("").slice(0, 2);
    $("avatar-initials").textContent = initials;
    $("brand-name").textContent = initials;

    // Resume
    if (data.basics.resumeUrl && data.basics.resumeUrl !== "#") {
        $("resume-link").href = data.basics.resumeUrl;
    } else {
        $("resume-link").textContent = "Resume Pending";
        $("resume-link").classList.replace("btn-primary", "btn-outline");
    }

    /* ─── Hero meta pills ────────────────────────────── */
    const metaItems = [
        { icon: "📍", val: data.basics.location },
        { icon: "✉️", val: data.basics.email },
        { icon: "📞", val: data.basics.phone }
    ].filter(m => m.val);
    $("hero-meta").innerHTML = metaItems.map(m => `<li>${m.icon} ${m.val}</li>`).join("");

    /* ─── About info card ─────────────────────────────── */
    const infoItems = [
        { label: "Email", value: `<a href="mailto:${data.basics.email}" style="color:inherit">${data.basics.email}</a>` },
        { label: "Phone", value: data.basics.phone },
        { label: "Location", value: data.basics.location }
    ].filter(i => i.value);
    $("info-list").innerHTML = infoItems.map(i => `
        <li>
          <span class="info-label">${i.label}</span>
          <span>${i.value}</span>
        </li>`).join("");

    /* ─── Experience ─────────────────────────────────── */
    $("experience-list").innerHTML = data.experience.map((item, idx) => `
        <article class="timeline-item reveal-init">
          <div class="tl-header">
            <div>
              <h3 class="tl-title">${item.title}</h3>
              <span class="tl-company">${item.company}</span>
            </div>
            <span class="tl-meta">${item.period} · ${item.location}</span>
          </div>
          <ul class="tl-bullets">
            ${item.highlights.map(h => `<li>${h}</li>`).join("")}
          </ul>
        </article>`).join("");

    /* ─── Projects ────────────────────────────────────── */
    $("project-list").innerHTML = data.projects.map((proj, idx) => `
        <article class="project-card reveal-init">
          <span class="project-num">Project ${String(idx + 1).padStart(2, "0")}</span>
          <h3 class="project-name">${proj.name}</h3>
          <p class="project-desc">${proj.description}</p>
          <div class="project-tech">
            ${proj.tech.map(t => `<span class="tech-pill">${t}</span>`).join("")}
          </div>
          <div class="project-links">
            ${proj.links.map(l => `
              <a class="proj-link" href="${l.url}" target="_blank" rel="noopener">
                ${l.label} →
              </a>`).join("")}
          </div>
        </article>`).join("");

    /* ─── Skills toolkit ─────────────────────────────── */
    const totalTools = data.skills.reduce((s, g) => s + g.items.length, 0);
    const skillGroups = data.skills.length;
    const coreStack = ["FastAPI", "React.js", "AWS (EC2, S3)", "GenAI"];

    $("toolkit-summary").textContent =
        `${skillGroups} skill categories · ${totalTools}+ technologies — spanning backend architecture, cloud infrastructure, and applied AI.`;
    $("toolkit-highlights").innerHTML = coreStack.map(
        s => `<span class="highlight-chip">${s}</span>`).join("");

    $("skills-groups").innerHTML = data.skills.map(group => `
        <section class="skills-group reveal-init">
          <h3>${group.group}</h3>
          <div class="pills">
            ${group.items.map(item => `<span class="pill">${item}</span>`).join("")}
          </div>
        </section>`).join("");

    /* ─── Education ──────────────────────────────────── */
    $("education-list").innerHTML = data.education.map(item => `
        <li class="edu-item reveal-init">
          <div class="edu-icon">🎓</div>
          <div class="edu-info">
            <p class="edu-degree">${item.degree}</p>
            <p class="edu-institution">${item.institution}</p>
            <p class="edu-period">${item.period}</p>
          </div>
        </li>`).join("");

    /* ─── Contact ────────────────────────────────────── */
    $("contact-line").textContent =
        `Open to new opportunities. Drop me a message at ${data.basics.email}.`;

    $("contact-links").innerHTML = data.links.map((link, idx) => `
        <a href="${link.url}" target="_blank" rel="noopener" ${idx === 0 ? 'class="primary-link"' : ""}>
          ${getLinkIcon(link.label)} ${link.label}
        </a>`).join("")
        + `<a href="mailto:${data.basics.email}">✉️ Email Me</a>`;

    function getLinkIcon(label) {
        const icons = { GitHub: "🐙", LinkedIn: "💼", Email: "✉️", Twitter: "🐦" };
        return icons[label] || "🔗";
    }

    /* ─── Footer ──────────────────────────────────────── */
    const year = new Date().getFullYear();
    $("footer-note").textContent = `© ${year} ${data.basics.name} · Crafted with passion`;

    /* ─── Nav scroll behaviour ────────────────────────── */
    const header = $("site-header");
    window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 40);
    }, { passive: true });

    /* ─── Mobile menu ─────────────────────────────────── */
    const menuBtn = $("menu-btn");
    const navLinks = $("nav-links");
    menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        menuBtn.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", open);
    });
    navLinks.querySelectorAll("a").forEach(a =>
        a.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuBtn.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
        })
    );

    /* ─── Scroll reveal (IntersectionObserver) ────────── */
    const reveals = document.querySelectorAll(".reveal-init");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el, i) => {
        el.style.transitionDelay = `${(i % 4) * 80}ms`;
        observer.observe(el);
    });

    /* ─── Canvas particle mesh ────────────────────────── */
    initCanvas();

    function initCanvas() {
        const canvas = $("bg-canvas");
        const ctx = canvas.getContext("2d");
        let W, H, particles = [], anim;

        const PARTICLE_COUNT = 80;
        const MAX_DIST = 140;
        const SPEED = 0.3;

        function resize() {
            W = canvas.width = window.innerWidth;
            H = canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener("resize", resize, { passive: true });

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * W;
                this.y = Math.random() * H;
                this.vx = (Math.random() - 0.5) * SPEED;
                this.vy = (Math.random() - 0.5) * SPEED;
                this.r = Math.random() * 1.5 + 0.5;
                this.alpha = Math.random() * 0.5 + 0.2;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > W) this.vx *= -1;
                if (this.y < 0 || this.y > H) this.vy *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(108,102,255,${this.alpha})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < MAX_DIST) {
                        const alpha = (1 - dist / MAX_DIST) * 0.18;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(108,102,255,${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
        }

        function loop() {
            ctx.clearRect(0, 0, W, H);
            particles.forEach(p => { p.update(); p.draw(); });
            drawConnections();
            anim = requestAnimationFrame(loop);
        }
        loop();
    }

})();
