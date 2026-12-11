/**
 * ============================================================================
 * GOLDEN LENS PHOTOGRAPHY — DYNAMIC HYDRATION, GALLERY & WHATSAPP BOOKING
 * Reads all editable values from `site-config.js`.
 * ============================================================================
 */

(function () {
  const cfg = window.SITE_CONFIG || {};
  const categories = window.CATEGORIES || [];
  const portfolioItems = window.PORTFOLIO_ITEMS || [];
  const services = window.SERVICES || [];

  const categoryMap = new Map(categories.map((c) => [c.id, c]));

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cleanPhone(phone) {
    return String(phone || "94721963804").replace(/[^\d]/g, "");
  }

  /* --------------------------------------------------------------------------
     Mobile Navigation
     -------------------------------------------------------------------------- */
  function initMenu() {
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");
    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener("click", () => {
      const opened = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(opened));
      menuBtn.textContent = opened ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      });
    });
  }

  /* --------------------------------------------------------------------------
     Hydrate Editable Text, Images & Links from SITE_CONFIG
     -------------------------------------------------------------------------- */
  function hydrateSiteContent() {
    document.querySelectorAll("[data-brand-mark]").forEach((el) => {
      if (cfg.logoMarkImage) {
        el.classList.add("has-logo");
        el.innerHTML = `<img src="${escapeHtml(cfg.logoMarkImage)}" alt="${escapeHtml(
          cfg.brandName || "Golden Lens"
        )} logo" />`;
      } else {
        el.classList.remove("has-logo");
        el.textContent = cfg.brandMark || "G";
      }
    });
    document.querySelectorAll("[data-brand-name]").forEach((el) => {
      el.textContent = cfg.brandName || "Golden Lens";
    });
    document.querySelectorAll("[data-brand-sub]").forEach((el) => {
      el.textContent = cfg.brandSubtitle || "Photography";
    });

    // Hero
    const hero = cfg.hero || {};
    const heroBannerWrap = document.getElementById("heroBrandBannerWrap");
    const heroBannerImg = document.getElementById("heroBrandBanner");
    const heroEyebrow = document.getElementById("heroEyebrow");
    const heroHeading = document.getElementById("heroHeading");
    const heroDesc = document.getElementById("heroDesc");
    const heroPrimaryBtn = document.getElementById("heroPrimaryBtn");
    const heroSecondaryBtn = document.getElementById("heroSecondaryBtn");
    const heroNote = document.getElementById("heroNote");
    const heroArt = document.getElementById("heroArt");
    const heroStampTitle = document.getElementById("heroStampTitle");
    const heroStampSub = document.getElementById("heroStampSub");

    if (heroBannerWrap && heroBannerImg) {
      if (cfg.logoBannerImage) {
        heroBannerImg.src = cfg.logoBannerImage;
        heroBannerWrap.style.display = "block";
        if (heroEyebrow) heroEyebrow.style.display = "none";
      } else {
        heroBannerWrap.style.display = "none";
        if (heroEyebrow) heroEyebrow.style.display = "";
      }
    }

    if (heroEyebrow) heroEyebrow.textContent = hero.eyebrow || "Golden Lens Photography";
    if (heroHeading) {
      const before = escapeHtml(hero.titleBefore || "Moments\nmade ").replace(/\n/g, "<br/>");
      const accent = escapeHtml(hero.titleAccent || "golden.");
      heroHeading.innerHTML = `${before}<em>${accent}</em>`;
    }
    if (heroDesc) heroDesc.textContent = hero.subtitle || "";
    if (heroPrimaryBtn) {
      heroPrimaryBtn.innerHTML = `${escapeHtml(hero.primaryBtnText || "Explore Portfolio")} <span>↗</span>`;
    }
    if (heroSecondaryBtn) {
      heroSecondaryBtn.textContent = hero.secondaryBtnText || "Book Your Shoot";
    }
    if (heroNote) heroNote.textContent = hero.note || "";
    if (heroStampTitle) heroStampTitle.textContent = hero.stampTitle || "Every frame tells a story.";
    if (heroStampSub) heroStampSub.textContent = hero.stampSubtitle || "Golden Lens Photography";

    // Hero photo collage (playful wall of photos)
    const heroGallery = document.getElementById("heroGallery");

    if (heroArt && heroGallery) {
      const heroImages = (Array.isArray(hero.gallery) ? hero.gallery : [])
        .map((entry) => (typeof entry === "string" ? { image: entry } : entry || {}))
        .filter((entry) => entry.image);
      
      // Combine hero gallery images + all portfolio images for a massive pool
      const portfolioImages = portfolioItems.map(item => item.image).filter(Boolean);
      const imagePool = [...new Set([...heroImages.map(h => h.image), ...portfolioImages])];

      // Determine how many items to show (max 6)
      const targetCount = heroImages.length > 0 ? Math.min(heroImages.length, 6) : Math.min(6, imagePool.length);

      if (targetCount > 0) {
        heroArt.classList.add("has-collage");
        heroGallery.className = "collage-grid";
        if (targetCount < 4) heroGallery.classList.add("is-compact");

        // Helper for random selection
        const getRandomPool = (count) => {
          const shuffled = [...imagePool].sort(() => 0.5 - Math.random());
          return shuffled.slice(0, count);
        };

        // Initial items (use the 6 from site-config first)
        const initialImages = heroImages.length > 0 
            ? heroImages.slice(0, targetCount).map(h => h.image)
            : getRandomPool(targetCount);

        heroGallery.innerHTML = Array.from({ length: targetCount }).map((_, i) => {
          return `
            <figure class="collage-item">
              <img
                src="${escapeHtml(initialImages[i])}"
                alt="${escapeHtml(cfg.brandName || "Golden Lens")} photography"
                loading="${i === 0 ? "eager" : "lazy"}"
                decoding="async"
              />
            </figure>`;
        }).join("");

        heroGallery.querySelectorAll(".collage-item img").forEach((img) => {
          img.addEventListener("error", () => {
            const figure = img.closest(".collage-item");
            if (figure) figure.remove();
          });
        });

        // --- Auto-Rotate with Timeline ---
        if (imagePool.length > targetCount) {
          // 1. Create the 3-second progress timeline bar
          const timerBar = document.createElement("div");
          timerBar.className = "collage-timer-bar";
          heroArt.appendChild(timerBar);

          let isSwapping = false;

          function startTimeline() {
            if (isSwapping) return;
            timerBar.style.animation = 'none';
            timerBar.offsetHeight; // trigger reflow
            timerBar.style.animation = 'fillProgress 5s linear forwards';
          }

          // 2. Listen for the exact moment the timeline reaches 100%
          timerBar.addEventListener('animationend', (e) => {
            if (e.target !== timerBar || isSwapping) return;
            isSwapping = true;

            const items = heroGallery.querySelectorAll('.collage-item');
            if (!items.length) { isSwapping = false; return; }
            
            // 3. Stagger the 3D flip out
            items.forEach((item, index) => {
              item.style.transitionDelay = `${index * 50}ms`;
              item.classList.add('is-swapping');
            });

            // 4. Wait for flip out to finish, then swap images
            setTimeout(() => {
              const nextImages = getRandomPool(targetCount);
              
              items.forEach((item, index) => {
                const img = item.querySelector('img');
                if (img) {
                  // Swap the image (user can't see it because opacity is 0)
                  img.src = nextImages[index];
                }
                item.classList.remove('is-swapping'); // Flip back in
              });

              // 5. Wait for flip-in to finish, then start the timeline again
              setTimeout(() => {
                items.forEach(item => item.style.transitionDelay = "");
                isSwapping = false;
                startTimeline(); // Restart the 3-second countdown
              }, 700); 

            }, 800); 
          });

          // 6. Start the first timeline immediately on page load!
          startTimeline();
        }
      } else if (hero.image) {
        // Fallback: single featured photo
        const existingInner = heroArt.querySelector(".hero-art-inner");
        const img = document.createElement("img");
        img.className = "hero-photo";
        img.src = hero.image;
        img.alt = `${cfg.brandName || "Golden Lens"} featured photograph`;
        img.onerror = () => img.remove();
        if (existingInner) {
          heroArt.insertBefore(img, existingInner);
        } else {
          heroArt.prepend(img);
        }
      }
    }

    // About
    const about = cfg.about || {};
    const aboutEyebrow = document.getElementById("aboutEyebrow");
    const aboutHeading = document.getElementById("aboutHeading");
    const aboutParagraphs = document.getElementById("aboutParagraphs");
    const aboutSign = document.getElementById("aboutSign");
    const aboutArt = document.getElementById("aboutArt");
    const aboutMonogram = document.getElementById("aboutMonogram");

    if (aboutEyebrow) aboutEyebrow.textContent = about.eyebrow || "Behind the camera";
    if (aboutHeading) aboutHeading.textContent = about.heading || "";
    if (aboutParagraphs && Array.isArray(about.paragraphs)) {
      aboutParagraphs.innerHTML = about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }
    if (aboutSign) aboutSign.textContent = about.signature || "Golden Lens Photography";
    if (aboutMonogram) aboutMonogram.textContent = about.monogram || "GL.";
    if (aboutArt) {
      if (about.image) {
        const img = document.createElement("img");
        img.className = "about-photo";
        img.src = about.image;
        img.alt = cfg.brandName || "About Golden Lens";
        img.loading = "lazy";
        img.decoding = "async";
        img.onerror = () => img.remove();
        aboutArt.prepend(img);
      } else if (cfg.logoMarkImage && aboutMonogram) {
        aboutArt.classList.add("has-brand-logo");
        aboutMonogram.innerHTML = `
          <img class="about-logo-mark" src="${escapeHtml(
            cfg.logoMarkImage
          )}" alt="${escapeHtml(cfg.brandName || "Golden Lens")} monogram" loading="lazy" decoding="async" />
          <strong class="about-logo-title">${escapeHtml(cfg.brandName || "Golden Lens")}</strong>
          <small class="about-logo-sub">${escapeHtml(cfg.brandSubtitle || "Photography")}</small>
        `;
      }
    }

    // Booking copy & WhatsApp display
    const booking = cfg.booking || {};
    const bookingEyebrow = document.getElementById("bookingEyebrow");
    const bookingHeading = document.getElementById("bookingHeading");
    const bookingDesc = document.getElementById("bookingDesc");
    const whatsappDisplayEl = document.getElementById("whatsappDisplay");
    const footerWhatsapp = document.getElementById("footerWhatsapp");
    const footerTagline = document.getElementById("footerTagline");
    const footerSocials = document.getElementById("footerSocials");

    if (bookingEyebrow) bookingEyebrow.textContent = booking.eyebrow || "";
    if (bookingHeading) bookingHeading.textContent = booking.heading || "";
    if (bookingDesc) bookingDesc.textContent = booking.description || "";
    if (whatsappDisplayEl) {
      whatsappDisplayEl.textContent = cfg.whatsappDisplay || "+94 72 196 3804";
      whatsappDisplayEl.href = `https://wa.me/${cleanPhone(cfg.whatsappNumber)}`;
    }
    if (footerWhatsapp) {
      footerWhatsapp.href = `https://wa.me/${cleanPhone(cfg.whatsappNumber)}`;
    }
    if (footerTagline) {
      footerTagline.textContent = cfg.footerTagline || "Capturing Moments. Creating Memories.";
    }
    if (footerSocials) {
      if (cfg.instagramUrl) {
        const ig = document.createElement("a");
        ig.href = cfg.instagramUrl;
        ig.target = "_blank";
        ig.rel = "noopener";
        ig.textContent = "Instagram";
        footerSocials.appendChild(ig);
      }
      if (cfg.facebookUrl) {
        const fb = document.createElement("a");
        fb.href = cfg.facebookUrl;
        fb.target = "_blank";
        fb.rel = "noopener";
        fb.textContent = "Facebook";
        footerSocials.appendChild(fb);
      }
    }

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------------------------
     Portfolio Filters, Grid & Lightbox
     -------------------------------------------------------------------------- */
  let currentVisibleItems = [...portfolioItems];
  let lightboxIndex = 0;

  function renderGallery() {
    const filtersWrap = document.getElementById("galleryFilters");
    const gridWrap = document.getElementById("galleryGrid");
    const moreWrap = document.getElementById("galleryMoreWrap");
    if (!filtersWrap || !gridWrap) return;

    let selectedFilter = "all";
    let showAllWorks = false;

    const filterBtns = [{ id: "all", label: "All Work" }, ...categories];
    filtersWrap.innerHTML = filterBtns
      .map(
        (cat, idx) =>
          `<button class="filter ${idx === 0 ? "active" : ""}" data-filter="${escapeHtml(
            cat.id
          )}">${escapeHtml(cat.label)}</button>`
      )
      .join("");

    const cardEntries = portfolioItems.map((item, idx) => {
      const card = document.createElement("article");
      card.className = "gallery-card";
      card.dataset.category = item.category;
      card.dataset.index = String(idx);
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open ${item.title}`);

      const placeholderHtml = `
        <div class="photo-placeholder">
          <i class="frame-icon"></i>
          <span>${escapeHtml(item.placeholderLabel || "Add photograph")}</span>
        </div>
      `;

      card.innerHTML = `
        ${placeholderHtml}
        ${
          item.image
            ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(
                item.title
              )}" loading="lazy" decoding="async" />`
            : ""
        }
        <div class="card-caption">
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.subtitle || categoryMap.get(item.category)?.bookingOption || "")}</span>
        </div>
      `;

      const img = card.querySelector("img");
      if (img) {
        img.onerror = () => img.remove();
      }

      const handleOpen = () => openLightboxForCard(item);
      card.addEventListener("click", handleOpen);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpen();
        }
      });

      gridWrap.appendChild(card);
      return { item, card };
    });

    const hasFeatured = portfolioItems.some((it) => it.featured);

    function applyFilterAndLayout() {
      currentVisibleItems = [];
      let visibleIndex = 0;

      cardEntries.forEach(({ item, card }) => {
        const matchesCat =
          selectedFilter === "all" ? true : item.category === selectedFilter;
        const matchesHighlight =
          selectedFilter !== "all" || showAllWorks || !hasFeatured || Boolean(item.featured);
        const isVisible = matchesCat && matchesHighlight;

        card.hidden = !isVisible;
        card.classList.remove("stagger-desktop", "stagger-mobile");

        if (isVisible) {
          if (visibleIndex % 3 === 1) card.classList.add("stagger-desktop");
          if (visibleIndex % 2 === 1) card.classList.add("stagger-mobile");
          visibleIndex += 1;
          currentVisibleItems.push(item);
        }
      });

      if (moreWrap) {
        if (selectedFilter === "all" && hasFeatured && portfolioItems.length > currentVisibleItems.length) {
          moreWrap.innerHTML = `<button type="button" class="btn outline" id="toggleAllWorksBtn">View All ${portfolioItems.length} Works <span>↓</span></button>`;
          document.getElementById("toggleAllWorksBtn").addEventListener("click", () => {
            showAllWorks = true;
            applyFilterAndLayout();
          });
        } else if (selectedFilter === "all" && hasFeatured && showAllWorks) {
          moreWrap.innerHTML = `<button type="button" class="btn outline" id="toggleAllWorksBtn">Show Highlights Only <span>↑</span></button>`;
          document.getElementById("toggleAllWorksBtn").addEventListener("click", () => {
            showAllWorks = false;
            applyFilterAndLayout();
            document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
          });
        } else {
          moreWrap.innerHTML = "";
        }
      }
    }

    filtersWrap.querySelectorAll(".filter").forEach((button) => {
      button.addEventListener("click", () => {
        filtersWrap.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
        button.classList.add("active");
        selectedFilter = button.dataset.filter;
        applyFilterAndLayout();
      });
    });

    applyFilterAndLayout();
  }

  function ensureLightbox() {
    let modal = document.getElementById("portfolioLightbox");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "portfolioLightbox";
    modal.className = "lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="lightbox-box">
        <div class="lightbox-media" id="lbMedia">
          <button type="button" class="lightbox-nav lightbox-prev" id="lbPrev" aria-label="Previous">&#8592;</button>
          <button type="button" class="lightbox-nav lightbox-next" id="lbNext" aria-label="Next">&#8594;</button>
        </div>
        <div class="lightbox-side">
          <button type="button" class="lightbox-close" id="lbClose">Close ×</button>
          <div class="eyebrow" id="lbEyebrow"></div>
          <h3 id="lbTitle"></h3>
          <p id="lbDesc"></p>
          <div class="lightbox-actions">
            <button type="button" class="btn" id="lbBookBtn">Book Similar Shoot ↗</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    return modal;
  }

  function openLightboxForCard(item) {
    const idx = currentVisibleItems.indexOf(item);
    lightboxIndex = idx >= 0 ? idx : 0;
    if (idx < 0) currentVisibleItems = [...portfolioItems];

    const modal = ensureLightbox();
    renderLightbox();
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const modal = document.getElementById("portfolioLightbox");
    if (modal) modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!currentVisibleItems.length) return;
    lightboxIndex = (lightboxIndex + delta + currentVisibleItems.length) % currentVisibleItems.length;
    renderLightbox();
  }

  function renderLightbox() {
    const item = currentVisibleItems[lightboxIndex];
    if (!item) return;

    const media = document.getElementById("lbMedia");
    const prevBtn = document.getElementById("lbPrev");
    const nextBtn = document.getElementById("lbNext");

    media.querySelectorAll("img, .photo-placeholder").forEach((n) => n.remove());

    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title;
      img.onerror = () => {
        img.remove();
        media.insertBefore(buildPlaceholderEl(item.placeholderLabel), prevBtn);
      };
      media.insertBefore(img, prevBtn);
    } else {
      media.insertBefore(buildPlaceholderEl(item.placeholderLabel), prevBtn);
    }

    const showNav = currentVisibleItems.length > 1;
    prevBtn.style.display = showNav ? "grid" : "none";
    nextBtn.style.display = showNav ? "grid" : "none";

    document.getElementById("lbEyebrow").textContent = item.subtitle || item.category;
    document.getElementById("lbTitle").textContent = item.title;
    document.getElementById("lbDesc").textContent =
      item.description || "Replace the placeholder image with your own work in site-config.js.";

    const bookBtn = document.getElementById("lbBookBtn");
    bookBtn.onclick = () => {
      closeLightbox();
      const optionValue = categoryMap.get(item.category)?.bookingOption || "";
      jumpToBookingWithCategory(optionValue);
    };
  }

  function buildPlaceholderEl(label) {
    const div = document.createElement("div");
    div.className = "photo-placeholder";
    div.innerHTML = `<i class="frame-icon"></i><span>${escapeHtml(
      label || "Add photograph"
    )}</span>`;
    return div;
  }

  /* --------------------------------------------------------------------------
     Services Grid -> Pre-fill Booking Category
     -------------------------------------------------------------------------- */
  function renderServices() {
    const grid = document.getElementById("servicesGrid");
    if (!grid) return;

    grid.innerHTML = "";
    services.forEach((svc) => {
      const card = document.createElement("div");
      card.className = "service";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.innerHTML = `
        <span class="service-num">${escapeHtml(svc.num)}</span>
        <h3>${escapeHtml(svc.title)}</h3>
        <p>${escapeHtml(svc.description)}</p>
        <span class="service-cta">Book ${escapeHtml(svc.title)} ↗</span>
      `;
      const go = () => jumpToBookingWithCategory(svc.bookingCategory);
      card.addEventListener("click", go);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
      grid.appendChild(card);
    });
  }

  function jumpToBookingWithCategory(optionValue) {
    const select = document.getElementById("category");
    const bookingEl = document.getElementById("booking");
    if (select && optionValue) {
      select.value = optionValue;
      select.dispatchEvent(new Event("change"));
    }
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  /* --------------------------------------------------------------------------
     Booking Form -> WhatsApp Message Builder
     -------------------------------------------------------------------------- */
  function initBookingForm() {
    const form = document.getElementById("bookingForm");
    const select = document.getElementById("category");
    const customHint = document.getElementById("customHint");
    const reqLabel = document.getElementById("requirementsLabel");
    const reqInput = document.getElementById("requirements");
    const statusEl = document.getElementById("formStatus");
    const copyBtn = document.getElementById("copyBookingBtn");

    if (!form || !select) return;

    // Populate categories dynamically + "Other / Custom Idea" without duplicates
    const options = Array.from(
      new Set([...categories.map((c) => c.bookingOption), "Other / Custom Idea"])
    );
    select.innerHTML =
      '<option value="">Choose a category</option>' +
      options.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join("");

    select.addEventListener("change", () => {
      const isCustom = select.value === "Other / Custom Idea";
      if (customHint) customHint.classList.toggle("visible", isCustom);
      if (reqLabel) {
        reqLabel.textContent = isCustom
          ? "Describe your own shoot idea (optional)"
          : "Tell us about your idea (optional)";
      }
      if (reqInput) {
        reqInput.placeholder = isCustom
          ? "Tell us your own concept — theme, location style, number of people, mood, or what moments you want covered..."
          : "What would you like us to photograph? Include any details or special requests...";
      }
    });

    function buildBookingMessage() {
      const data = new FormData(form);
      const studioLabel = `${cfg.brandName || "Golden Lens"} ${
        cfg.brandSubtitle || "Photography"
      }`.trim();

      const lines = [
        `Hello ${studioLabel}! I would like to make a booking.`,
        "",
        "Name: " + (data.get("customerName") || "").trim(),
        "Contact number: " + (data.get("customerPhone") || "").trim(),
        "Photography category: " + (data.get("category") || "").trim(),
        "Preferred date: " + (data.get("eventDate") || "Not specified"),
        "Event location: " + ((data.get("eventLocation") || "").trim() || "Not specified"),
        "Requirements: " + ((data.get("requirements") || "").trim() || "Not specified"),
      ];
      return lines.join("\n");
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const message = buildBookingMessage();
      if (statusEl) {
        statusEl.textContent = "Opening WhatsApp with your booking details…";
      }
      const whatsappUrl = `https://wa.me/${cleanPhone(cfg.whatsappNumber)}?text=${encodeURIComponent(
        message
      )}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!form.reportValidity()) return;
        const message = buildBookingMessage();
        try {
          await navigator.clipboard.writeText(message);
          if (statusEl) statusEl.textContent = "Booking message copied to clipboard!";
        } catch {
          if (statusEl) statusEl.textContent = "Please use Send Booking Request to open WhatsApp.";
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     Boot
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initMenu();
    hydrateSiteContent();
    renderGallery();
    renderServices();
    initBookingForm();
  });
})();
