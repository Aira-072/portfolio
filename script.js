console.log("Portfolio PWA running with images!");

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".project-card img");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      alert("You clicked on: " + card.alt);
    });
  });
});
