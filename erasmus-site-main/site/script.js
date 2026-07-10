document.addEventListener("DOMContentLoaded", () => {
  /* HEADER SCROLL EFFECT */
  const header = document.querySelector(".site-header");

  if (header) {
    const toggleHeaderState = () => {
      header.classList.toggle("scrolled", window.scrollY > 20);
    };

    toggleHeaderState();
    window.addEventListener("scroll", toggleHeaderState, { passive: true });
  }

  /* PHOTO GALLERY FULL SCREEN POPUP */
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("photoLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const closeBtn = document.querySelector(".lightbox-close");
  const prevBtn = document.querySelector(".lightbox-prev");
  const nextBtn = document.querySelector(".lightbox-next");

  if (!galleryItems.length || !lightbox || !lightboxImage || !lightboxCounter) {
    return;
  }

  const photos = Array.from(galleryItems).map((item) => {
    const img = item.querySelector("img");
    return {
      src: img.getAttribute("src"),
      alt: img.getAttribute("alt") || "Project photo"
    };
  });

  let currentIndex = 0;
  let wheelLocked = false;
  let touchStartX = 0;
  let touchEndX = 0;

  function updateLightbox() {
    lightboxImage.src = photos[currentIndex].src;
    lightboxImage.alt = photos[currentIndex].alt;
    lightboxCounter.textContent = `${currentIndex + 1} / ${photos.length}`;
  }

  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showNextPhoto() {
    currentIndex = (currentIndex + 1) % photos.length;
    updateLightbox();
  }

  function showPrevPhoto() {
    currentIndex = (currentIndex - 1 + photos.length) % photos.length;
    updateLightbox();
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index));
  });

  closeBtn?.addEventListener("click", closeLightbox);
  nextBtn?.addEventListener("click", showNextPhoto);
  prevBtn?.addEventListener("click", showPrevPhoto);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowRight") {
      showNextPhoto();
    }

    if (event.key === "ArrowLeft") {
      showPrevPhoto();
    }
  });

  lightbox.addEventListener(
    "wheel",
    (event) => {
      if (!lightbox.classList.contains("open")) return;
      event.preventDefault();

      if (wheelLocked) return;
      wheelLocked = true;

      if (event.deltaY > 0 || event.deltaX > 0) {
        showNextPhoto();
      } else {
        showPrevPhoto();
      }

      setTimeout(() => {
        wheelLocked = false;
      }, 500);
    },
    { passive: false }
  );

  lightbox.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
  });

  lightbox.addEventListener("touchend", (event) => {
    touchEndX = event.changedTouches[0].screenX;
    const swipeDistance = touchEndX - touchStartX;

    if (Math.abs(swipeDistance) < 50) return;
    if (swipeDistance < 0) {
      showNextPhoto();
    } else {
      showPrevPhoto();
    }
  });
});