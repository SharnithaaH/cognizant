package Java_Exercises;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class LambdaExample {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Mango", "Apple", "Banana", "Cherry", "Date");

        System.out.println("Before sorting: " + names);

        // Sort using lambda
        Collections.sort(names, (a, b) -> a.compareTo(b));

        System.out.println("After sorting:  " + names);

        // Sort in reverse using lambda
        names.sort((a, b) -> b.compareTo(a));
        System.out.println("Reverse sorted: " + names);
    }
}