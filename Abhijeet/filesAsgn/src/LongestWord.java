import java.io.FileInputStream;
import java.io.IOException;

public class LongestWord {
    public static void main(String[] args) throws IOException {
        FileInputStream fis = new FileInputStream("./filesAsgn/sample.txt");

        StringBuilder sb = new StringBuilder("");
        String ans = "";

        int x = fis.read();
        while (x != -1){
            char c = (char)x;
            if (c == ' '){
                if (sb.length() > ans.length())
                    ans = sb.toString();
                sb = new StringBuilder("");
            }
            else{
                sb.append((char)x);
            }
            x = fis.read();
        }
        if (sb.length() > ans.length())
            ans = sb.toString();
        System.out.println("the longest word in the file is : " + ans);
    }
}
