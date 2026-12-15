// Menu mobile (hamburger) et sous-menu « Soins » : boutons à déroulement accessibles.
function deroulant(bouton, panneau) {
  const fermer = () => {
    bouton.setAttribute('aria-expanded', 'false');
    panneau.hidden = true;
  };

  bouton.addEventListener('click', () => {
    const ouvert = bouton.getAttribute('aria-expanded') === 'true';
    bouton.setAttribute('aria-expanded', String(!ouvert));
    panneau.hidden = ouvert;
  });

  // Échap referme et rend le focus au bouton
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panneau.hidden) {
      fermer();
      bouton.focus();
    }
  });

  // Clic ailleurs, ou focus sorti du menu : on referme
  document.addEventListener('click', (e) => {
    if (!panneau.hidden && e.target instanceof Node && !bouton.contains(e.target) && !panneau.contains(e.target)) fermer();
  });
  panneau.addEventListener('focusout', (e) => {
    if (e.relatedTarget instanceof Node && !panneau.contains(e.relatedTarget) && e.relatedTarget !== bouton) fermer();
  });
}

const menu = document.querySelector('.menu');
const panel = document.querySelector('#mobile-menu-panel');
if (menu instanceof HTMLButtonElement && panel instanceof HTMLElement) deroulant(menu, panel);

const soins = document.querySelector('.sous-menu-bouton');
const listeSoins = document.querySelector('#sous-menu-soins');
if (soins instanceof HTMLButtonElement && listeSoins instanceof HTMLElement) deroulant(soins, listeSoins);
