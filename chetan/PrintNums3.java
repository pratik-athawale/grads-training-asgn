class PrintOdds implements Runnable {
    int n;
    Object o;

    boolean twoThreads;

    public void setTwoThreads(boolean twoThreads) {
        this.twoThreads = twoThreads;
    }

    PrintOdds(int n, Object o, boolean twoThreads){
        this.o = o;
        this.n = n;
        this.twoThreads = twoThreads;
    }

    @Override
    public void run() {
        int x = 1;
        synchronized (o){
            while (x <= n){
                System.out.print(x + ", ");
                o.notify();
                try {
                    if (twoThreads)
                        o.wait();
                } catch (InterruptedException e) {
                    throw new RuntimeException(e);
                }
                x += 2;
            }
        }
    }
}

class PrintEvens implements Runnable {
    int n;
    Object o;

    boolean twoThreads;

    public void setTwoThreads(boolean twoThreads) {
        this.twoThreads = twoThreads;
    }
    PrintEvens(int n, Object o, boolean twoThreads){
        this.o = o;
        this.n = n;
        this.twoThreads = twoThreads;
    }

    @Override
    public void run() {
        int x = 0;
        synchronized (o)
        {
            while (x <= n){
                System.out.print(x + ", ");
                o.notify();

                try {
                    if (twoThreads && x != n){
                        o.wait();
                    }

                } catch (InterruptedException e) {
                    throw new RuntimeException(e);
                }
                x += 2;
            }
        }
    }
}


public class PrintNums3 {
    public static void main(String[] args) throws InterruptedException {
        Object o = new Object();

        PrintOdds odd = new PrintOdds(10, o, true);
        Thread t1 = new Thread(odd);

        PrintEvens even = new PrintEvens(10, o, true);
        Thread t2 = new Thread(even);

        System.out.print("\nnumbers in sequence : ");
        t2.start();
        t1.start();

        Thread.sleep(1500);
        System.out.print("\nodd numbers in sequence : ");
        odd.setTwoThreads(false);
        t1 = new Thread(odd);
        t1.start();

        Thread.sleep(1500);
        System.out.print("\neven numbers in sequence : ");
        even.setTwoThreads(false);
        t2 = new Thread(even);
        t2.start();
    }
}
