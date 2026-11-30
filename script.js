const emojis = { rock: "✊", paper: "✋", scissors: "✌️" };
const options = Object.keys(emojis);

let playerScore = 0;
let computerScore = 0;

const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const battleEl = document.getElementById("battle");
const messageEl = document.getElementById("message");

function getComputerChoice() {
  return options[Math.floor(Math.random() * options.length)];
}

function getWinner(player, computer) {
  if (player === computer) return "draw";
  const wins =
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper");
  return wins ? "win" : "lose";
}

function playRound(player) {
  const computer = getComputerChoice();
  const result = getWinner(player, computer);

  battleEl.textContent = `${emojis[player]} vs ${emojis[computer]}`;
  messageEl.className = result;

  if (result === "win") {
    playerScore++;
    messageEl.textContent = "You win! 🎉";
  } else if (result === "lose") {
    computerScore++;
    messageEl.textContent = "You lose! 😢";
  } else {
    messageEl.textContent = "It's a draw! 🤝";
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
}

document.querySelectorAll(".choice").forEach((btn) => {
  btn.addEventListener("click", () => playRound(btn.dataset.choice));
});

document.getElementById("reset").addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  battleEl.textContent = "Make your move!";
  messageEl.textContent = "";
  messageEl.className = "";
});
