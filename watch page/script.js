document.addEventListener("DOMContentLoaded", function () {
  const productThumbs = document.querySelectorAll(".product-thumb");
  const mainProductImage = document.getElementById("mainProductImage");
  const colorOptions = document.querySelectorAll(".product-color");
  const btnDecrement = document.getElementById("btnDecrement");
  const btnIncrement = document.getElementById("btnIncrement");
  const inputQuantity = document.getElementById("inputQuantity");
  const btnBackToTop = document.getElementById("btnBackToTop");
  const btnFullscreen = document.getElementById("btnFullscreen");

  productThumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      productThumbs.forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");

      const largeSrc = thumb.getAttribute("data-large");
      mainProductImage.src = largeSrc;

      colorOptions.forEach(color => color.classList.remove("active"));
      for (let color of colorOptions) {
        if (color.src === thumb.src) {
          color.classList.add("active");
        }
      }
    });
  });

  colorOptions.forEach((colorImg) => {
    colorImg.addEventListener("click", () => {
      colorOptions.forEach(c => c.classList.remove("active"));
      colorImg.classList.add("active");
      mainProductImage.src = colorImg.src;

      productThumbs.forEach(t => t.classList.remove("active"));
      for (let thumb of productThumbs) {
        if (thumb.src === colorImg.src) {
          thumb.classList.add("active");
        }
      }
    });
  });

  btnIncrement.addEventListener("click", () => {
    let current = parseInt(inputQuantity.value);
    if (!isNaN(current)) {
      inputQuantity.value = current + 1;
    }
  });

  btnDecrement.addEventListener("click", () => {
    let current = parseInt(inputQuantity.value);
    if (!isNaN(current) && current > 1) {
      inputQuantity.value = current - 1;
    }
  });

  
});
