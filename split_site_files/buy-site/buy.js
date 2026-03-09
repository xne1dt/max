const toggleBtn = document.getElementById("toggle-desc");
const wrapper = document.getElementById("desc-wrapper");
const toggleText = document.getElementById("toggle-text");
const toggleIcon = document.getElementById("toggle-icon");

toggleBtn.addEventListener("click", () => {
  const isExpanded = wrapper.classList.toggle("expanded");

  if (isExpanded) {
    wrapper.style.maxHeight = wrapper.scrollHeight + "px";
    toggleText.textContent = "Collapse";
    toggleIcon.classList.replace("fa-chevron-down", "fa-chevron-up");
  } else {
    wrapper.style.maxHeight = "60px";
    toggleText.textContent = "See more";
    toggleIcon.classList.replace("fa-chevron-up", "fa-chevron-down");
  }
});

document.getElementById("open-payment").addEventListener("click", function () {
  window.location.href = "../buy-site-2/choose.html";
});
