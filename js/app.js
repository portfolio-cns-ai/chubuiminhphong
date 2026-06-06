const lineup = document.querySelector("[data-lineup]");
const actList = document.querySelector("[data-act-list]");
const reflectionGrid = document.querySelector("[data-reflections]");
const modal = document.querySelector("[data-act-modal]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalMeta = document.querySelector("[data-modal-meta]");
const modalSource = document.querySelector("[data-modal-source]");
const modalContent = document.querySelector("[data-modal-content]");
const modalFrame = document.querySelector("[data-modal-frame]");
const modalPdf = document.querySelector("[data-modal-pdf]");
const modalClose = document.querySelector("[data-modal-close]");

function renderLineup() {
  portfolio.acts.forEach((act) => {
    const item = document.createElement("li");
    item.className = act.featured ? "is-featured" : "";
    item.innerHTML = `
      <a href="#act-${act.code}">
        <span>ACT ${act.code}</span>
        <strong>${act.focus}</strong>
      </a>
    `;
    lineup.appendChild(item);
  });
}

function renderActs() {
  portfolio.acts.forEach((act) => {
    const article = document.createElement("article");
    article.className = `act-card${act.featured ? " act-featured" : ""}`;
    article.id = `act-${act.code}`;

    const tags = act.tags.map((tag) => `<span>${tag}</span>`).join("");
    article.innerHTML = `
      <div class="act-number">
        <span>ACT</span>
        <strong>${act.code}</strong>
      </div>
      <div class="act-copy">
        <p>${act.focus}</p>
        <h3>${act.title}</h3>
        <p class="act-excerpt">${act.excerpt}</p>
        <div class="act-tags">${tags}</div>
      </div>
      <div class="act-actions">
        <button class="button button-primary" type="button" data-open-act="${act.code}">Xem production note</button>
        <a class="button button-secondary" href="${act.pdf}" target="_blank" rel="noopener">Mở PDF</a>
      </div>
    `;
    actList.appendChild(article);
  });
}

function renderReflections() {
  portfolio.reflections.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "reflection-card";
    card.innerHTML = `
      <span>${String(index + 1).padStart(2, "0")}</span>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    `;
    reflectionGrid.appendChild(card);
  });
}

function openAct(code) {
  const act = portfolio.acts.find((item) => item.code === code);
  if (!act) return;

  modalTitle.textContent = `ACT ${act.code}: ${act.title}`;
  modalMeta.textContent = `${act.focus} / ${portfolio.student.major}`;
  modalSource.textContent = act.sourceFile;
  modalFrame.src = act.pdf;
  modalPdf.href = act.pdf;
  modalContent.replaceChildren();

  Object.entries(act.sections).forEach(([heading, body]) => {
    const section = document.createElement("section");
    section.className = "note-section";
    section.innerHTML = `<h3>${heading}</h3><p>${body}</p>`;
    modalContent.appendChild(section);
  });

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
}

function closeAct() {
  modalFrame.removeAttribute("src");
  if (typeof modal.close === "function") {
    modal.close();
  } else {
    modal.removeAttribute("open");
  }
}

renderLineup();
renderActs();
renderReflections();

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-open-act]");
  if (trigger) {
    openAct(trigger.dataset.openAct);
    return;
  }

  const link = event.target.closest("a[href^='#']");
  if (!link) return;

  const target = document.querySelector(link.getAttribute("href"));
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
});

modalClose.addEventListener("click", closeAct);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeAct();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.open) closeAct();
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll("[data-reveal]").forEach((item) => observer.observe(item));
} else {
  document.querySelectorAll("[data-reveal]").forEach((item) => item.classList.add("is-visible"));
}
