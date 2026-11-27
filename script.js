
// CONECTA TECH — INTERATIVIDADE

// Menu para celulares
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    navigation.classList.toggle('active');
  });
}

// Pesquisa de profissionais
const searchInput = document.querySelector('#searchInput');
const professionalCards = document.querySelectorAll('.professional');

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const search = searchInput.value.toLowerCase().trim();

    professionalCards.forEach(card => {
      const content = card.textContent.toLowerCase();
      card.style.display = content.includes(search) ? '' : 'none';
    });
  });
}

// Botões de cadastro
document.querySelectorAll('[data-cadastro]').forEach(button => {
  button.addEventListener('click', () => {
    const tipo = button.dataset.cadastro;

    alert(
      `Cadastro de ${tipo} selecionado!\n\n` +
      'A próxima etapa será desenvolver o formulário de cadastro.'
    );
  });
});

// Links de navegação
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    navigation?.classList.remove('active');
  });
});

console.log('Conecta Tech carregado com sucesso!');
