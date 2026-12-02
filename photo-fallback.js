document.querySelectorAll('.photo-grid img').forEach((image) => {
  const filename = image.getAttribute('src');

  function tryPhotosFolder() {
    if (image.dataset.fallbackAttempted) return;
    image.dataset.fallbackAttempted = 'true';
    image.src = `photos/${filename}`;
  }

  image.addEventListener('error', tryPhotosFolder);
  if (image.complete && image.naturalWidth === 0) tryPhotosFolder();
});

for (let index = 1; index <= 4; index += 1) {
  const filename = `photo-${index}.jpg`;
  const image = new Image();
  image.onerror = () => {
    document.documentElement.style.setProperty(`--photo-${index}`, `url("photos/${filename}")`);
  };
  image.src = filename;
}
