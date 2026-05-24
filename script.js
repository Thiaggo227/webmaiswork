const iconMenu = document.getElementById('iconMenu');
const menu = document.getElementById('menu');
const header = document.querySelector('header');
const body = document.body;

/**
 * Controla o estado do menu (aberto ou fechado)
 * @param {boolean} abrir - Define se o menu deve abrir (true) ou fechar (false)
 */
function controlarMenu(abrir) {
    // Alterna as classes do Menu, Header e Body baseado no parâmetro 'abrir'
    menu.classList.toggle('active', abrir);
    header.classList.toggle('menu-aberto', abrir);
    body.classList.toggle('no-scroll', abrir);

    // Alterna os ícones do Bootstrap (bi-x para aberto, bi-list para fechado)
    if (abrir) {
        iconMenu.classList.replace('bi-list', 'bi-x');
    } else {
        iconMenu.classList.replace('bi-x', 'bi-list');
    }
}

// Evento de clique no ícone do menu (Hambúrguer / X)
iconMenu.addEventListener('click', (event) => {
    event.stopPropagation(); // Evita que o clique propague para o 'document'
    const menuEstaAberto = menu.classList.contains('active');
    controlarMenu(!menuEstaAberto); // Inverte o estado atual do menu
});

// Evento para fechar o menu ao clicar em qualquer link interno
const menuLinks = document.querySelectorAll('.menu li a');
menuLinks.forEach(link => {
    link.addEventListener('click', () => controlarMenu(false));
});

// Evento para fechar o menu ao clicar em qualquer lugar fora dele
document.addEventListener('click', (event) => {
    const menuEstaAberto = menu.classList.contains('active');
    const clicouForaMenu = !menu.contains(event.target);
    const clicouForaIcone = !iconMenu.contains(event.target);

    // Se o menu estiver aberto e o clique foi fora do menu e do ícone, fecha
    if (menuEstaAberto && clicouForaMenu && clicouForaIcone) {
        controlarMenu(false);
    }
});