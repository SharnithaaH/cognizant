package Java_Exercises;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class StreamAPI {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
                                              11, 12, 13, 14, 15);
        System.out.println("All numbers: " + numbers);

        // Filter even numbers using Stream API
        List<Integer> evens = numbers.stream()
                .filter(n -> n % 2 == 0)
                .collect(Collectors.toList());

        System.out.println("Even numbers: " + evens);

        // Sum of even numbers
        int sum = evens.stream().mapToInt(Integer::intValue).sum();
        System.out.println("Sum of evens: " + sum);
    }
}