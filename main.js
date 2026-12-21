import { portfolioData } from "./data.js";

// Populate Hero & Nav
document.getElementById("nav-brand-text").textContent = portfolioData.brand;
document.getElementById("hero-status").textContent = portfolioData.status;
document.getElementById("hero-name").textContent = portfolioData.name.toUpperCase();
document.getElementById("hero-role").textContent = portfolioData.role;
document.getElementById("hero-bio").textContent = portfolioData.bio;

// Hero Social Chips
const heroSocialsEl = document.getElementById("hero-socials");
portfolioData.contact.socials.forEach((soc) => {
  const a = document.createElement("a");
  a.className = "social-chip";
  a.href = soc.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.innerHTML = `<span>${soc.label}</span><span style="opacity:0.55">${soc.handle}</span>`;
  heroSocialsEl.appendChild(a);
});

// Render Skill Cards
const skillsGrid = document.getElementById("skills-grid");
portfolioData.skills.forEach((skill) => {
  const card = document.createElement("article");
  card.className = "skill-card tilt-card";
  card.innerHTML = `
    <div class="skill-top">
      <h3 class="skill-name">${skill.name}</h3>
      <span class="skill-pct">${skill.level}%</span>
    </div>
    <span class="skill-stage">${skill.stage}</span>
    <p class="skill-desc">${skill.description}</p>
    <div class="progress-track">
      <div class="progress-fill" data-level="${skill.level}"></div>
    </div>
    <div class="tag-row">
      ${skill.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
    </div>
  `;
  skillsGrid.appendChild(card);
});

// Animate skill bars on intersection
const progressObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll(".progress-fill").forEach((bar) => {
          bar.style.width = `${bar.dataset.level}%`;
        });
        progressObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);
progressObserver.observe(skillsGrid);

// Draw Custom Skills Radar Chart (Charcoal, Forest Green, Crimson Red)
function drawSkillsRadar() {
  const canvas = document.getElementById("skills-radar");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 360;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  ctx.scale(dpr, dpr);

  const cx = size / 2;
  const cy = size / 2;
  const maxR = 118;
  const skills = portfolioData.skills;
  const count = skills.length;

  ctx.clearRect(0, 0, size, size);

  // Concentric hex rings (20%, 40%, 60%, 80%, 100%)
  for (let step = 1; step <= 5; step++) {
    const r = (maxR / 5) * step;
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle =
      step === 5 ? "rgba(43, 77, 55, 0.75)" : "rgba(243, 239, 230, 0.1)";
    ctx.lineWidth = step === 5 ? 1.5 : 1;
    ctx.stroke();
  }

  // Axis lines + Labels
  ctx.font = '500 11px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  skills.forEach((skill, i) => {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const xEnd = cx + Math.cos(angle) * maxR;
    const yEnd = cy + Math.sin(angle) * maxR;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(xEnd, yEnd);
    ctx.strokeStyle = "rgba(243, 239, 230, 0.12)";
    ctx.stroke();

    const labelR = maxR + 28;
    const lx = cx + Math.cos(angle) * labelR;
    const ly = cy + Math.sin(angle) * labelR;
    ctx.fillStyle = "#d9dedb";
    ctx.fillText(skill.short, lx, ly);
  });

  // Data Polygon
  ctx.beginPath();
  skills.forEach((skill, i) => {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const r = (skill.level / 100) * maxR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();

  const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, maxR);
  grad.addColorStop(0, "rgba(30, 53, 38, 0.65)");
  grad.addColorStop(1, "rgba(165, 28, 27, 0.45)");
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = "#c92524";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Vertex Dots
  skills.forEach((skill, i) => {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const r = (skill.level / 100) * maxR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;

    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#f3efe6";
    ctx.fill();
    ctx.strokeStyle = "#c92524";
    ctx.lineWidth = 2;
    ctx.stroke();
  });
}

drawSkillsRadar();

// Render Projects Grid
const projectsGrid = document.getElementById("projects-grid");
portfolioData.projects.forEach((project) => {
  const card = document.createElement("article");
  card.className = "project-card tilt-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Open details for ${project.title}`);

  card.innerHTML = `
    <div>
      <div class="project-top">
        <span class="project-num">${project.id}</span>
        <span class="project-cat">${project.category}</span>
      </div>
      <h3 class="project-title">${project.title}</h3>
      <p class="project-desc">${project.description}</p>
    </div>
    <div class="project-footer">
      <div class="tag-row">
        ${project.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
      <span class="project-open">Inspect &rarr;</span>
    </div>
  `;

  card.addEventListener("click", () => openProjectModal(project));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openProjectModal(project);
    }
  });

  projectsGrid.appendChild(card);
});

// 3D Tilt Effect on Cards
document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
  });
});

// Project Modal Logic
const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");

function openProjectModal(project) {
  document.getElementById("modal-id").textContent = `PROJECT // ${project.id}`;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-category").textContent = project.category;
  document.getElementById("modal-desc").textContent = project.description;

  const list = document.getElementById("modal-highlights-list");
  list.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join("");

  const tags = document.getElementById("modal-tags");
  tags.innerHTML = project.tags.map((t) => `<span class="tag">${t}</span>`).join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeProjectModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeProjectModal();
  }
});

// Contact Socials & Copy Email
const emailLink = document.getElementById("contact-email");
emailLink.textContent = portfolioData.contact.email;
emailLink.href = `mailto:${portfolioData.contact.email}`;

const copyBtn = document.getElementById("copy-email-btn");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(portfolioData.contact.email);
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1800);
  } catch {
    copyBtn.textContent = "Copy";
  }
});

const contactSocials = document.getElementById("contact-socials");
portfolioData.contact.socials.forEach((soc) => {
  const a = document.createElement("a");
  a.className = "contact-social-card";
  a.href = soc.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.innerHTML = `
    <div class="social-meta">
      <span class="social-name">${soc.label}</span>
      <span class="social-handle">${soc.handle}</span>
    </div>
    <span class="mono-label">OPEN &rarr;</span>
  `;
  contactSocials.appendChild(a);
});

// Navbar Scroll State & Active Section Spy
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main .section");

window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 40) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");

    let currentId = "hero";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (window.scrollY >= top) currentId = sec.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  },
  { passive: true }
);
