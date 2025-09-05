const winningPatterns = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [1, 4, 7],
  [2, 5, 8],
  [3, 6, 9],
  [1, 5, 9],
  [3, 5, 7],
];
const initialBoxes = {
  1: "",
  2: "",
  3: "",
  4: "",
  5: "",
  6: "",
  7: "",
  8: "",
  9: "",
};
const App = {
  $: {
    menu: document.querySelector(".menu_btn"),
    menuItems: document.querySelector(".items"),
    resetBtn: document.getElementById("reset_btn"),
    newRoundBtn: document.getElementById("new_round_btn"),
    squares: document.querySelectorAll(".square"),
    modal: document.querySelector(".modal"),
    winMsg: document.getElementById("win_msg"),
    playAgain: document.getElementById("play_again"),
    turn: document.querySelector(".turn"),
    p1: document.getElementById("wins1"),
    p2: document.getElementById("wins2"),
    ties: document.getElementById("ties"),
  },
  state: {
    currentPlayer: 1,
    boxes: initialBoxes,
    winMsg: "",
    wins: [0, 0],
    ties: 0,
    boxesFilled: 0,
  },

  init() {
    App.registerEvents();
  },

  checkWin() {
    let win = false;
    winningPatterns.forEach((line) => {
      if (
        App.state.boxes[`${line[0]}`] === App.state.boxes[`${line[1]}`] &&
        App.state.boxes[`${line[1]}`] === App.state.boxes[`${line[2]}`] &&
        App.state.boxes[`${line[0]}`] !== ""
      ) {
        win = true;
      }
    });
    return win;
  },
  resetBoard() {
    App.$.squares.forEach((square) => {
      square.replaceChildren();
    });
    App.state.boxesFilled = 0;
    App.state.boxes = {
      1: "",
      2: "",
      3: "",
      4: "",
      5: "",
      6: "",
      7: "",
      8: "",
      9: "",
    };
  },
  registerEvents() {
    window.addEventListener("click", () => {
      // App.$.menuItems.classList.toggle("hidden");
    });
    App.$.menu.addEventListener("click", (e) => {
      App.$.menuItems.classList.toggle("hidden");
    });

    App.$.resetBtn.addEventListener("click", () => {
      App.resetBoard();
    });

    App.$.newRoundBtn.addEventListener("click", (e) => {
      App.resetBoard();
    });

    App.$.playAgain.addEventListener("click", () => {
      App.resetBoard();
      App.$.modal.classList.toggle("hidden");
    });

    App.$.squares.forEach((square) => {
      // <i class="fa-solid fa-x turquoise"></i>
      square.addEventListener("click", (e) => {
        const currentPlayer = App.state.currentPlayer;
        if (App.state.boxes[square.id] !== "") return;
        const icon = document.createElement("i");
        if (currentPlayer == 1) {
          icon.classList.add("fa-solid", "fa-x", "yellow");
          App.state.boxes[square.id] = "x";
        } else {
          icon.classList.add("fa-solid", "fa-o", "turquoise");
          App.state.boxes[square.id] = "o";
        }
        square.replaceChildren(icon);
        App.state.boxesFilled += 1;

        //Game Won
        if (App.checkWin()) {
          //update no. of wins section
          App.state.wins[App.state.currentPlayer - 1] += 1;
          App.$[`p${currentPlayer}`].innerText = `${
            App.state.wins[App.state.currentPlayer - 1]
          } wins`;

          // pop up play again modal
          App.$.winMsg.innerText = `Player ${App.state.currentPlayer} won!`;
          App.$.modal.classList.toggle("hidden");

          //reset
          App.resetBoard();
          App.state.currentPlayer = 1;
          App.$.turn.innerHTML = `
                      <i class="fa-solid fa-x yellow"></i>
                      <p class="yellow"> Player 1, You're Up </p>
            `;
        }
        // Game Tied
        else if (App.state.boxesFilled === 9) {
          App.$.winMsg.innerText = "Game Tied!";
          App.$.modal.classList.toggle("hidden");
          App.state.ties += 1;
          App.$.ties.innerText = App.state.ties;
          App.resetBoard();
        } else {
          if (currentPlayer == 2) {
            App.state.currentPlayer = 1;
            App.$.turn.innerHTML = `
                      <i class="fa-solid fa-x yellow"></i>
                      <p class="yellow"> Player 1, You're Up </p>
            `;
          } else {
            App.state.currentPlayer = 2;
            App.$.turn.innerHTML = `
              <i class="fa-solid fa-o turquoise"></i>
              <p class = "turquoise">Player 2, You're Up </p>
            `;
          }
        }
      });
    });
  },
};
// console.log(App.$.squares)
window.addEventListener("load", App.init);
