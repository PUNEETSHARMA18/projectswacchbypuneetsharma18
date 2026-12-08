/* ==========================================================================
   Project Swachh — Application Logic
   ========================================================================== */

(function () {
  "use strict";

  const data = window.SWACHH_DATA;
  if (!data) return;

  const STORAGE_KEYS = {
    ward: "swachh_active_ward",
    tickets: "swachh_citizen_tickets",
    checklist: "swachh_readiness_checklist"
  };

  const state = {
    activeWardId: localStorage.getItem(STORAGE_KEYS.ward) || data.wards[0].id,
    activeCategoryId: "all",
    wasteSearchQuery: "",
    authorityWardFilter: "all",
    authoritySearchQuery: "",
    tickets: loadJSON(STORAGE_KEYS.tickets, []),
    checklist: loadJSON(STORAGE_KEYS.checklist, {})
  };

  // Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCategory(categoryId) {
    return (
      data.wasteCategories.find((c) => c.id === categoryId) ||
      data.wasteCategories[0]
    );
  }

  function getWard(wardId) {
    return data.wards.find((w) => w.id === wardId) || data.wards[0];
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg || "Copied to clipboard"))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showToast(successMsg || "Copied to clipboard");
    } catch {
      showToast("Copy failed — please copy manually.");
    }
    document.body.removeChild(textarea);
  }

  // ========================================================================
  // Ward Synchronization
  // ========================================================================

  function populateWardSelects() {
    const wardSelectIds = [
      "active-ward-select",
      "schedule-ward-filter",
      "pickup-ward",
      "issue-ward",
      "drawer-ward-select"
    ];

    const optionsMarkup = data.wards
      .map((w) => `<option value="${escapeHTML(w.id)}">${escapeHTML(w.name)}</option>`)
      .join("");

    wardSelectIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = optionsMarkup;
      el.value = state.activeWardId;
      el.addEventListener("change", (e) => setActiveWard(e.target.value));
    });

    const authFilter = document.getElementById("authority-ward-filter");
    if (authFilter) {
      authFilter.innerHTML =
        `<option value="all">All Wards &amp; Citywide Desks</option>` + optionsMarkup;
      authFilter.value = state.authorityWardFilter;
      authFilter.addEventListener("change", (e) => {
        state.authorityWardFilter = e.target.value;
        renderAuthorities();
      });
    }
  }

  function setActiveWard(wardId) {
    state.activeWardId = wardId;
    localStorage.setItem(STORAGE_KEYS.ward, wardId);

    [
      "active-ward-select",
      "schedule-ward-filter",
      "pickup-ward",
      "issue-ward",
      "drawer-ward-select"
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.value !== wardId) el.value = wardId;
    });

    renderWardSchedule();
    renderDrawerOfficers();
  }

  function renderWardSchedule() {
    const ward = getWard(state.activeWardId);

    const summary = document.getElementById("ward-next-summary");
    if (summary) summary.textContent = ward.nextPickupSummary;

    const title = document.getElementById("schedule-ward-title");
    const meta = document.getElementById("schedule-ward-meta");
    const badge = document.getElementById("van-status-badge");
    const tbody = document.getElementById("schedule-table-body");

    if (title) title.textContent = ward.name;
    if (meta) meta.textContent = `${ward.zone} • Assigned Vehicle: ${ward.vanCode}`;
    if (badge) badge.textContent = ward.vanStatus;

    if (tbody) {
      tbody.innerHTML = ward.schedules
        .map(
          (row) => `
          <tr>
            <td>
              <span class="stream-dot" style="background:${escapeHTML(row.color)}"></span>
              <strong>${escapeHTML(row.stream)}</strong>
            </td>
            <td>${escapeHTML(row.days)}</td>
            <td>${escapeHTML(row.window)}</td>
            <td>${escapeHTML(row.vehicle)}</td>
          </tr>`
        )
        .join("");
    }
  }

  // ========================================================================
  // Readiness Checklist
  // ========================================================================

  function initReadinessChecklist() {
    const checkboxes = document.querySelectorAll("[data-checklist-item]");
    checkboxes.forEach((box) => {
      const key = box.getAttribute("data-checklist-item");
      box.checked = Boolean(state.checklist[key]);
      box.addEventListener("change", () => {
        state.checklist[key] = box.checked;
        saveJSON(STORAGE_KEYS.checklist, state.checklist);
      });
    });
  }

  // ========================================================================
  // Disposal Guide (Categories, Search, Filter, Detail Modal)
  // ========================================================================

  function renderCategoryOverview() {
    const grid = document.getElementById("category-overview-grid");
    const pills = document.getElementById("category-filter-pills");

    if (grid) {
      grid.innerHTML = data.wasteCategories
        .map((cat) => {
          const isSelected = state.activeCategoryId === cat.id;
          return `
            <article
              class="category-card ${isSelected ? "is-selected" : ""}"
              style="border-top-color:${escapeHTML(cat.color)}"
              data-select-category="${escapeHTML(cat.id)}"
              tabindex="0"
              role="button"
              aria-pressed="${isSelected}"
            >
              <div class="category-card__top">
                <span class="category-card__bin" style="background:${escapeHTML(cat.bgColor)};color:${escapeHTML(cat.color)}">
                  ${escapeHTML(cat.binLabel)}
                </span>
              </div>
              <h3>${escapeHTML(cat.name)}</h3>
              <p>${escapeHTML(cat.summary)}</p>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll("[data-select-category]").forEach((card) => {
        const handler = () => {
          const id = card.getAttribute("data-select-category");
          state.activeCategoryId = state.activeCategoryId === id ? "all" : id;
          renderCategoryOverview();
          renderFilterPills();
          renderWasteItems();
        };
        card.addEventListener("click", handler);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handler();
          }
        });
      });
    }

    renderFilterPills();
  }

  function renderFilterPills() {
    const pills = document.getElementById("category-filter-pills");
    if (!pills) return;

    const allButton = `
      <button type="button" class="filter-pill ${state.activeCategoryId === "all" ? "is-active" : ""}" data-pill-cat="all">
        All Waste Types (${data.wasteItems.length})
      </button>
    `;

    const catButtons = data.wasteCategories
      .map((cat) => {
        const count = data.wasteItems.filter((item) => item.categoryId === cat.id).length;
        return `
          <button
            type="button"
            class="filter-pill ${state.activeCategoryId === cat.id ? "is-active" : ""}"
            data-pill-cat="${escapeHTML(cat.id)}"
          >
            ${escapeHTML(cat.name)} (${count})
          </button>
        `;
      })
      .join("");

    pills.innerHTML = allButton + catButtons;
    pills.querySelectorAll("[data-pill-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategoryId = btn.getAttribute("data-pill-cat");
        renderCategoryOverview();
        renderFilterPills();
        renderWasteItems();
      });
    });
  }

  function renderWasteItems() {
    const grid = document.getElementById("waste-items-grid");
    const emptyState = document.getElementById("waste-empty-state");
    if (!grid) return;

    const query = state.wasteSearchQuery.trim().toLowerCase();

    const filtered = data.wasteItems.filter((item) => {
      const catMatch =
        state.activeCategoryId === "all" || item.categoryId === state.activeCategoryId;
      if (!catMatch) return false;
      if (!query) return true;

      const haystack = [
        item.name,
        item.binInstruction,
        item.shortTip,
        ...(item.keywords || [])
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;

    grid.innerHTML = filtered
      .map((item) => {
        const cat = getCategory(item.categoryId);
        return `
          <article class="waste-card">
            <div>
              <div class="waste-card__head">
                <span class="category-pill" style="background:${escapeHTML(cat.bgColor)};color:${escapeHTML(cat.color)}">
                  ${escapeHTML(cat.binLabel)}
                </span>
              </div>
              <h3>${escapeHTML(item.name)}</h3>
              <p>${escapeHTML(item.shortTip)}</p>
            </div>
            <div>
              <div class="waste-card__bin-note">
                Drop-off: ${escapeHTML(item.binInstruction)}
              </div>
              <div class="waste-card__footer" style="margin-top:10px;">
                <button type="button" class="btn btn-secondary btn-sm" data-open-item="${escapeHTML(item.id)}">
                  Step-by-Step Guide
                </button>
                ${
                  item.categoryId === "ewaste" ||
                  item.categoryId === "hazardous" ||
                  item.categoryId === "cd"
                    ? `<button type="button" class="btn btn-ghost btn-sm" data-book-item="${escapeHTML(item.name)}">Book Pickup</button>`
                    : ""
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openDisposalModal(btn.getAttribute("data-open-item"));
      });
    });

    grid.querySelectorAll("[data-book-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pickupSection = document.getElementById("request-pickup");
        activateCollectionTab("pickup");
        if (pickupSection) pickupSection.scrollIntoView({ behavior: "smooth" });
        showToast("Fill in your details below to book a special pickup.");
      });
    });
  }

  function openDisposalModal(itemId) {
    const item = data.wasteItems.find((i) => i.id === itemId);
    if (!item) return;
    const cat = getCategory(item.categoryId);

    const backdrop = document.getElementById("disposal-modal-backdrop");
    const catBadge = document.getElementById("modal-item-category");
    const title = document.getElementById("modal-item-title");
    const body = document.getElementById("modal-item-body");

    if (catBadge) {
      catBadge.textContent = `${cat.name} • ${cat.binLabel}`;
      catBadge.style.background = cat.bgColor;
      catBadge.style.color = cat.color;
    }
    if (title) title.textContent = item.name;

    if (body) {
      body.innerHTML = `
        <div class="modal-block">
          <h4>Where It Goes</h4>
          <p><strong>${escapeHTML(item.binInstruction)}</strong></p>
        </div>
        <div class="modal-block">
          <h4>Responsible Disposal Steps</h4>
          <ul>
            ${item.steps.map((s) => `<li>${escapeHTML(s)}</li>`).join("")}
          </ul>
        </div>
        <div class="modal-block" style="background:#fef2f2;">
          <h4>What to Avoid</h4>
          <ul>
            ${item.avoid.map((a) => `<li>${escapeHTML(a)}</li>`).join("")}
          </ul>
        </div>
        <div class="modal-block" style="background:#f0fdf4;">
          <h4>Environmental &amp; Civic Impact</h4>
          <p>${escapeHTML(item.impact)}</p>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary" data-modal-contact>Need Authority Help?</button>
          <button type="button" class="btn btn-primary" id="modal-done-btn">Got It</button>
        </div>
      `;

      const doneBtn = document.getElementById("modal-done-btn");
      if (doneBtn) doneBtn.addEventListener("click", closeDisposalModal);

      const helpBtn = body.querySelector("[data-modal-contact]");
      if (helpBtn) {
        helpBtn.addEventListener("click", () => {
          closeDisposalModal();
          openContactDrawer();
        });
      }
    }

    if (backdrop) backdrop.hidden = false;
  }

  function closeDisposalModal() {
    const backdrop = document.getElementById("disposal-modal-backdrop");
    if (backdrop) backdrop.hidden = true;
  }

  // ========================================================================
  // Sanitation Authorities Directory & Contact Drawer
  // ========================================================================

  function renderAuthorities() {
    const grid = document.getElementById("authorities-grid");
    if (!grid) return;

    const wardFilter = state.authorityWardFilter;
    const query = state.authoritySearchQuery.trim().toLowerCase();

    const matches = data.authorities.filter((auth) => {
      const wardMatch =
        wardFilter === "all" || auth.wardId === wardFilter || auth.wardId === "all";
      if (!wardMatch) return false;
      if (!query) return true;

      const text = `${auth.name} ${auth.role} ${auth.department} ${auth.wardLabel}`.toLowerCase();
      return text.includes(query);
    });

    if (matches.length === 0) {
      grid.innerHTML = `
        <div class="card" style="grid-column:1 / -1;text-align:center;">
          <h3>No matching officer found</h3>
          <p class="muted">Reset the ward filter or use the 24x7 Control Room helpline (1800-11-3600).</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = matches
      .map((auth) => {
        const waText = encodeURIComponent(
          `Hello ${auth.name}, I am contacting from ${auth.wardLabel} regarding a local sanitation matter via Project Swachh.`
        );
        const mailSubject = encodeURIComponent(`Sanitation Support - ${auth.wardLabel}`);
        return `
          <article class="authority-card">
            <span class="authority-card__role">${escapeHTML(auth.role)}</span>
            <h3>${escapeHTML(auth.name)}</h3>
            <div class="authority-card__meta">
              <span><strong>Dept:</strong> ${escapeHTML(auth.department)}</span>
              <span><strong>Area:</strong> ${escapeHTML(auth.wardLabel)}</span>
              <span><strong>Phone:</strong> ${escapeHTML(auth.displayPhone)}</span>
              <span><strong>Hours:</strong> ${escapeHTML(auth.hours)}</span>
            </div>
            <div class="authority-card__actions">
              <a href="tel:${escapeHTML(auth.phone)}" class="btn btn-primary btn-sm">Call Now</a>
              <a
                href="https://wa.me/${escapeHTML(auth.whatsapp)}?text=${waText}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary btn-sm"
              >WhatsApp</a>
              <a href="mailto:${escapeHTML(auth.email)}?subject=${mailSubject}" class="btn btn-ghost btn-sm">Email</a>
              <button type="button" class="btn btn-ghost btn-sm" data-copy-text="${escapeHTML(auth.displayPhone)}">
                Copy No.
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function getOfficersForWard(wardId) {
    return data.authorities.filter(
      (a) => a.wardId === wardId || a.wardId === "all"
    );
  }

  function renderDrawerOfficers() {
    const container = document.getElementById("drawer-ward-officers");
    if (!container) return;

    const ward = getWard(state.activeWardId);
    const officers = getOfficersForWard(state.activeWardId);

    container.innerHTML = officers
      .map((off) => {
        const waMsg = encodeURIComponent(
          `Hello ${off.name}, reaching out regarding sanitation in ${ward.name}.`
        );
        return `
          <div class="drawer-officer-card">
            <div>
              <span class="authority-card__role">${escapeHTML(off.role)}</span>
              <div><strong>${escapeHTML(off.name)}</strong> &bull; <small class="muted">${escapeHTML(off.displayPhone)}</small></div>
              <small class="muted">${escapeHTML(off.department)}</small>
            </div>
            <div class="drawer-officer-actions">
              <a href="tel:${escapeHTML(off.phone)}" class="btn btn-primary btn-sm">Call</a>
              <a
                href="https://wa.me/${escapeHTML(off.whatsapp)}?text=${waMsg}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary btn-sm"
              >WhatsApp</a>
              <a href="mailto:${escapeHTML(off.email)}" class="btn btn-ghost btn-sm">Email</a>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function openContactDrawer() {
    const backdrop = document.getElementById("contact-drawer-backdrop");
    const drawer = document.getElementById("contact-drawer");
    if (backdrop) backdrop.hidden = false;
    if (drawer) drawer.hidden = false;
    renderDrawerOfficers();
  }

  function closeContactDrawer() {
    const backdrop = document.getElementById("contact-drawer-backdrop");
    const drawer = document.getElementById("contact-drawer");
    if (backdrop) backdrop.hidden = true;
    if (drawer) drawer.hidden = true;
  }

  // ========================================================================
  // Forms & Citizen Tickets Tracker
  // ========================================================================

  function activateCollectionTab(tabName) {
    const tabPickup = document.getElementById("tab-pickup");
    const tabReport = document.getElementById("tab-report");
    const formPickup = document.getElementById("pickup-form");
    const formReport = document.getElementById("report-issue");

    const isPickup = tabName === "pickup";
    if (tabPickup) {
      tabPickup.classList.toggle("is-active", isPickup);
      tabPickup.setAttribute("aria-selected", String(isPickup));
    }
    if (tabReport) {
      tabReport.classList.toggle("is-active", !isPickup);
      tabReport.setAttribute("aria-selected", String(!isPickup));
    }
    if (formPickup) formPickup.hidden = !isPickup;
    if (formReport) formReport.hidden = isPickup;
  }

  function generateTicketId(prefix) {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `${prefix}-${new Date().getFullYear()}-${num}`;
  }

  function renderTickets() {
    const list = document.getElementById("tickets-list");
    const countBadge = document.getElementById("nav-ticket-count");
    const openCount = state.tickets.filter((t) => t.status !== "Resolved").length;

    if (countBadge) countBadge.textContent = String(openCount);
    if (!list) return;

    if (state.tickets.length === 0) {
      list.innerHTML = `
        <div class="card empty-state">
          <h3>No active requests or sanitation reports yet</h3>
          <p class="muted">Schedule a special pickup or submit a missed-collection report above to generate a tracked authority ticket.</p>
        </div>
      `;
      return;
    }

    list.innerHTML = state.tickets
      .map((ticket) => {
        const isResolved = ticket.status === "Resolved";
        const ward = getWard(ticket.wardId);
        const primaryOfficer =
          data.authorities.find((a) => a.wardId === ticket.wardId) ||
          data.authorities[0];

        const summaryText =
          `Ticket ${ticket.id} (${ticket.kind}) | Ward: ${ward.name} | ` +
          `Subject: ${ticket.title} | Location: ${ticket.location} | Details: ${ticket.details}`;

        const waUrl = `https://wa.me/${primaryOfficer.whatsapp}?text=${encodeURIComponent(summaryText)}`;
        const mailUrl = `mailto:${primaryOfficer.email}?subject=${encodeURIComponent(
          `[${ticket.id}] ${ticket.title}`
        )}&body=${encodeURIComponent(summaryText)}`;

        return `
          <article class="ticket-card">
            <div style="flex:1;min-width:240px;">
              <div style="margin-bottom:8px;">
                <span class="ticket-card__id">${escapeHTML(ticket.id)}</span>
                <span class="ticket-status ${isResolved ? "ticket-status--resolved" : "ticket-status--open"}">
                  ${escapeHTML(ticket.status)}
                </span>
              </div>
              <h3 style="font-size:1.03rem;margin-bottom:4px;">${escapeHTML(ticket.title)}</h3>
              <p class="muted" style="font-size:0.86rem;">
                <strong>${escapeHTML(ward.name)}</strong> &bull; ${escapeHTML(ticket.location)} &bull; Created ${escapeHTML(ticket.createdAt)}
              </p>
              <p style="font-size:0.88rem;margin-top:6px;">${escapeHTML(ticket.details)}</p>
              <p class="muted" style="font-size:0.8rem;margin-top:6px;">
                Assigned Officer: <strong>${escapeHTML(primaryOfficer.name)}</strong> (${escapeHTML(primaryOfficer.displayPhone)})
              </p>
            </div>
            <div class="ticket-card__actions">
              <a href="${escapeHTML(waUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                Escalate via WhatsApp
              </a>
              <a href="${escapeHTML(mailUrl)}" class="btn btn-secondary btn-sm">Email Officer</a>
              <button type="button" class="btn btn-ghost btn-sm" data-copy-ticket="${escapeHTML(summaryText)}">
                Copy Summary
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-toggle-ticket="${escapeHTML(ticket.id)}">
                ${isResolved ? "Reopen" : "Mark Resolved"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    list.querySelectorAll("[data-copy-ticket]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyToClipboard(btn.getAttribute("data-copy-ticket"), "Ticket summary copied!");
      });
    });

    list.querySelectorAll("[data-toggle-ticket]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-ticket");
        const ticket = state.tickets.find((t) => t.id === id);
        if (!ticket) return;
        ticket.status = ticket.status === "Resolved" ? "Submitted to Ward Desk" : "Resolved";
        saveJSON(STORAGE_KEYS.tickets, state.tickets);
        renderTickets();
        showToast(`Ticket ${id} marked as ${ticket.status}.`);
      });
    });
  }

  function initForms() {
    const tabPickup = document.getElementById("tab-pickup");
    const tabReport = document.getElementById("tab-report");
    if (tabPickup) tabPickup.addEventListener("click", () => activateCollectionTab("pickup"));
    if (tabReport) tabReport.addEventListener("click", () => activateCollectionTab("report"));

    // Default preferred date to tomorrow
    const dateInput = document.getElementById("pickup-date");
    if (dateInput) {
      const tomorrow = new Date(Date.now() + 86400000);
      dateInput.value = tomorrow.toISOString().split("T")[0];
      dateInput.min = new Date().toISOString().split("T")[0];
    }

    const pickupForm = document.getElementById("pickup-form");
    if (pickupForm) {
      pickupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("pickup-name").value.trim();
        const phone = document.getElementById("pickup-phone").value.trim();
        const wardId = document.getElementById("pickup-ward").value;
        const type = document.getElementById("pickup-type").value;
        const date = document.getElementById("pickup-date").value;
        const slot = document.getElementById("pickup-slot").value;
        const address = document.getElementById("pickup-address").value.trim();

        const ticket = {
          id: generateTicketId("PKP"),
          kind: "Pickup Request",
          wardId,
          title: `${type} Pickup`,
          location: address,
          details: `Requested by ${name} (${phone}) for ${date}, ${slot}.`,
          status: "Scheduled",
          createdAt: new Date().toLocaleDateString()
        };

        state.tickets.unshift(ticket);
        saveJSON(STORAGE_KEYS.tickets, state.tickets);
        renderTickets();
        pickupForm.reset();
        if (dateInput) dateInput.value = new Date(Date.now() + 86400000).toISOString().split("T")[0];
        document.getElementById("pickup-ward").value = state.activeWardId;
        showToast(`Pickup scheduled! Ticket ID: ${ticket.id}`);
        document.getElementById("my-tickets").scrollIntoView({ behavior: "smooth" });
      });
    }

    const issueForm = document.getElementById("report-issue");
    if (issueForm) {
      issueForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const category = document.getElementById("issue-category").value;
        const urgency = document.getElementById("issue-urgency").value;
        const wardId = document.getElementById("issue-ward").value;
        const contact = document.getElementById("issue-contact").value.trim();
        const location = document.getElementById("issue-location").value.trim();
        const details = document.getElementById("issue-details").value.trim();

        const ticket = {
          id: generateTicketId("SWC"),
          kind: "Sanitation Complaint",
          wardId,
          title: `${category} (${urgency})`,
          location,
          details: `${details} — Reported by ${contact}`,
          status: "Submitted to Ward Desk",
          createdAt: new Date().toLocaleDateString()
        };

        state.tickets.unshift(ticket);
        saveJSON(STORAGE_KEYS.tickets, state.tickets);
        renderTickets();
        issueForm.reset();
        document.getElementById("issue-ward").value = state.activeWardId;
        showToast(`Report logged! Ticket ID: ${ticket.id}`);
        document.getElementById("my-tickets").scrollIntoView({ behavior: "smooth" });
      });
    }

    const clearResolvedBtn = document.getElementById("clear-resolved-btn");
    if (clearResolvedBtn) {
      clearResolvedBtn.addEventListener("click", () => {
        const before = state.tickets.length;
        state.tickets = state.tickets.filter((t) => t.status !== "Resolved");
        if (state.tickets.length === before) {
          showToast("No resolved tickets to clear.");
          return;
        }
        saveJSON(STORAGE_KEYS.tickets, state.tickets);
        renderTickets();
        showToast("Cleared resolved tickets.");
      });
    }

    // Drawer Direct Message Composer
    const dmForm = document.getElementById("drawer-direct-msg-form");
    if (dmForm) {
      dmForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const submitter = e.submitter;
        const channel = submitter ? submitter.getAttribute("data-channel") : "whatsapp";
        const ward = getWard(state.activeWardId);
        const officer =
          data.authorities.find((a) => a.wardId === state.activeWardId) ||
          data.authorities[0];

        const subject = document.getElementById("dm-subject").value;
        const location = document.getElementById("dm-location").value.trim();
        const message = document.getElementById("dm-message").value.trim();

        const composed =
          `[Project Swachh - ${ward.name}]\n` +
          `Subject: ${subject}\n` +
          `Location: ${location}\n` +
          `Details: ${message}`;

        if (channel === "email") {
          window.location.href = `mailto:${officer.email}?subject=${encodeURIComponent(
            `${subject} - ${ward.name}`
          )}&body=${encodeURIComponent(composed)}`;
        } else {
          window.open(
            `https://wa.me/${officer.whatsapp}?text=${encodeURIComponent(composed)}`,
            "_blank",
            "noopener,noreferrer"
          );
        }
        showToast(`Opening ${channel === "email" ? "Email" : "WhatsApp"} for ${officer.name}...`);
      });
    }

    const dmCopyBtn = document.getElementById("dm-copy-btn");
    if (dmCopyBtn) {
      dmCopyBtn.addEventListener("click", () => {
        const ward = getWard(state.activeWardId);
        const subject = document.getElementById("dm-subject").value;
        const location = document.getElementById("dm-location").value.trim();
        const message = document.getElementById("dm-message").value.trim();
        const composed =
          `[Project Swachh - ${ward.name}]\nSubject: ${subject}\nLocation: ${location || "N/A"}\nDetails: ${message || "N/A"}`;
        copyToClipboard(composed, "Message copied! You can paste it in SMS or WhatsApp.");
      });
    }
  }

  // ========================================================================
  // Search & Global Event Bindings
  // ========================================================================

  function initSearchAndEvents() {
    const heroForm = document.getElementById("hero-search-form");
    const heroInput = document.getElementById("hero-waste-search");
    const guideInput = document.getElementById("guide-search-input");

    if (heroForm && heroInput) {
      heroForm.addEventListener("submit", (e) => {
        e.preventDefault();
        state.wasteSearchQuery = heroInput.value;
        state.activeCategoryId = "all";
        if (guideInput) guideInput.value = heroInput.value;
        renderCategoryOverview();
        renderWasteItems();
        document.getElementById("disposal-guide").scrollIntoView({ behavior: "smooth" });
      });
    }

    if (guideInput) {
      guideInput.addEventListener("input", () => {
        state.wasteSearchQuery = guideInput.value;
        renderWasteItems();
      });
    }

    document.querySelectorAll("[data-quick-search]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const term = chip.getAttribute("data-quick-search");
        state.wasteSearchQuery = term;
        state.activeCategoryId = "all";
        if (heroInput) heroInput.value = term;
        if (guideInput) guideInput.value = term;
        renderCategoryOverview();
        renderWasteItems();
        document.getElementById("disposal-guide").scrollIntoView({ behavior: "smooth" });
      });
    });

    const authSearch = document.getElementById("authority-search-input");
    if (authSearch) {
      authSearch.addEventListener("input", () => {
        state.authoritySearchQuery = authSearch.value;
        renderAuthorities();
      });
    }

    // Open Contact Drawer triggers
    document.querySelectorAll("[data-open-contact-menu]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mobileNav = document.getElementById("mobile-nav-panel");
        const mobileToggle = document.getElementById("mobile-nav-toggle");
        if (mobileNav && !mobileNav.hidden) {
          mobileNav.hidden = true;
          if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "false");
        }
        openContactDrawer();
      });
    });

    const closeDrawerBtn = document.getElementById("close-contact-drawer");
    const drawerBackdrop = document.getElementById("contact-drawer-backdrop");
    if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeContactDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeContactDrawer);

    // Modal close triggers
    const closeModalBtn = document.getElementById("close-disposal-modal");
    const modalBackdrop = document.getElementById("disposal-modal-backdrop");
    if (closeModalBtn) closeModalBtn.addEventListener("click", closeDisposalModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeDisposalModal();
      });
    }

    // Escape closes drawer/modal
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeContactDrawer();
        closeDisposalModal();
      }
    });

    // Global copy delegation
    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-copy-text]");
      if (target) {
        const text = target.getAttribute("data-copy-text");
        copyToClipboard(text, `Copied ${text}`);
      }
    });

    // Prefill report tab links
    document.querySelectorAll("[data-prefill-issue]").forEach((link) => {
      link.addEventListener("click", () => {
        activateCollectionTab("report");
      });
    });

    // Mobile Nav Toggle
    const mobileToggle = document.getElementById("mobile-nav-toggle");
    const mobilePanel = document.getElementById("mobile-nav-panel");
    if (mobileToggle && mobilePanel) {
      mobileToggle.addEventListener("click", () => {
        const nextHidden = !mobilePanel.hidden;
        mobilePanel.hidden = nextHidden;
        mobileToggle.setAttribute("aria-expanded", String(!nextHidden));
      });
      mobilePanel.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          mobilePanel.hidden = true;
          mobileToggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  // Initialize App
  populateWardSelects();
  renderWardSchedule();
  initReadinessChecklist();
  renderCategoryOverview();
  renderWasteItems();
  renderAuthorities();
  renderTickets();
  initForms();
  initSearchAndEvents();
})();
