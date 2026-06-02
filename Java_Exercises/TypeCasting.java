package Java_Exercises;

public class TypeCasting {
    public static void main(String[] args) {
        // double to int (explicit casting)
        double d = 9.78;
        int i = (int) d;
        System.out.println("double " + d + " cast to int: " + i);

        // int to double (implicit casting)
        int x = 42;
        double y = x;
        System.out.println("int " + x + " cast to double: " + y);
    }
}