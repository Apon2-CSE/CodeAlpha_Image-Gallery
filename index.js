// Lightbox
const galleryImages = document.querySelectorAll(".gallery .image img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

galleryImages.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    showLightbox();
  });
});

function showLightbox() {
  lightbox.style.display = "flex";
  lightboxImg.src = galleryImages[currentIndex].src;
}

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  showLightbox();
});

prevBtn.addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  showLightbox();
});

// Filters
const filterBtns = document.querySelectorAll(".filter-buttons button");
const images = document.querySelectorAll(".gallery .image");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelector(".filter-buttons .active")
      .classList.remove("active");
    btn.classList.add("active");
    const filter = btn.getAttribute("data-filter");

    images.forEach((image) => {
      if (filter === "all" || image.classList.contains(filter)) {
        image.style.display = "block";
      } else {
        image.style.display = "none";
      }
    });
  });
});
