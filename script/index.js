const App = {
  $: {
    menu: document.querySelector(".menu_btn"),
    menuItems: document.querySelector(".items"),
    resetBtn: document.getElementById("reset_btn"),
    newRoundBtn: document.getElementById("new_round_btn"),
    squares: document.querySelectorAll(".square"),
  },

  init() {
    App.registerEvents();
  },

  registerEvents() {
    App.$.menu.addEventListener("click", (e) => {
      App.$.menuItems.classList.toggle("hidden");
    });

    App.$.resetBtn.addEventListener("click", () => {
      console.log("Reset The Game");
    });

    App.$.newRoundBtn.addEventListener("click", (e) => {
      console.log("new round btn");
    });

    App.$.squares.forEach((square) => {
      square.addEventListener("click", (e) => {
        console.log(e.target.id);
      });
    });
  },
};
// console.log(App.$.squares)
window.addEventListener("load", App.init);
