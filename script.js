
const cover = document.getElementById('cover');
const content = document.getElementById('content');
const music = document.getElementById('music');

cover.addEventListener('click', () => {
  cover.style.opacity = 0;
  setTimeout(() => {
    cover.style.display = 'none';
    content.classList.remove('hidden');
    music.play();
  }, 600);
});
