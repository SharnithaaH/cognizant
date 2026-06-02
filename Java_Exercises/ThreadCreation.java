package Java_Exercises;

public class ThreadCreation {

    static class MyThread extends Thread {
        String message;

        MyThread(String message) {
            this.message = message;
        }

        @Override
        public void run() {
            for (int i = 1; i <= 5; i++) {
                System.out.println(message + " - count " + i);
                try { Thread.sleep(100); } catch (InterruptedException e) {}
            }
        }
    }

    public static void main(String[] args) {
        MyThread t1 = new MyThread("Thread 1");
        MyThread t2 = new MyThread("Thread 2");

        t1.start();
        t2.start();
    }
}