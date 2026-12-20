// Getting elements using getElementById and querySelector
const getStartedBtn = document.getElementById("get-started-btn");
const paragraph = document.getElementById("preview-paragraph");
const styleStatus = document.querySelector("#style-status");

const oceanBtn = document.getElementById("btn-ocean");
const forestBtn = document.getElementById("btn-forest");
const amberBtn = document.getElementById("btn-amber");
const midnightBtn = document.getElementById("btn-midnight");
const allColorButtons = document.querySelectorAll(".color-btn");

const toggleImageBtn = document.getElementById("toggle-image-btn");
const showcaseImage = document.getElementById("showcase-image");
const hiddenPlaceholder = document.getElementById("hidden-placeholder");
const resetBtn = document.getElementById("reset-btn");

// Original default styles
const originalBackground = "#FFFFFF";
const originalTextColor = "#0F172A";
const originalFontSize = "18px";
let imageVisible = true;

// Helper to apply style.property and update content via textContent / innerHTML
function applyParagraphStyle(bgColor, textColor, fontSize, activeButton) {
  // Changing styles: style.property
  paragraph.style.backgroundColor = bgColor;
  paragraph.style.color = textColor;
  paragraph.style.fontSize = fontSize;

  // Changing content: innerHTML
  styleStatus.innerHTML =
    "Background: <strong>" + bgColor + "</strong> &middot; " +
    "Text Color: <strong>" + textColor + "</strong> &middot; " +
    "Font Size: <strong>" + fontSize + "</strong>";

  allColorButtons.forEach((btn) => btn.classList.remove("active"));
  if (activeButton) {
    activeButton.classList.add("active");
  }
}

// Navigation bar button smooth scroll
getStartedBtn.addEventListener("click", () => {
  document.querySelector("#color-preview").scrollIntoView({ behavior: "smooth" });
});

// Block 1: Color-named buttons changing background color, text color, and font size
oceanBtn.addEventListener("click", () => {
  applyParagraphStyle("#EFF6FF", "#0369A1", "20px", oceanBtn);
});

forestBtn.addEventListener("click", () => {
  applyParagraphStyle("#ECFDF5", "#065F46", "22px", forestBtn);
});

amberBtn.addEventListener("click", () => {
  applyParagraphStyle("#FEF3C7", "#92400E", "24px", amberBtn);
});

midnightBtn.addEventListener("click", () => {
  applyParagraphStyle("#0F172A", "#FFFFFF", "26px", midnightBtn);
});

// Block 2: Show and Hide Image using style.display and textContent
toggleImageBtn.addEventListener("click", () => {
  imageVisible = !imageVisible;

  if (imageVisible) {
    showcaseImage.style.display = "block";
    hiddenPlaceholder.style.display = "none";
    toggleImageBtn.textContent = "Hide Image";
    toggleImageBtn.classList.remove("btn-primary");
    toggleImageBtn.classList.add("btn-dark");
  } else {
    showcaseImage.style.display = "none";
    hiddenPlaceholder.style.display = "flex";
    toggleImageBtn.textContent = "Show Image";
    toggleImageBtn.classList.remove("btn-dark");
    toggleImageBtn.classList.add("btn-primary");
  }
});

// Block 3: Reset Original Styles
resetBtn.addEventListener("click", () => {
  // Reset paragraph backgroundColor, color, and fontSize
  applyParagraphStyle(originalBackground, originalTextColor, originalFontSize, null);

  // Reset image visibility
  imageVisible = true;
  showcaseImage.style.display = "block";
  hiddenPlaceholder.style.display = "none";
  toggleImageBtn.textContent = "Hide Image";
  toggleImageBtn.classList.remove("btn-primary");
  toggleImageBtn.classList.add("btn-dark");
});