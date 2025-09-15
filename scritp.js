
const images = [
  'dino.jpeg',
  'jordans.jpeg',
  'gato1.jpeg',
  'yamy.jpeg',
  'trofeo.jpeg'
];

const currentImage = document.getElementById('currentImage');
const thumbnailsContainer = document.getElementById('thumbnails');
let currentIndex = 0;


images.forEach((src, index) => {
  const thumb = document.createElement('img');
  thumb.src = src;
  thumb.classList.add('thumbnail');
  if (index === 0) thumb.classList.add('active');
  thumb.addEventListener('click', () => {
    currentIndex = index;
    updateImage();
  });
  thumbnailsContainer.appendChild(thumb);
});

function updateImage() {
  currentImage.src = images[currentIndex];

  const thumbs = document.querySelectorAll('.thumbnails img');
  thumbs.forEach(img => img.classList.remove('active'));
  thumbs[currentIndex].classList.add('active');
}


document.getElementById('prevBtn').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
});

document.getElementById('nextBtn').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
});
