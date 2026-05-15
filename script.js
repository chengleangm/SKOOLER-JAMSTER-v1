// ===============================
// SKOOLER JAMSTER SCRIPT
// ===============================

// Tabs active state
const tabButtons = document.querySelectorAll(".tabs button");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
  });
});

// Newsletter form
const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const input = form.querySelector("input");

    if (!input || input.value.trim() === "") {
      alert("Please enter your email.");
      return;
    }

    alert("Thank you for subscribing to SKOOLER JAMSTER.");
    input.value = "";
  });
}

// ===============================
// IMAGE SCROLL COLOR REVEAL
// ===============================

const allImages = document.querySelectorAll("img");

// Start ALL images black & white
allImages.forEach((img) => {
  img.classList.remove("color-active");
});

function revealImagesOnScroll() {
  // Only mobile/tablet
  if (window.innerWidth > 1024) return;

  const triggerPoint = window.innerHeight * 0.5;

  allImages.forEach((img) => {
    const rect = img.getBoundingClientRect();

    // image center
    const imageCenter = rect.top + rect.height / 2;

    // image visible
    const isVisible =
      rect.top < window.innerHeight &&
      rect.bottom > 0;

    // image near screen center
    const isActive =
      Math.abs(imageCenter - triggerPoint) < rect.height * 0.4;

    if (isVisible && isActive) {
      img.classList.add("color-active");
    } else {
      img.classList.remove("color-active");
    }
  });
}

// LIVE update every frame
function animationLoop() {
  revealImagesOnScroll();
  requestAnimationFrame(animationLoop);
}

animationLoop();