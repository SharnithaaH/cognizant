package Java_Exercises;
public class PatternMatching {

    static void checkType(Object obj) {
        String result = switch (obj) {
            case Integer i -> "Integer with value: " + i;
            case String s  -> "String with value: \"" + s + "\"";
            case Double d  -> "Double with value: " + d;
            case Boolean b -> "Boolean with value: " + b;
            case null      -> "Value is null";
            default        -> "Unknown type: " + obj.getClass().getName();
        };
        System.out.println(result);
    }

    public static void main(String[] args) {
        checkType(42);
        checkType("Hello");
        checkType(3.14);
        checkType(true);
        checkType(null);
        checkType(100L);
    }
}