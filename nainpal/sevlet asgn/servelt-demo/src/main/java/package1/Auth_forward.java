// used getRequestDispatcher (forwarding req to another servlet)

package package1;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;

public class Auth_forward extends HttpServlet {

    int count = 0;

    @Override
    public void init() throws ServletException {
        getServletContext().setAttribute("users_list", new ArrayList<String>());
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        String first_name = req.getParameter("first_name");
        String last_name = req.getParameter("last_name");

        if (!first_name.equals("") && !last_name.equals("")){
            HttpSession session = req.getSession();
            session.setAttribute("name",first_name + " " + last_name);
            req.getRequestDispatcher("/user-page").forward(req, resp);
            count++;
            getServletContext().setAttribute(String.valueOf(count), first_name+" "+last_name);
            List<String> l = (List<String>) getServletContext().getAttribute("users_list");
            l.add(first_name+" "+last_name);
        }
        else {
            // show error
        }
    }

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        List<String> l = (List<String>) getServletContext().getAttribute("users_list");
        out.println("<html><body>");
        out.println("<h1> no of users : "+l.size()+" </h1>");
        out.println("<h2> users : </h2>");
        for (int i=0; i<l.size(); i++){
            out.println(l.get(i) + "<br>");
        }
        out.println("</body></html>");
    }
}
