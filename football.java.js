import java.util.Random;
import java.util.Scanner;

public class FootballGame {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Random rand = new Random();

        System.out.println("=== ULTIMATE FOOTBALL GAME ===");

        // 1. Player name
        System.out.print("Enter your player name: ");
        String playerName = sc.nextLine();

        // 2. Choose character / position
        System.out.println("\nChoose your character:");
        System.out.println("1. Striker - Good at shooting");
        System.out.println("2. Midfielder - Good at passing");
        System.out.println("3. Defender - Good at tackling");
        System.out.print("Enter 1, 2 or 3: ");
        int choice = sc.nextInt();
        sc.nextLine(); // clear buffer

        String character = "";
        int skillBoost = 0;
        if (choice == 1) { character = "Striker"; skillBoost = 20; }
        else if (choice == 2) { character = "Midfielder"; skillBoost = 15; }
        else { character = "Defender"; skillBoost = 10; }

        // 3. Choose club
        String[] clubs = {"Arsenal", "Chelsea", "Barcelona", "Real Madrid", "Man City", "PSG"};
        System.out.println("\nChoose your club:");
        for (int i = 0; i < clubs.length; i++) {
            System.out.println((i+1) + ". " + clubs[i]);
        }
        System.out.print("Enter club number: ");
        int clubChoice = sc.nextInt();
        String myClub = clubs[clubChoice - 1];

        String opponentClub = clubs[rand.nextInt(clubs.length)];
        while (opponentClub.equals(myClub)) {
            opponentClub = clubs[rand.nextInt(clubs.length)];
        }

        System.out.println("\nWelcome " + playerName + " the " + character + "!");
        System.out.println("Match: " + myClub + " vs " + opponentClub);
        System.out.println("Press ENTER to start match...");
        sc.nextLine(); sc.nextLine();

        // 4. Match simulation - 5 chances
        int myGoals = 0;
        int oppGoals = 0;

        for (int i = 1; i <= 5; i++) {
            System.out.println("\n--- Chance " + i + " for " + myClub + " ---");
            System.out.println(playerName + " is attacking... Press ENTER to shoot!");
            sc.nextLine();

            int shootChance = rand.nextInt(100) + skillBoost;
            if (shootChance > 70) {
                System.out.println("GOOOAL! " + playerName + " scores for " + myClub + "!");
                myGoals++;
            } else {
                System.out.println("Missed! The keeper saved it.");
            }

            // Opponent chance
            int oppChance = rand.nextInt(100);
            if (oppChance > 65) {
                System.out.println("Opponent scores for " + opponentClub + "...");
                oppGoals++;
            } else {
                System.out.println("Your team defended well!");
            }

            System.out.println("Score: " + myClub + " " + myGoals + " - " + oppGoals + " " + opponentClub);
        }

        // Full time
        System.out.println("\n=== FULL TIME ===");
        System.out.println(myClub + " " + myGoals + " - " + oppGoals + " " + opponentClub);
        if (myGoals > oppGoals) {
            System.out.println("YOU WIN! " + playerName + " is the hero!");
        } else if (myGoals < oppGoals) {
            System.out.println("You lost. Try again next time!");
        } else {
            System.out.println("It's a draw!");
        }

        sc.close();
    }
}

