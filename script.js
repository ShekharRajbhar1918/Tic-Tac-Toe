// Select all the boxes (buttons of the Tic-Tac-Toe board)
let boxes = document.querySelectorAll(".box");

// Select reset and new game buttons
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");

// Select message container (winner message area)
let msgContainer = document.querySelector(".msg-container");

// Variable to track whose turn it is
// true = Player O turn
// false = Player X turn
let turnO = true; 

// All possible winning patterns (indexes of boxes)
const winPatterns = [
    [0, 1, 2], // top row
    [0, 3, 6], // left column
    [0, 4, 8], // diagonal
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [2, 4, 6], // diagonal
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
];

// Function to reset the game
const resetGame = () => {
    turnO = true;              // Start again with player O
    enableBoxes();             // Clear and enable all boxes
    msgContainer.classList.add("hide"); // Hide winner message
};

// Add click event to every box
boxes.forEach((box) => {
    box.addEventListener("click", () => {

        // Check whose turn it is
        if (turnO === true) {  // Player O turn
            box.innerText = "O";
            turnO = false;     // Switch turn to X
        } else {               // Player X turn
            box.innerText = "X";
            turnO = true;      // Switch turn to O
        }

        box.disabled = true;   // Prevent clicking the same box again

        checkWinner();         // Check if someone has won
    });
});

// Function to disable all boxes (used when game ends)
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Function to enable and clear all boxes (used in reset)
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = ""; // Clear text inside boxes
    }
};

// Function to display the winner
const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide"); // Show winner message
    disableBoxes(); // Stop further moves
};

// Function to check winner
const checkWinner = () => {

    // Loop through each winning pattern
    for (let pattern of winPatterns) {

        // Get values of the 3 boxes in the pattern
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        // Check if all three boxes are filled
        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {

            // Check if all three values are same
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val); // Declare winner
            }
        }
    }
};

// Event listeners for buttons
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
