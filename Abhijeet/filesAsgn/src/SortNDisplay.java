import java.io.File;
import java.io.FileNotFoundException;
import java.util.*;

public class SortNDisplay {
    static List<String[]> l = new ArrayList<>();;
    static HashMap<String, Integer> map = new HashMap<>();;

    public static void display(){
        System.out.println("\nname surname roll_number age department");
        for (String[] arr: l){
            for (String s: arr){
                System.out.print(s + " ");
            }
            System.out.println();
        }System.out.println();
    }

    public static void sortThis(){
        Collections.sort(l, (a, b) -> a[0].compareTo(b[0]));

        // adding entries to hashmap for faster retrieval
        for (int i=0; i<l.size(); i++){
            map.put(l.get(i)[0], i);
        }
    }

    public static void getStudent(String name){
        for (String s: l.get(map.get(name)))
            System.out.print(s + " ");
        System.out.println();
    }

    public static void main(String[] args) throws FileNotFoundException {
        Scanner sc = new Scanner(new File("./filesAsgn/students.csv"));

        sc.nextLine();
        while (sc.hasNextLine()){
            l.add(sc.nextLine().split(","));
        }


        sortThis();
        display();

        getStudent("Pratik");
    }
}
