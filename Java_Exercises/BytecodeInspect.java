package Java_Exercises;

public class BytecodeInspect {

    public int add(int a, int b) {
        return a + b;
    }

    public String greet(String name) {
        return "Hello, " + name;
    }

    public static void main(String[] args) {
        BytecodeInspect obj = new BytecodeInspect();
        System.out.println(obj.add(3, 5));
        System.out.println(obj.greet("World"));
    }
}