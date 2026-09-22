document.addEventListener("DOMContentLoaded", function() {
    // Skrip interaksi dasar dapat ditambahkan di sini jika dibutuhkan
    console.log("Mulia Jaya Konstruksindo Landing Page Loaded.");
});

  function openLightbox(imageSrc, captionText) {
    const modal = document.getElementById('imageLightbox');
    const modalImg = document.getElementById('lightboxImg');
    const caption = document.getElementById('lightboxCaption');
    
    modal.style.display = "flex";
    modalImg.src = imageSrc;
    caption.textContent = captionText;
    
    // Mencegah scroll pada body saat modal terbuka
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const modal = document.getElementById('imageLightbox');
    modal.style.display = "none";
    
    // Mengembalikan fungsi scroll body
    document.body.style.overflow = "auto";
  }

  // Menutup modal dengan tombol ESC pada keyboard
  document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });