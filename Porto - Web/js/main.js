"use strict";
// Ganti dengan nomor WhatsApp kamu dalam format internasional tanpa '+' atau spasi (contoh: 6281234567890)
const WHATSAPP_NUMBER = "6281654964177";
const STORAGE_KEYS = {
    SAVED_PROJECTS: "portfolio_saved_projects_v1",
    CONTACT_DRAFT: "portfolio_contact_draft_v1",
};
const PROJECTS = [
    {
        id: "fullstack-dev-tutor",
        title: "FullstackDevTutor Exercises",
        category: "web",
        categoryLabel: "Web",
        description: "Kumpulan latihan pengembangan web dan implementasi fitur dasar sebagai bahan pembelajaran.",
        stack: ["HTML", "CSS", "Bootstrap", "JavaScript", "TypeScript"],
        repoUrl: "https://github.com/afifsaiyan24/FullstackDevTutor",
    },
    {
        id: "data-analytics-mini-project",
        title: "Data Analytics Basics ",
        category: "data",
        categoryLabel: "Data",
        description: "Projek mini tentang Data Analytics yang dibimbing langsung oleh pihak RevoU.",
        stack: ["JavaScript", "Data Analytics", "Listing"],
        repoUrl: "https://github.com/afifsaiyan24/CodingCamp-24Nov25-mnaufalafif",
    },
    {
        id: "gas-leakage",
        title: "Sistem Pendeteksi Bahaya Kebocoram pada Gas LPG Menggunakan ESP8266 dengan Metode TMR berbasis IoT ",
        category: "tools",
        categoryLabel: "Tools",
        description: "Penerapan sensor MQ2,mikrokontroller esp8266, dan metode TMR (Triple Modular Redudancy) utk mendeteksi kebocoran Gas LPG.",
        stack: ["C++", "Arduino IDE", "TMR"],
        repoUrl: "https://github.com/afifsaiyan24/PendeteksiKebocoranGASLPGmetodeTMR",
    },
];
let activeFilter = "all";
function getElementByIdOrThrow(id) {
    const el = document.getElementById(id);
    if (!el) {
        throw new Error(`Elemen dengan id "${id}" tidak ditemukan.`);
    }
    return el;
}
function loadSavedProjectIds() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.SAVED_PROJECTS);
        if (!raw)
            return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed)
            ? parsed.filter((item) => typeof item === "string")
            : [];
    }
    catch {
        return [];
    }
}
function saveProjectIds(ids) {
    localStorage.setItem(STORAGE_KEYS.SAVED_PROJECTS, JSON.stringify(ids));
}
function toggleSavedProject(projectId) {
    const current = loadSavedProjectIds();
    const exists = current.includes(projectId);
    const updated = exists
        ? current.filter((id) => id !== projectId)
        : [...current, projectId];
    saveProjectIds(updated);
    renderProjects();
}
function getFilteredProjects(savedIds) {
    if (activeFilter === "all") {
        return PROJECTS;
    }
    if (activeFilter === "saved") {
        return PROJECTS.filter((project) => savedIds.includes(project.id));
    }
    return PROJECTS.filter((project) => project.category === activeFilter);
}
function renderProjects() {
    const container = getElementByIdOrThrow("projectsContainer");
    const savedIds = loadSavedProjectIds();
    const filtered = getFilteredProjects(savedIds);
    container.innerHTML = "";
    if (filtered.length === 0) {
        container.innerHTML = `
      <div class="col-12">
        <div class="alert alert-secondary mb-0">
          Belum ada proyek pada filter ini.
        </div>
      </div>
    `;
        return;
    }
    for (const project of filtered) {
        const isSaved = savedIds.includes(project.id);
        const col = document.createElement("div");
        col.className = "col-md-6 col-lg-4";
        const badgesHtml = project.stack
            .map((tech) => `<span class="badge text-bg-light border">${tech}</span>`)
            .join("");
        col.innerHTML = `
      <article class="card h-100 border-0 shadow-sm">
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
            <span class="badge text-bg-secondary">${project.categoryLabel}</span>
            <button
              type="button"
              class="btn btn-sm ${isSaved ? "btn-primary" : "btn-outline-primary"}"
              data-save-id="${project.id}"
            >
              ${isSaved ? "Tersimpan" : "Simpan"}
            </button>
          </div>
          <h3 class="h5 fw-semibold">${project.title}</h3>
          <p class="text-secondary small flex-grow-1">${project.description}</p>
          <div class="d-flex flex-wrap gap-1 mb-3">${badgesHtml}</div>
          <div class="d-flex gap-2 mt-auto">
            <a
              href="${project.repoUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-sm btn-dark"
            >
              Lihat Repo
            </a>
          </div>
        </div>
      </article>
    `;
        const saveBtn = col.querySelector("[data-save-id]");
        if (saveBtn) {
            saveBtn.addEventListener("click", () => toggleSavedProject(project.id));
        }
        container.appendChild(col);
    }
}
function setupProjectFilters() {
    const filterGroup = getElementByIdOrThrow("projectFilters");
    const buttons = filterGroup.querySelectorAll("button[data-filter]");
    for (const button of buttons) {
        button.addEventListener("click", () => {
            const filterValue = button.dataset.filter;
            if (!filterValue)
                return;
            activeFilter = filterValue;
            for (const btn of buttons) {
                btn.classList.remove("btn-dark", "active");
                btn.classList.add("btn-outline-dark");
            }
            button.classList.remove("btn-outline-dark");
            button.classList.add("btn-dark", "active");
            renderProjects();
        });
    }
}
function saveContactDraft(draft) {
    localStorage.setItem(STORAGE_KEYS.CONTACT_DRAFT, JSON.stringify(draft));
}
function loadContactDraft() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.CONTACT_DRAFT);
        if (!raw)
            return null;
        const parsed = JSON.parse(raw);
        if (typeof parsed !== "object" || parsed === null)
            return null;
        const record = parsed;
        return {
            name: typeof record.name === "string" ? record.name : "",
            topic: typeof record.topic === "string" ? record.topic : "",
            message: typeof record.message === "string" ? record.message : "",
        };
    }
    catch {
        return null;
    }
}
function clearContactDraft() {
    localStorage.removeItem(STORAGE_KEYS.CONTACT_DRAFT);
}
function setupContactForm() {
    const form = getElementByIdOrThrow("waContactForm");
    const nameInput = getElementByIdOrThrow("senderName");
    const topicInput = getElementByIdOrThrow("senderTopic");
    const messageInput = getElementByIdOrThrow("senderMessage");
    const draftStatus = getElementByIdOrThrow("draftStatus");
    const clearDraftBtn = getElementByIdOrThrow("clearDraftBtn");
    const savedDraft = loadContactDraft();
    if (savedDraft) {
        nameInput.value = savedDraft.name;
        topicInput.value = savedDraft.topic;
        messageInput.value = savedDraft.message;
        if (savedDraft.name || savedDraft.topic || savedDraft.message) {
            draftStatus.textContent = "Draft sebelumnya dimuat dari Local Storage.";
        }
    }
    const syncDraft = () => {
        saveContactDraft({
            name: nameInput.value,
            topic: topicInput.value,
            message: messageInput.value,
        });
        draftStatus.textContent = "Draft tersimpan otomatis di Local Storage.";
    };
    nameInput.addEventListener("input", syncDraft);
    topicInput.addEventListener("input", syncDraft);
    messageInput.addEventListener("input", syncDraft);
    clearDraftBtn.addEventListener("click", () => {
        clearContactDraft();
        nameInput.value = "";
        topicInput.value = "";
        messageInput.value = "";
        draftStatus.textContent = "Draft dihapus.";
    });
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = nameInput.value.trim();
        const topic = topicInput.value.trim();
        const message = messageInput.value.trim();
        if (!name || !topic || !message) {
            form.classList.add("was-validated");
            draftStatus.textContent = "Lengkapi semua kolom terlebih dahulu sebelum mengirim ke WhatsApp.";
            return;
        }
        const formattedText = [
            `Halo, saya *${name}*.`,
            `*Keperluan:* ${topic}`,
            `*Pesan:*`,
            message,
        ].join("\n");
        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedText)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
    });
}
function setCurrentYear() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}
document.addEventListener("DOMContentLoaded", () => {
    setCurrentYear();
    setupProjectFilters();
    renderProjects();
    setupContactForm();
});
