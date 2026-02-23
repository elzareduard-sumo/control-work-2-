const seasonsData = {
  winter: {
    months: ["december", "january", "february"],
    image:
      "https://cdn.mos.cms.futurecdn.net/8Zw7hWD5ZaquyftsRbEmof-1200-80.jpg",
  },
  spring: {
    months: ["march", "april", "may"],
    image:
      "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2205854242.jpg?c=16x9&q=h_833,w_1480,c_fill",
  },
  summer: {
    months: ["june", "july", "august"],
    image: "https://miro.medium.com/v2/resize:fit:1400/0*1DtL639ZXJQj8ZDA.jpg",
  },
  autumn: {
    months: ["september", "october", "november"],
    image: "https://mmo.aiircdn.com/454/68d1601ab1f9c.jpeg",
  },
};
const blocks = document.querySelectorAll(".season-btn");
const monthsDisplay = document.querySelector(".months-display");
const body = document.querySelector("body");

blocks.forEach((block) => {
  block.addEventListener("click", () => {
    const season = block.dataset.season;
    const data = seasonsData[season];
    body.style.backgroundImage = `url('${data.image}')`;
    monthsDisplay.innerHTML = "";

    const blockColor = window.getComputedStyle(block).backgroundColor;

    data.months.forEach((month) => {
      const monthDiv = document.createElement("div");
      monthDiv.classList.add("month-block");
      if (month === "august") {
        monthDiv.classList.add("birthday-month");
        monthDiv.textContent = `${month} 10 🍰`;
      } else {
        monthDiv.textContent = month;
      }
      monthDiv.style.backgroundColor = blockColor;
      monthsDisplay.appendChild(monthDiv);
    });
  });
});
