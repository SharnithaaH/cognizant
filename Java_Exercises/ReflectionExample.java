package Java_Exercises;
import java.lang.reflect.Method;

public class ReflectionExample {

    public void sayHello() {
        System.out.println("Hello from Reflection!");
    }

    public int multiply(int a, int b) {
        return a * b;
    }

    public static void main(String[] args) throws Exception {
        // Load class
        Class<?> cls = Class.forName("ReflectionExample");

        // Print all methods
        System.out.println("Methods in ReflectionExample:");
        for (Method m : cls.getDeclaredMethods()) {
            System.out.println("  " + m.getName() +
                               " | params: " + m.getParameterCount());
        }

        // Create instance
        Object obj = cls.getDeclaredConstructor().newInstance();

        // Invoke sayHello()
        Method sayHello = cls.getMethod("sayHello");
        sayHello.invoke(obj);

        // Invoke multiply(int, int)
        Method multiply = cls.getMethod("multiply", int.class, int.class);
        Object result   = multiply.invoke(obj, 6, 7);
        System.out.println("multiply(6, 7) = " + result);
    }
}