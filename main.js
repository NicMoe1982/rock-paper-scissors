
// Function to get user input and validate it
const getUserInput = (userInput) => {
  userInput = userInput.toLowerCase();
  if (userInput === "rock" || userInput === "paper" || userInput === "scissors") {
    return userInput;
  }else {
    console.log("Please choose rock, paper, or scissors only.");
  }
};
userInput = getUserInput("rock");

// Testing the function
// console.log(userInput);

// Function to get computer's choice
getComputerChoice = () => {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}
const computerChoice = getComputerChoice();

// Testing the function
// console.log(computerChoice);

// Function to determine the winner
const determineWinner = (userChoice, computerChoice) => {
  if (userChoice === computerChoice) {    
    return "It's a tie!";
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    return "You win!";
  } else {
    return "Computer wins!";
  }
} 
const result = determineWinner(userInput, computerChoice);

// Testing the functions
console.log(`You chose: ${userInput}`);
console.log(`Computer chose: ${computerChoice}`);
console.log(result);
