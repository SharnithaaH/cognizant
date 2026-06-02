package Java_Exercises;
import java.util.concurrent.atomic.AtomicInteger;

public class VirtualThreads {
    public static void main(String[] args) throws Exception {
        int count = 100_000;
        AtomicInteger completed = new AtomicInteger(0);

        long start = System.currentTimeMillis();

        Thread[] threads = new Thread[count];

        for (int i = 0; i < count; i++) {
            final int id = i;
            threads[i] = Thread.ofVirtual().start(() -> {
                // Each virtual thread does minimal work
                completed.incrementAndGet();
            });
        }

        // Wait for all
        for (Thread t : threads) {
            t.join();
        }

        long end = System.currentTimeMillis();

        System.out.println("Completed: " + completed.get() + " virtual threads");
        System.out.println("Time taken: " + (end - start) + " ms");
    }
}