// Cards animation on load
window.addEventListener("load", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("show");
    }, index * 200);
  });
});

// Dark Mode Toggle
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
//   themeBtn.textContent = document.body.classList.contains("dark") ? "☀" : "🌙";
const icon= themeBtn.querySelector('i');
if( document.body.classList.contains('dark')){
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
}else{
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
}
});
