const button = document.getElementById("btn");

const colors = ["red", "blue", "green", "yellow", "orange", "purple", "white", "Firebrick", "Darkred", "HotPink", "DeepPink","Coral","LightGoldenrodYellow", "DarkKhaki", "Lime", "MediumSpringGreen", "OliveDrab", "LightSteelBlue", "DarkViolet", "RebeccaPurple", "Cornsilk"];

button.addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * colors.length);
  document.body.style.backgroundColor = colors[randomIndex];
});