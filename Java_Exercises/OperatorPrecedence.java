package Java_Exercises;
public class OperatorPrecedence {
    public static void main(String[] args) {
        int result1 = 10 + 5 * 2;
        System.out.println("10 + 5 * 2 = " + result1);
        System.out.println("  (* before +) so: 10 + 10 = 20");

        int result2 = (10 + 5) * 2;
        System.out.println("(10 + 5) * 2 = " + result2);
        System.out.println("  (brackets first) so: 15 * 2 = 30");

        int result3 = 100 / 5 + 3 * 2;
        System.out.println("100 / 5 + 3 * 2 = " + result3);
        System.out.println("  (/ and * before +) so: 20 + 6 = 26");

        int result4 = 10 + 4 % 3;
        System.out.println("10 + 4 % 3 = " + result4);
        System.out.println("  (% before +) so: 10 + 1 = 11");
    }
}