
/* ==========================================
   CONECTA TECH 3.0
   SISTEMA DE INTERATIVIDADE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // 1. MENU RESPONSIVO
  // ==========================================

  const header = document.querySelector(".header");
  const navigation = document.querySelector("nav");

  if (header && navigation) {

    const menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";
    menuButton.type = "button";
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-label", "Abrir menu");
    menuButton.setAttribute("aria-expanded", "false");

    header.insertBefore(menuButton, navigation);

    menuButton.addEventListener("click", () => {

      const opened = navigation.classList.toggle("active");

      menuButton.textContent = opened ? "✕" : "☰";
      menuButton.setAttribute("aria-expanded", String(opened));
      menuButton.setAttribute(
        "aria-label",
        opened ? "Fechar menu" : "Abrir menu"
      );

    });

    navigation.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
      });

    });

  }

  // ==========================================
  // 2. CAMPO DE PESQUISA DE PROFISSIONAIS
  // ==========================================

  const professionalSection = document.querySelector("#profissionais");
  const professionalGrid = document.querySelector(".professional-grid");
  const professionalCards = document.querySelectorAll(".professional");

  if (professionalSection && professionalGrid && professionalCards.length) {

    const searchArea = document.createElement("div");

    searchArea.className = "search-area";

    searchArea.innerHTML = `
      <input
        type="search"
        id="searchInput"
        placeholder="Pesquise por nome, serviço ou cidade..."
        aria-label="Pesquisar profissionais"
      >
      <p id="searchMessage" aria-live="polite">
        Digite para encontrar um profissional.
      </p>
    `;

    professionalGrid.before(searchArea);

    const searchInput = searchArea.querySelector("#searchInput");
    const searchMessage = searchArea.querySelector("#searchMessage");

    searchInput.addEventListener("input", () => {

      const search = searchInput.value
        .toLowerCase()
        .trim();

      let visibleCards = 0;

      professionalCards.forEach(card => {

        const content = card.textContent.toLowerCase();

        const found = content.includes(search);

        card.style.display = found ? "" : "none";

        if (found) {
          visibleCards++;
        }

      });

      if (search === "") {

        searchMessage.textContent =
          "Digite para encontrar um profissional.";

      } else if (visibleCards === 0) {

        searchMessage.textContent =
          "Nenhum profissional encontrado. Tente outra pesquisa.";

      } else {

        searchMessage.textContent =
          `${visibleCards} profissional(is) encontrado(s).`;

      }

    });

  }

  // ==========================================
  // 3. BOTÕES DE CADASTRO
  // ==========================================

  const registerButtons = document.querySelectorAll(
    ".register .btn"
  );

  registerButtons.forEach(button => {

    button.addEventListener("click", event => {

      event.preventDefault();

      const isTechnician =
        button.textContent.toLowerCase().includes("técnico");

      const type = isTechnician ? "técnico" : "cliente";

      showMessage(
        "Área de cadastro",
        `Você escolheu participar como ${type}. A área de cadastro será desenvolvida na próxima etapa do Conecta Tech.`
      );

    });

  });

  // ==========================================
  // 4. BOTÕES DE PERFIL
  // ==========================================

  document.querySelectorAll(".professional .btn").forEach(button => {

    button.addEventListener("click", event => {

      event.preventDefault();

      const card = button.closest(".professional");

      const name = card.querySelector("h3")?.textContent || "Profissional";
      const specialty = card.querySelector("p")?.textContent || "Especialidade";
      const location = card.querySelector(".location")?.textContent || "Localização";
      const rating = card.querySelector(".rating")?.textContent || "Sem avaliação";

      showMessage(
        name,
        `${specialty}\n${location}\n${rating}\n\nEste é um perfil demonstrativo.`
      );

    });

  });

  // ==========================================
  // 5. SISTEMA DE MENSAGENS
  // ==========================================

  function showMessage(title, message) {

    let modal = document.querySelector("#connectaModal");

    if (!modal) {

      modal = document.createElement("div");

      modal.id = "connectaModal";

      modal.innerHTML = `
        <div class="modal-content" role="dialog"
             aria-modal="true" aria-labelledby="modalTitle">
          <button class="modal-close" aria-label="Fechar">×</button>
          <h2 id="modalTitle"></h2>
          <p id="modalMessage"></p>
          <button class="btn modal-confirm">Entendi</button>
        </div>
      `;

      document.body.appendChild(modal);

      modal.querySelector(".modal-close").addEventListener(
        "click",
        closeModal
      );

      modal.querySelector(".modal-confirm").addEventListener(
        "click",
        closeModal
      );

      modal.addEventListener("click", event => {

        if (event.target === modal) {
          closeModal();
        }

      });

      document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
          closeModal();
        }

      });

    }

    modal.querySelector("#modalTitle").textContent = title;
    modal.querySelector("#modalMessage").textContent = message;
    modal.style.display = "flex";

  }

  function closeModal() {

    const modal = document.querySelector("#connectaModal");

    if (modal) {
      modal.style.display = "none";
    }

  }

  // ==========================================
  // 6. ANO AUTOMÁTICO NO RODAPÉ
  // ==========================================

  const footerYear = document.querySelector("footer small");

  if (footerYear) {

    footerYear.textContent =
      `© ${new Date().getFullYear()} Conecta Tech. Projeto demonstrativo.`;

  }

  // ==========================================
  // 7. INICIALIZAÇÃO
  // ==========================================

  console.log("Conecta Tech 3.0 iniciado!");

});
