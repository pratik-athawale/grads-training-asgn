// here we wake a slept thread and terminate gracefully
class Thread1 implements Runnable {
    @Override
    public void run() {
        try {
            System.out.println("Thread1 SLEEPING...");
            Thread.sleep(Integer.MAX_VALUE);
        } catch (InterruptedException e) {
            System.out.println("Thread1 INTERRUPTED and TERMINATING...");
            // Perform any necessary cleanup or termination actions here.
        }
    }
}

public class WakeSlept {
    public static void main(String args[]) throws InterruptedException {
        Thread t1 = new Thread(new Thread1());
        t1.setName("t1");
        t1.start(); // Thread is going to be in sleep state for a long time.

        Thread.sleep(5000); // Sleep for 5 seconds
        t1.interrupt(); // Interrupt Thread1 after 5 seconds
    }
}
