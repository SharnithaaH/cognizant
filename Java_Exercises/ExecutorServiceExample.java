package Java_Exercises;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.*;

public class ExecutorServiceExample {
    public static void main(String[] args) throws Exception {
        ExecutorService executor = Executors.newFixedThreadPool(4);

        List<Future<Integer>> futures = new ArrayList<>();

        // Submit 10 Callable tasks
        for (int i = 1; i <= 10; i++) {
            final int num = i;
            Callable<Integer> task = () -> {
                System.out.println("Task " + num + " running on: " +
                                   Thread.currentThread().getName());
                Thread.sleep(100);
                return num * num; // Return square of number
            };
            futures.add(executor.submit(task));
        }

        // Collect results
        System.out.println("\nResults:");
        for (int i = 0; i < futures.size(); i++) {
            System.out.println("Task " + (i + 1) + " result: " + futures.get(i).get());
        }

        executor.shutdown();
    }
}