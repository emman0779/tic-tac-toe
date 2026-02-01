const boxes = document.querySelectorAll(".box");
const contents = document.querySelectorAll("p");
const decision = document.querySelector(".decision");
const register = document.querySelectorAll(".player");
const label = document.querySelectorAll("label");
const inpt = document.querySelectorAll("input");
const playerX = document.getElementById("playerX");
const playerO = document.getElementById("playerO");

setTimeout(() => {
  label[0].style.opacity = "1";
  inpt[0].style.opacity = "1";
}, 2000);
setTimeout(() => {
  register[0].style.height = "250px";
  register[1].style.height = "250px";
  register[1].style.display = "none";
  label[0].style.display = "block";
  inpt[0].style.display = "block";
}, 1500);
setTimeout(() => {
  register[0].style.width = "100%";
  register[1].style.width = "100%";
  for (let box of boxes) {
    box.disabled = true;
  }
}, 1000);

let IamX = "";
let IamO = "";

playerX.addEventListener("keypress", (e) => {
  if (e.key == "Enter") {
    IamX = playerX.value;
    label[0].style.display = "none";
    inpt[0].style.display = "none";
    register[0].style.display = "none";
    register[1].style.display = "grid";
    label[1].style.opacity = "1";
    inpt[1].style.opacity = "1";
    label[1].style.display = "block";
    inpt[1].style.display = "block";
  }
});
playerO.addEventListener("keypress", (e) => {
  const regi = document.querySelectorAll(".register");
  if (e.key == "Enter") {
    IamO = playerO.value;
    for (let reg of regi) {
      reg.style.display = "none";
    }
    for (let box of boxes) {
      box.disabled = false;
    }
  }
});

let XnO = "O";
let count = 0;

const scores = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [0, 4, 8],
  [2, 4, 6],
  [2, 5, 8],
  [1, 4, 7],
];

const restart = document.getElementById("restart");

for (let i = 0; i < boxes.length; i++) {
  boxes[i].addEventListener("click", () => {
    count++;
    XnO === "X" ? (XnO = "O") : (XnO = "X");
    contents[i].innerText = XnO;
    boxes[i].disabled = true;
    for (let score of scores) {
      if (
        contents[score[0]].innerText == "X" &&
        contents[score[1]].innerText == "X" &&
        contents[score[2]].innerText == "X"
      ) {
        count++;
        XnO = "X";
        boxes[score[0]].style.background = "green";
        boxes[score[1]].style.background = "green";
        boxes[score[2]].style.background = "green";
        contents[score[0]].style.color = "white";
        contents[score[1]].style.color = "white";
        contents[score[2]].style.color = "white";
        setTimeout(
          () => (boxes[score[0]].style.animation = "zoom 0.7s linear")
        );
        setTimeout(
          () => (boxes[score[1]].style.animation = "zoom 0.7s linear"),
          200
        );
        setTimeout(
          () => (boxes[score[2]].style.animation = "zoom 0.7s linear"),
          400
        );
        setTimeout(() => {
          decision.style.height = "400px";
          decision.innerHTML = `<h1>${IamX} have won!</h1>`;
          restart.style.display = "block";
        }, 1300);
        setTimeout(() => (decision.style.width = "100%"), 600);
        for (let box of boxes) {
          box.disabled = true;
        }
        count = 0;
        restart.addEventListener("click", () => {
          for (let content of contents) {
            content.innerText = "";
          }
          boxes[score[0]].style.background = "white";
          boxes[score[1]].style.background = "white";
          boxes[score[2]].style.background = "white";
          contents[score[0]].style.color = "black";
          contents[score[1]].style.color = "black";
          contents[score[2]].style.color = "black";
          for (let box of boxes) {
            box.disabled = false;
          }
          boxes[score[0]].style.animation = "none";
          boxes[score[1]].style.animation = "none";
          boxes[score[2]].style.animation = "none";
          decision.style.height = "5px";
          decision.style.width = "0";
          decision.innerHTML = "";
          restart.style.display = "none";
        });
      } else if (
        contents[score[0]].innerText == "O" &&
        contents[score[1]].innerText == "O" &&
        contents[score[2]].innerText == "O"
      ) {
        count++;
        XnO = "O";
        boxes[score[0]].style.background = "green";
        boxes[score[1]].style.background = "green";
        boxes[score[2]].style.background = "green";
        contents[score[0]].style.color = "white";
        contents[score[1]].style.color = "white";
        contents[score[2]].style.color = "white";
        setTimeout(
          () => (boxes[score[0]].style.animation = "zoom 0.7s linear")
        );
        setTimeout(
          () => (boxes[score[1]].style.animation = "zoom 0.7s linear"),
          200
        );
        setTimeout(
          () => (boxes[score[2]].style.animation = "zoom 0.7s linear"),
          400
        );
        setTimeout(() => {
          decision.style.height = "400px";
          decision.innerHTML = `<h1>${IamO} have won!</h1>`;
          restart.style.display = "block";
        }, 1300);
        setTimeout(() => (decision.style.width = "100%"), 600);
        for (let box of boxes) {
          box.disabled = true;
        }
        count = 0;
        restart.addEventListener("click", () => {
          for (let content of contents) {
            content.innerText = "";
          }
          boxes[score[0]].style.background = "white";
          boxes[score[1]].style.background = "white";
          boxes[score[2]].style.background = "white";
          contents[score[0]].style.color = "black";
          contents[score[1]].style.color = "black";
          contents[score[2]].style.color = "black";
          for (let box of boxes) {
            box.disabled = false;
          }
          boxes[score[0]].style.animation = "none";
          boxes[score[1]].style.animation = "none";
          boxes[score[2]].style.animation = "none";
          decision.style.height = "5px";
          decision.style.width = "0";
          decision.innerHTML = "";
          restart.style.display = "none";
        });
      }
    }
    if (count === 9) {
      setTimeout(() => alert("It's a tie"), 500);
      for (let content of contents) {
        setTimeout(() => (content.innerText = ""), 500);
      }
      for (let box of boxes) {
        box.disabled = false;
      }
      count = 0;
    }
  });
}
