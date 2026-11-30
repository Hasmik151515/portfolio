/**
 * ============================================================================
 * MAIN PORTFOLIO CONTROLLER
 * Renders projects dynamically from `js/projects.js`, manages the project
 * details modal, navigation state, scroll reveals, and EmailJS contact form.
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initCurrentYear();
  initNavbar();
  initMobileMenu();
  initCursorGlow();
  initScrollReveal();
  initProjectsSection();
  initModalEvents();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. FOOTER YEAR
   -------------------------------------------------------------------------- */
function initCurrentYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* --------------------------------------------------------------------------
   2. NAVBAR SCROLL & ACTIVE SECTION HIGHLIGHT
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const handleScroll = () => {
    if (navbar) {
      if (window.scrollY > 24) {
        navbar.classList.add("glass-nav", "py-3.5");
        navbar.classList.remove("py-5");
      } else {
        navbar.classList.remove("glass-nav", "py-3.5");
        navbar.classList.add("py-5");
      }
    }

    let currentSectionId = "";
    const scrollPosition = window.scrollY + 180;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute("id") || "";
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === `#${currentSectionId}`) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}

/* --------------------------------------------------------------------------
   3. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (!menuBtn || !mobileMenu) return;

  const setMenuOpen = (isOpen) => {
    mobileMenu.classList.toggle("hidden", !isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle("hidden", isOpen);
      iconClose.classList.toggle("hidden", !isOpen);
    }
  };

  menuBtn.addEventListener("click", () => {
    const isCurrentlyHidden = mobileMenu.classList.contains("hidden");
    setMenuOpen(isCurrentlyHidden);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileMenu.classList.contains("hidden")) {
      setMenuOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   4. SUBTLE DESKTOP CURSOR SPOTLIGHT
   -------------------------------------------------------------------------- */
function initCursorGlow() {
  const cursorGlow = document.getElementById("cursor-glow");
  if (!cursorGlow || !window.matchMedia("(pointer: fine)").matches) return;

  window.addEventListener(
    "mousemove",
    (event) => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   5. SCROLL REVEAL OBSERVER
   -------------------------------------------------------------------------- */
let revealObserver = null;

function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/* --------------------------------------------------------------------------
   6. DYNAMIC PROJECTS RENDERING & FILTERING
   -------------------------------------------------------------------------- */
let activeFilter = "All";

function initProjectsSection() {
  const grid = document.getElementById("projects-grid");
  const filterContainer = document.getElementById("project-filters");

  if (!grid) return;

  if (typeof projects === "undefined" || !Array.isArray(projects) || projects.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full rounded-3xl border border-white/10 bg-white/[0.02] p-10 text-center">
        <p class="text-zinc-400 text-sm">No projects are currently listed. Add entries to <code class="text-accentChampagne font-mono">js/projects.js</code> to display them here.</p>
      </div>
    `;
    return;
  }

  renderCategoryFilters(filterContainer);
  renderProjectCards(grid, activeFilter);
}

function renderCategoryFilters(container) {
  if (!container) return;

  const categories = ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))];

  if (categories.length <= 2) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = categories
    .map((category) => {
      const isActive = category === activeFilter;
      return `
        <button
          type="button"
          data-filter="${escapeHtml(category)}"
          class="project-filter-btn px-4 py-2 rounded-full text-xs font-mono tracking-wide border transition-all duration-300 cursor-pointer ${
            isActive
              ? "bg-accentChampagne text-obsidian border-accentChampagne font-semibold"
              : "bg-white/[0.03] text-zinc-400 border-white/10 hover:border-accentChampagne/40 hover:text-white"
          }"
        >
          ${escapeHtml(category)}
        </button>
      `;
    })
    .join("");

  container.querySelectorAll(".project-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter") || "All";
      renderCategoryFilters(container);
      const grid = document.getElementById("projects-grid");
      if (grid) renderProjectCards(grid, activeFilter);
    });
  });
}

function renderProjectCards(grid, filterCategory) {
  const filtered = projects
    .filter((project) => filterCategory === "All" || project.category === filterCategory)
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  grid.innerHTML = filtered.map((project, index) => createProjectCardHTML(project, index)).join("");

  grid.querySelectorAll("[data-open-project]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      const projectId = trigger.getAttribute("data-open-project");
      if (projectId) openProjectModal(projectId);
    });
  });

  grid.querySelectorAll(".reveal").forEach((el) => {
    if (revealObserver) {
      revealObserver.observe(el);
    } else {
      el.classList.add("is-visible");
    }
  });
}

function createProjectCardHTML(project, index) {
  const isFeatured = Boolean(project.featured);
  const hasImage = Boolean(project.image && project.image.trim());
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim());
  const hasGithubUrl = Boolean(project.githubUrl && project.githubUrl.trim());
  const techList = Array.isArray(project.technologies) ? project.technologies : [];

  const cardSpanClass = isFeatured ? "md:col-span-2" : "col-span-1";
  const layoutClass = isFeatured && hasImage ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col justify-between";

  const imageMarkup = hasImage
    ? `
      <div class="${isFeatured ? "lg:col-span-6 border-b lg:border-b-0 lg:border-r border-white/[0.08]" : "border-b border-white/[0.08]"} relative overflow-hidden bg-obsidian aspect-[16/10] ${isFeatured ? "lg:aspect-auto lg:min-h-[320px]" : ""}">
        <img
          src="${escapeHtml(project.image)}"
          alt="${escapeHtml(project.title)} screenshot"
          class="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
          onerror="this.closest('div').classList.add('hidden')"
        />
      </div>
    `
    : "";

  const techTagsMarkup = techList
    .map(
      (tech) => `
        <span class="px-3 py-1 rounded-full text-[11px] font-mono bg-white/[0.04] text-zinc-300 border border-white/[0.08]">
          ${escapeHtml(tech)}
        </span>
      `
    )
    .join("");

  const liveLinkMarkup = hasLiveUrl
    ? `
      <a
        href="${escapeHtml(project.liveUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 text-xs font-medium text-accentChampagne hover:text-white transition-colors"
      >
        <span>Live Site</span>
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 3h7v7m0-7L10 14M5 7v12h12" />
        </svg>
      </a>
    `
    : "";

  const githubLinkMarkup = hasGithubUrl
    ? `
      <a
        href="${escapeHtml(project.githubUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
      >
        <span>GitHub</span>
        <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      </a>
    `
    : "";

  return `
    <article
      data-open-project="${escapeHtml(project.id)}"
      class="group spotlight-card rounded-3xl overflow-hidden cursor-pointer reveal ${cardSpanClass} ${layoutClass}"
      style="transition-delay: ${Math.min(index * 80, 240)}ms"
    >
      ${imageMarkup}

      <div class="${isFeatured && hasImage ? "lg:col-span-6" : ""} p-7 sm:p-9 flex flex-col justify-between space-y-6">
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-mono uppercase tracking-widest text-accentChampagne">
              ${escapeHtml(project.category || "Project")}
            </span>
            ${
              isFeatured
                ? `<span class="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-accentChampagne/15 text-accentChampagne border border-accentChampagne/30">Featured</span>`
                : ""
            }
          </div>

          <h3 class="text-2xl font-semibold text-white group-hover:text-accentChampagne transition-colors">
            ${escapeHtml(project.title)}
          </h3>

          <p class="text-sm sm:text-base text-zinc-400 leading-relaxed">
            ${escapeHtml(project.description)}
          </p>

          <div class="flex flex-wrap gap-2 pt-1">
            ${techTagsMarkup}
          </div>
        </div>

        <div class="pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            data-open-project="${escapeHtml(project.id)}"
            class="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white group-hover:text-accentChampagne transition-colors cursor-pointer"
          >
            <span>Project Details</span>
            <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>

          <div class="flex items-center gap-4">
            ${githubLinkMarkup}
            ${liveLinkMarkup}
          </div>
        </div>
      </div>
    </article>
  `;
}

/* --------------------------------------------------------------------------
   7. PROJECT DETAILS MODAL (DATA-DRIVEN)
   -------------------------------------------------------------------------- */
let lastFocusedElement = null;

function initModalEvents() {
  const modal = document.getElementById("project-modal");
  const backdrop = document.getElementById("modal-backdrop");
  const closeBtn = document.getElementById("modal-close-btn");

  if (!modal) return;

  if (backdrop) backdrop.addEventListener("click", closeProjectModal);
  if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeProjectModal();
    }
  });
}

function openProjectModal(projectId) {
  const project = projects.find((item) => item.id === projectId);
  const modal = document.getElementById("project-modal");
  if (!project || !modal) return;

  lastFocusedElement = document.activeElement;

  const titleEl = document.getElementById("modal-title");
  const categoryEl = document.getElementById("modal-category");
  const featuredBadgeEl = document.getElementById("modal-featured-badge");
  const imageWrapperEl = document.getElementById("modal-image-wrapper");
  const imageEl = document.getElementById("modal-image");
  const detailsEl = document.getElementById("modal-details");
  const featuresSectionEl = document.getElementById("modal-features-section");
  const featuresEl = document.getElementById("modal-features");
  const techEl = document.getElementById("modal-tech");
  const linksEl = document.getElementById("modal-links");

  if (titleEl) titleEl.textContent = project.title;
  if (categoryEl) categoryEl.textContent = project.category || "Project";
  if (featuredBadgeEl) {
    featuredBadgeEl.classList.toggle("hidden", !project.featured);
  }

  if (imageWrapperEl && imageEl) {
    if (project.image && project.image.trim()) {
      imageWrapperEl.classList.remove("hidden");
      imageEl.src = project.image;
      imageEl.alt = `${project.title} preview screenshot`;
      imageEl.onerror = () => imageWrapperEl.classList.add("hidden");
    } else {
      imageWrapperEl.classList.add("hidden");
      imageEl.removeAttribute("src");
    }
  }

  if (detailsEl) {
    detailsEl.textContent = project.details || project.description || "";
  }

  if (featuresSectionEl && featuresEl) {
    const featuresList = Array.isArray(project.features) ? project.features : [];
    if (featuresList.length > 0) {
      featuresSectionEl.classList.remove("hidden");
      featuresEl.innerHTML = featuresList
        .map(
          (feat) => `
            <li class="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <span class="text-accentChampagne font-mono text-xs mt-0.5">&bull;</span>
              <span>${escapeHtml(feat)}</span>
            </li>
          `
        )
        .join("");
    } else {
      featuresSectionEl.classList.add("hidden");
      featuresEl.innerHTML = "";
    }
  }

  if (techEl) {
    const techList = Array.isArray(project.technologies) ? project.technologies : [];
    techEl.innerHTML = techList
      .map(
        (tech) => `
          <span class="px-3.5 py-1.5 rounded-full text-xs font-mono bg-white/[0.04] text-zinc-200 border border-white/10">
            ${escapeHtml(tech)}
          </span>
        `
      )
      .join("");
  }

  if (linksEl) {
    const actions = [];

    if (project.liveUrl && project.liveUrl.trim()) {
      actions.push(`
        <a
          href="${escapeHtml(project.liveUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accentChampagne text-obsidian font-semibold text-xs uppercase tracking-wider hover:bg-white transition-colors"
        >
          <span>Live Preview</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 3h7v7m0-7L10 14M5 7v12h12" />
          </svg>
        </a>
      `);
    }

    if (project.githubUrl && project.githubUrl.trim()) {
      actions.push(`
        <a
          href="${escapeHtml(project.githubUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-white/[0.03] text-zinc-200 font-medium text-xs uppercase tracking-wider hover:border-accentChampagne hover:text-white transition-colors"
        >
          <span>GitHub Repository</span>
        </a>
      `);
    }

    if (actions.length === 0) {
      actions.push(`
        <span class="text-xs font-mono text-zinc-500">
          Public deployment and repository links are not attached to this entry.
        </span>
      `);
    }

    linksEl.innerHTML = actions.join("");
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";

  const closeBtn = document.getElementById("modal-close-btn");
  if (closeBtn) closeBtn.focus();
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;

  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

/* --------------------------------------------------------------------------
   8. EMAILJS CONTACT FORM HANDLER
   -------------------------------------------------------------------------- */
const EMAILJS_CONFIG = {
  serviceId: "service_g8e1xrh",
  templateId: "template_hh9db6i",
  publicKey: "onY1qNmQuUjE0qyOD"
};

const RATE_LIMIT_MS = 30000;
const RATE_LIMIT_STORAGE_KEY = "hv_portfolio_last_email_ts";
let memoryLastSubmitTimestamp = 0;

function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("contact-submit-btn");
  const submitLabel = document.getElementById("contact-submit-label");

  if (!form || !statusEl || !submitBtn || !submitLabel) return;

  if (window.emailjs && typeof window.emailjs.init === "function") {
    window.emailjs.init({
      publicKey: EMAILJS_CONFIG.publicKey
    });
  }

  let isSending = false;

  const setLoadingState = (loading) => {
    isSending = loading;
    submitBtn.disabled = loading;
    submitBtn.setAttribute("aria-busy", String(loading));
    submitLabel.textContent = loading ? "Sending..." : "Send Message";
  };

  const showStatus = (type, title, body, debugDetail = "") => {
    if (type === "success") {
      statusEl.className =
        "rounded-2xl p-4 text-sm leading-relaxed border border-emerald-400/35 bg-emerald-500/10 text-emerald-100";
    } else if (type === "error") {
      statusEl.className =
        "rounded-2xl p-4 text-sm leading-relaxed border border-rose-500/35 bg-rose-500/10 text-rose-200";
    } else {
      statusEl.className =
        "rounded-2xl p-4 text-sm leading-relaxed border border-accentChampagne/35 bg-accentChampagne/10 text-zinc-200";
    }

    const debugMarkup = debugDetail
      ? `<pre class="mt-2.5 p-3 rounded-xl bg-obsidian/90 border border-rose-500/25 font-mono text-xs text-rose-200 whitespace-pre-wrap break-words">${escapeHtml(debugDetail)}</pre>`
      : "";

    statusEl.innerHTML = `
      <strong class="block font-semibold mb-1">${escapeHtml(title)}</strong>
      <span>${escapeHtml(body)}</span>
      ${debugMarkup}
    `;
    statusEl.classList.remove("hidden");
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSending) return;

    const honeypotValue = form.querySelector("#contact-website")?.value.trim() || "";
    const name = form.querySelector("#contact-name")?.value.trim() || "";
    const email = form.querySelector("#contact-email")?.value.trim() || "";
    const subject = form.querySelector("#contact-subject")?.value.trim() || "";
    const message = form.querySelector("#contact-message")?.value.trim() || "";

    if (honeypotValue.length > 0) {
      showStatus("error", "Unable to send message", "Your submission was flagged by spam protection.");
      return;
    }

    const remainingMs = getRemainingCooldownMs();
    if (remainingMs > 0) {
      const secondsLeft = Math.ceil(remainingMs / 1000);
      showStatus(
        "warning",
        "Please wait before sending another message",
        `Rate limit active to prevent spam. You can send another message in ${secondsLeft} second${secondsLeft === 1 ? "" : "s"}.`
      );
      return;
    }

    const validationError = validateContactFields({ name, email, subject, message });
    if (validationError) {
      showStatus("error", "Please check your form details", validationError);
      return;
    }

    if (!window.emailjs || typeof window.emailjs.send !== "function") {
      showStatus(
        "error",
        "Email service unavailable",
        "The EmailJS client library could not be loaded. Please refresh the page and try again."
      );
      return;
    }

    setLoadingState(true);
    statusEl.classList.add("hidden");

    const templateParams = {
      name,
      email,
      subject,
      message
    };

    try {
      const response = await window.emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams,
        {
          publicKey: EMAILJS_CONFIG.publicKey
        }
      );

      if (!response || (response.status !== undefined && response.status >= 400)) {
        throw response || new Error("EmailJS returned an unsuccessful response.");
      }

      recordSubmissionTimestamp();
      form.reset();
      showStatus(
        "success",
        "Message sent",
        "Thank you for reaching out. Your message has been sent to my Gmail inbox."
      );
    } catch (error) {
      console.error("EmailJS error:", error);
      console.error("Status:", error?.status);
      console.error("Text:", error?.text);

      const errorParts = [
        `Status: ${error?.status ?? "N/A"}`,
        `Text: ${error?.text ?? "N/A"}`,
        `Message: ${error?.message ?? (typeof error === "string" ? error : "Unknown error")}`
      ];

      showStatus(
        "error",
        "Message could not be sent (Debug Details)",
        "Something went wrong while delivering your message. Details logged to console and shown below:",
        errorParts.join("\n")
      );
    } finally {
      setLoadingState(false);
    }
  });
}

function validateContactFields({ name, email, subject, message }) {
  if (!name || name.length < 2) {
    return "Please enter your name (at least 2 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email || !emailRegex.test(email)) {
    return "Please enter a valid email address.";
  }

  if (!subject || subject.length < 2) {
    return "Please enter a subject for your message.";
  }

  if (!message || message.length < 5) {
    return "Please enter a message (at least 5 characters).";
  }

  return "";
}

function getLastSubmissionTimestamp() {
  let storedTs = 0;
  try {
    const raw = window.localStorage.getItem(RATE_LIMIT_STORAGE_KEY);
    if (raw) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) storedTs = parsed;
    }
  } catch (_) {
    // Ignore storage access restrictions
  }
  return Math.max(memoryLastSubmitTimestamp, storedTs);
}

function recordSubmissionTimestamp() {
  const now = Date.now();
  memoryLastSubmitTimestamp = now;
  try {
    window.localStorage.setItem(RATE_LIMIT_STORAGE_KEY, String(now));
  } catch (_) {
    // Ignore storage access restrictions
  }
}

function getRemainingCooldownMs() {
  const lastTs = getLastSubmissionTimestamp();
  if (!lastTs) return 0;
  const elapsed = Date.now() - lastTs;
  return Math.max(0, RATE_LIMIT_MS - elapsed);
}

/* --------------------------------------------------------------------------
   9. HTML SANITIZATION HELPER
   -------------------------------------------------------------------------- */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}