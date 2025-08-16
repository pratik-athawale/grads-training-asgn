import java.io.File;

public class GetAllFiles {
    public static void main(String[] args) {

        String location = "filesAsgn";
        File f = new File(location);
        String[] names = f.list();
        for (String s: names)
            System.out.println(s);
    }
}