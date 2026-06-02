package Java_Exercises;
public class DecompileExample {

    private String message;

    public DecompileExample(String message) {
        this.message = message;
    }

    public void printMessage() {
        System.out.println("Message: " + message);
    }

    public static void main(String[] args) {
        DecompileExample obj = new DecompileExample("Hello from bytecode!");
        obj.printMessage();
    }
}