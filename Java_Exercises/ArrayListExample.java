package Java_Exercises;
import java.util.ArrayList;
import java.util.Scanner;

public class ArrayListExample {
    public static void main(String[] args) {
        ArrayList<String> students = new ArrayList<>();
        Scanner sc = new Scanner(System.in);

        System.out.print("How many students to add? ");
        int n = sc.nextInt();
        sc.nextLine();

        for (int i = 0; i < n; i++) {
            System.out.print("Enter student name " + (i + 1) + ": ");
            students.add(sc.nextLine());
        }

        System.out.println("\nAll Students:");
        for (String name : students) {
            System.out.println("- " + name);
        }

        sc.close();
    }
}