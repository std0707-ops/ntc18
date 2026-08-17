const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '關閉' : '選單';
});

navigation?.addEventListener('click', (event) => {
  if (!(event.target instanceof HTMLAnchorElement)) return;
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) menuButton.textContent = '選單';
});

const actionButtons = [...document.querySelectorAll('.action-options button')];
const progressNumber = document.querySelector('.progress strong');

function updateProgress() {
  const count = actionButtons.filter((button) => button.getAttribute('aria-pressed') === 'true').length;
  if (progressNumber) progressNumber.textContent = String(count);
}

actionButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!selected));
    updateProgress();
  });
});
