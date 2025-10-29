let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slider-dot');
const totalSlides = slides.length;
let autoPlayInterval;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  slides[index].classList.add('active');
  dots[index].classList.add('active');
  currentSlide = index;
}

function nextSlide() {
  const next = (currentSlide + 1) % totalSlides;
  showSlide(next);
}

function startAutoPlay() {
  autoPlayInterval = setInterval(nextSlide, 5000);
}

function stopAutoPlay() {
  clearInterval(autoPlayInterval);
}

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    stopAutoPlay();
    showSlide(index);
    startAutoPlay();
  });
});

startAutoPlay();

const sliderContainer = document.querySelector('.slider-container');
sliderContainer.addEventListener('mouseenter', stopAutoPlay);
sliderContainer.addEventListener('mouseleave', startAutoPlay);

const searchInput = document.querySelector('input[placeholder="Search for Products..."]');
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    console.log('Search for:', searchInput.value);
  }
});

const menuToggle = document.createElement('button');
menuToggle.className = 'md:hidden fixed bottom-4 right-4 bg-blue-600 text-white p-4 rounded-full shadow-lg z-50';
menuToggle.innerHTML = '<i class="fas fa-bars text-xl"></i>';
document.body.appendChild(menuToggle);

// Back to top button behavior
const backToTopBtn = document.getElementById("backToTopBtn");

function toggleBackToTop() {
  if (window.scrollY > 200) {
    backToTopBtn.classList.remove("hidden");
  } else {
    backToTopBtn.classList.add("hidden");
  }
}

if (backToTopBtn) {
  window.addEventListener("scroll", toggleBackToTop);

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
// --- Trending Products Tabs ---
const tabButtons = document.querySelectorAll('.tab-btn');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // remove active-tab + underline from all
    tabButtons.forEach(b => {
      b.classList.remove('active-tab');
      const underline = b.querySelector('.tab-underline');
      if (underline) underline.remove();
    });

    // add to clicked
    btn.classList.add('active-tab');

    // recreate underline span for the newly active tab
    const underlineEl = document.createElement('span');
    underlineEl.className = 'tab-underline';
    btn.appendChild(underlineEl);

    // TODO: here you can swap products in #product-grid if you want in future
    // e.g. loadFeatured(), loadTopSellers(), etc.
  });
});

  const scrollContainer = document.getElementById('productScroll');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');

  nextBtn.addEventListener('click', () => {
    scrollContainer.scrollBy({ left: 300, behavior: 'smooth' });
  });
  prevBtn.addEventListener('click', () => {
    scrollContainer.scrollBy({ left: -300, behavior: 'smooth' });
  });

