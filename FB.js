console.log("=== ULTIMATE FOOTBALL GAME ===");

// Since JS in browser has no Scanner, we use prompt()
let playerName = prompt("Enter your player name:");

let choice = prompt("Choose your character:\n1. Striker\n2. Midfielder\n3. Defender\nEnter 1, 2 or 3:");
let character = "";
let skillBoost = 0;

if (choice === "1") { character = "Striker"; skillBoost = 20; }
else if (choice === "2") { character = "Midfielder"; skillBoost = 15; }
else { character = "Defender"; skillBoost = 10; }

let clubs = ["Arsenal", "Chelsea", "Barcelona", "Real Madrid", "Man City", "PSG"];
let clubChoice = prompt("Choose your club:\n1. Arsenal\n2. Chelsea\n3. Barcelona\n4. Real Madrid\n5. Man City\n6. PSG");
let myClub = clubs[parseInt(clubChoice) - 1];

let opponentClub = clubs[Math.floor(Math.random() * clubs.length)];
while (opponentClub === myClub) {
    opponentClub = clubs[Math.floor(Math.random() * clubs.length)];
}

alert(`Welcome ${playerName} the ${character}!\nMatch: ${myClub} vs ${opponentClub}`);

let myGoals = 0;
let oppGoals = 0;

for (let i = 1; i <= 5; i++) {
    prompt(`--- Chance ${i} for ${myClub} ---\n${playerName} is attacking... Press OK to shoot!`);

    let shootChance = Math.floor(Math.random() * 100) + skillBoost;
    if (shootChance > 70) {
        alert(`GOOOAL! ${playerName} scores for ${myClub}!`);
        myGoals++;
    } else {
        alert("Missed! The keeper saved it.");
    }

    let oppChance = Math.floor(Math.random() * 100);
    if (oppChance > 65) {
        alert(`Opponent scores for ${opponentClub}...`);
        oppGoals++;
    } else {
        alert("Your team defended well!");
    }

    alert(`Score: ${myClub} ${myGoals} - ${oppGoals} ${opponentClub}`);
}

alert(`=== FULL TIME ===\n${myClub} ${myGoals} - ${oppGoals} ${opponentClub}\n` +
(myGoals > oppGoals ? `YOU WIN! ${playerName} is the hero!` :
 myGoals < oppGoals ? "You lost. Try again!" : "It's a draw!"));

