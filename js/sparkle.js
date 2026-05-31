const colors = [
  "#ffb6c1",
  "#cdb4db",
  "#a2d2ff",
  "#ffc8dd",
  "#bde0fe"
];

document.addEventListener("mousemove", (e) => {

    const sparkle = document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.style.left = e.pageX + "px";
    sparkle.style.top = e.pageY + "px";

    const randomColor =
      colors[Math.floor(Math.random() * colors.length)];

    sparkle.style.background = randomColor;

    sparkle.style.boxShadow =
      `0 0 10px ${randomColor},
       0 0 20px ${randomColor}`;

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 700);

});