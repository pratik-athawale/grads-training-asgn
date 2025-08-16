package package1;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;

public class Include1 extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        resp.setContentType("text/html");
        PrintWriter out = resp.getWriter();
        out.println("<html><body>");
        out.println("<h1> this line is from include1 </h1>");
        req.getRequestDispatcher("include2").include(req, resp);
        out.println("<h1> this line is from include1 </h1>");
        out.println("</body></html>");
    }
}

// we can use include to include response from another servlet in our response