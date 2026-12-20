(() => {
  const header = document.getElementById("top");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  // Sticky navbar contrast on scroll
  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  // Mobile drawer toggle
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hasAttribute("hidden");
      if (isOpen) {
        mobileDrawer.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      } else {
        mobileDrawer.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
      }
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Category filter tabs for Selected Work
  const filterTabs = document.querySelectorAll(".filter-tab");
  const workCards = document.querySelectorAll(".work-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.dataset.filter || "all";

      filterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      workCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const match = selected === "all" || categories.includes(selected);
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Interactive Before / After comparison slider
  const stage = document.getElementById("compare-stage");
  const beforeLayer = document.getElementById("compare-before");
  const divider = document.getElementById("compare-divider");

  if (stage && beforeLayer && divider) {
    let pct = 50;
    let dragging = false;

    const applySplit = (nextPct) => {
      pct = Math.max(5, Math.min(95, nextPct));
      beforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      divider.style.left = `${pct}%`;
      divider.setAttribute("aria-valuenow", String(Math.round(pct)));
    };

    const updateFromClientX = (clientX) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      applySplit(((clientX - rect.left) / rect.width) * 100);
    };

    stage.addEventListener("pointerdown", (e) => {
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    stage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    const stopDrag = () => {
      dragging = false;
    };
    stage.addEventListener("pointerup", stopDrag);
    stage.addEventListener("pointercancel", stopDrag);

    divider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        applySplit(pct - 4);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        applySplit(pct + 4);
      }
    });
  }

  // Expandable Career Journey Timeline
  const timelineItems = document.querySelectorAll(".timeline-item");
  timelineItems.forEach((item) => {
    item.addEventListener("click", () => {
      const alreadyOpen = item.classList.contains("is-open");
      timelineItems.forEach((el) => {
        el.classList.remove("is-open");
        el.setAttribute("aria-expanded", "false");
      });
      if (!alreadyOpen) {
        item.classList.add("is-open");
        item.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Campaign Reels Modal
  const openModalBtn = document.getElementById("open-showreel");
  const modal = document.getElementById("reel-modal");
  const closeModalBtn = document.getElementById("close-modal");

  if (openModalBtn && modal && closeModalBtn) {
    const closeModal = () => {
      modal.setAttribute("hidden", "");
      openModalBtn.focus();
    };

    openModalBtn.addEventListener("click", () => {
      modal.removeAttribute("hidden");
      closeModalBtn.focus();
    });

    closeModalBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hasAttribute("hidden")) {
        closeModal();
      }
    });
  }

  // Copy email shortcut
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "";
      const label = copyBtn.querySelector("span");
      if (!email || !label) return;
      try {
        await navigator.clipboard.writeText(email);
        label.textContent = "Đã sao chép";
        window.setTimeout(() => {
          label.textContent = "Sao chép Email";
        }, 2200);
      } catch {
        label.textContent = email;
      }
    });
  }
})();
