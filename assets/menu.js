const appMenu = document.querySelector('.app-menu');
const menuButton = appMenu.querySelector('summary');

appMenu.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;

  appMenu.open = false;
});

document.addEventListener('click', (event) => {
  if (!appMenu.contains(event.target)) appMenu.open = false;
});

appMenu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && appMenu.open) {
    appMenu.open = false;
    menuButton.focus();
  }
});
