window.addEventListener("load", function () {
  console.log("Pagina caricata correttamente!");

  // Parigi - click diretto inline rimosso, ora gestito qui
  document.getElementById("parigi").addEventListener("click", function () {
    alert("Hai cliccato su Parigi!");
  });

  // Tokyo
  const tokyo = document.getElementById("tokyo");
  tokyo.addEventListener("mouseover", () => tokyo.style.backgroundColor = "#f0f0f0");
  tokyo.addEventListener("mouseout", () => tokyo.style.backgroundColor = "white");

  // New York
  document.getElementById("newyork").addEventListener("click", () => {
    alert("Benvenuto a New York!");
  });

  // Roma
  document.getElementById("roma").addEventListener("dblclick", function () {
    this.querySelector("p").innerText = "Hai scoperto un segreto su Roma!";
  });

  // Sydney
  const sydney = document.getElementById("sydney");
  sydney.addEventListener("mouseenter", () => sydney.style.border = "2px solid blue");
  sydney.addEventListener("mouseleave", () => sydney.style.border = "none");

  // Il Cairo
  document.getElementById("cairo").addEventListener("click", function () {
    this.querySelector("h2").innerText = "🌟 Il Cairo 🌟";
  });

  // Londra
  const londra = document.getElementById("londra");
  londra.addEventListener("mouseover", () => {
    londra.querySelector("img").style.transform = "scale(1.1)";
  });
  londra.addEventListener("mouseout", () => {
    londra.querySelector("img").style.transform = "scale(1)";
  });
});