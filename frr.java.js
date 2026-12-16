import java.util.Random;
import java.util.Scanner;

public class Game {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Random rand = new Random();
        String[] choices = {"rock", "paper", "scissors"};

        System.out.println("=== ROCK PAPER SCISSORS ===");
        System.out.print("Enter rock, paper, or scissors: ");
        String player = sc.nextLine().toLowerCase();

        String computer = choices[rand.nextInt(3)];
        System.out.println("Computer chose: " + computer);

        if (player.equals(computer)) {
            System.out.println("It's a draw!");
        } else if ((player.equals("rock") && computer.equals("scissors")) ||
                   (player.equals("paper") && computer.equals("rock")) ||
                   (player.equals("scissors") && computer.equals("paper"))) {
            System.out.println("You win!");
        } else { 
            System.out.println("You lose!");
        }
        sc.close();
    }
}

