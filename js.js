// Jeg finder burgerknappen, menuen og headeren i HTML.
const burgerbutton = document.getElementById("burgerbutton");
const navmenu = document.getElementById("navmenu");
const header = document.querySelector(".site-header");

// Jeg samler ændringerne i én funktion.
// isOpen bestemmer, om menuen skal være åben eller lukket.
function setMenuOpen(isOpen) {

  // Jeg viser eller skjuler menuen.
  navmenu.classList.toggle("active", isOpen);

  // Jeg skifter mellem burgerikon og kryds.
  burgerbutton.classList.toggle("active", isOpen);

  // Jeg ændrer headerens baggrund, når menuen er åben.
  header.classList.toggle("menu-open", isOpen);

  // Jeg fortæller skærmlæsere, om menuen er åben.
  burgerbutton.setAttribute("aria-expanded", isOpen);

  // Jeg opdaterer knappens navn for skærmlæsere.
  if (isOpen) {
    burgerbutton.setAttribute("aria-label", "Close menu");
  } else {
    burgerbutton.setAttribute("aria-label", "Open menu");
  }
}

// Jeg åbner eller lukker menuen, når brugeren klikker.
burgerbutton.addEventListener("click", function () {

  // Jeg undersøger, om menuen allerede er åben.
  const isOpen = navmenu.classList.contains("active");

  // Jeg vælger den modsatte tilstand.
// ! betyder "ikke": åben bliver lukket og omvendt.
  setMenuOpen(!isOpen);
});

// Jeg lukker menuen, når brugeren vælger et link.
navmenu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    setMenuOpen(false);
  });
});

// Jeg gør det muligt at lukke menuen med Escape.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && navmenu.classList.contains("active")) {
    setMenuOpen(false);
    burgerbutton.focus();
  }
});

// Jeg finder navigationen.
const stickyHeader = document.querySelector(".site-header");

// Jeg holder øje med navigationens højde.
const headerObserver = new ResizeObserver(function () {

  // Højden bliver gemt som en CSS-variabel for hele siden.
  document.documentElement.style.setProperty(
    "--header-height",
    stickyHeader.offsetHeight + "px"
  );
});

// Jeg starter målingen og opdaterer den, hvis højden ændrer sig.
headerObserver.observe(stickyHeader);





// Køb sektion med vandret karrusel


const productGallery = document.querySelector(".product-gallery");

if (productGallery) {
  const productTrack = productGallery.querySelector(".product-gallery-track");
  const productImages = productTrack.querySelectorAll("img");
  const productCounter = productGallery.querySelector(".product-gallery-counter");
  const previousImageButton = productGallery.querySelector(".product-gallery-prev");
  const nextImageButton = productGallery.querySelector(".product-gallery-next");

  // I JavaScript starter billedrækken ved indeks 0.
  let currentProductImage = 0;

  function moveProductGallery(direction) {
    // Jeg skjuler det tidligere billede for skærmlæsere.
    productImages[currentProductImage].setAttribute("aria-hidden", "true");

    // Resten fra divisionen får rækken til at fortsætte fra sidste til første.
    currentProductImage =
      (currentProductImage + direction + productImages.length) % productImages.length;

    // Hvert billede fylder 100 % af vinduet. Jeg flytter rækken én gang pr. indeks.
    productTrack.style.setProperty("--gallery-offset", `${-100 * currentProductImage}%`);

    // Jeg gør det nye billede tilgængeligt og opdaterer tælleren.
    productImages[currentProductImage].removeAttribute("aria-hidden");
    productCounter.textContent = `Image ${currentProductImage + 1} of ${productImages.length}`;
  }

  previousImageButton.addEventListener("click", function () {
    moveProductGallery(-1);
  });

  nextImageButton.addEventListener("click", function () {
    moveProductGallery(1);
  });
}

// Jeg opdaterer farvenavnet, når brugeren vælger en farvecirkel.
const productColourOptions = document.querySelector(".pulse-product-colours");

if (productColourOptions) {
  const productColourName = productColourOptions.querySelector(".pulse-product-colour-name");

  productColourOptions.addEventListener("change", function (event) {
    productColourName.textContent = event.target.value;
  });
}
