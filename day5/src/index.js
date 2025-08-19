// 1. Import the math module
// and use it in the application

// TASK 1:
// Make simple calculator app that asks the user for operation to make
// The application will parse the given operation and call the appropriate function
// from the math module.
// The application will then print the result to the console.
// The application will then ask the user if they want to continue.
// If the user wants to continue, the application will repeat the process.
// If the user does not want to continue, the application will exit.



// TASK 2 (Bouns 50 points):
// Make a guessing game that asks the user to guess a number between 0 and 50.
// The application will generate a random number between 0 and 50 using the randomTo50 function.
// The application will then ask the user to guess the number.
// The user has 5 attempts to guess the number. if the attempt is wrong, the application will print "Try again 🤔" to the console.
// If the user does not guess the number correctly 5 times, the application will print "You lost the game!! try again 🤔" to the console.
// If the user guesses the number correctly, the application will print "You won the game!! congrats 🥳🥳" to the console.

// TASK 3 (Bouns 50 points):
// Make a function that ask the user the following questions:
// 1. What is your name?
// 2. What is your age? (if age is not a number or is less than 10, the application will print "Invalid age" and end the program)
// 3. What is the Favorite programming language
// Then after the user answers all the questions, the application will print the following.
// console.log("\n--- Summary ---");
// console.log(`Name: ${name || "(no name)"}`);
// console.log(`Age: ${age}`);
// console.log(`Favorite language: ${fav || "(not specified)"}`);
// console.log("----------------\n");
const readline = require("readline");
const math = require("../lib/math.js"); // file containing (add, subtract, multiply, divide, randomTo50...)
  
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// ---------------- TASK 1: Calculator ---------------- //

function calculator() {
  rl.question("\nChoose operation (add, subtract, multiply, divide): ", (operation) => {
    rl.question("Enter the first number: ", (a) => {
      rl.question("Enter the second number: ", (b) => {
        let result;
        a = parseFloat(a);
        b = parseFloat(b);

        try {
          switch (operation) {
            case "add":
              result = math.add(a, b);
              break;
            case "subtract":
              result = math.subtract(a, b);
              break;
            case "multiply":
              result = math.multiply(a, b);
              break;
            case "divide":
              result = math.divide(a, b);
              break;
            default:
              console.log("Invalid operation");
              return calculator();
          }
          console.log(`Result: ${result}`);
        } catch (e) {
          console.log(e.message);
        }

        rl.question("Do you want to continue? (yes/no): ", (answer) => {
          if (answer.toLowerCase() === "yes") {
            calculator();
          } else {
            console.log("Calculator closed.");
            mainMenu();
          }
        });
      });
    });
  });
}

// ---------------- TASK 2: Guessing Game ---------------- //
function guessingGame() {
  const secret = math.randomTo50();
  let attempts = 5;

  function askGuess() {
    if (attempts === 0) {
      console.log("You lost the game!! Try again 🤔");
      return mainMenu();
    }

    rl.question(`Guess a number between 0 and 50 (Attempts left: ${attempts}): `, (guess) => {
      guess = parseInt(guess);
      if (guess === secret) {
        console.log("You won the game!! Congrats 🥳🥳");
        return mainMenu();
      } else {
        attempts--;
        console.log("Try again 🤔");
        askGuess();
      }
    });
  }
  askGuess();
}

// ---------------- TASK 3: User Info ---------------- //
function userInfo() {
  rl.question("What is your name? ", (name) => {
    rl.question("What is your age? ", (age) => {
      age = parseInt(age);
      if (isNaN(age) || age < 10) {
        console.log("Invalid age");
        return rl.close();
      }

      rl.question("What is your favorite programming language? ", (fav) => {
        console.log("\n--- Summary ---");
        console.log(`Name: ${name || "(no name)"}`);
        console.log(`Age: ${age}`);
        console.log(`Favorite language: ${fav || "(not specified)"}`);
        console.log("----------------\n");
        mainMenu();
      });
    });
  });
}

// // ---------------- Main Menu ---------------- //
function mainMenu() {
  console.log("\nChoose a task:");
  console.log("1. Calculator");
  console.log("2. Guessing Game");
  console.log("3. User Info");
  console.log("4. Exit");

  rl.question("Enter your choice: ", (choice) => {
    switch (choice) {
      case "1":
        calculator();
        break;
      case "2":
        guessingGame();
        break;
      case "3":
        userInfo();
        break;
      case "4":
        rl.close();
        break;
      default:
        console.log("Invalid choice");
        mainMenu();
    }
  });
}

// Start App
mainMenu();
