package package1;


import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;


public class GreetServlet extends HttpServlet {
    private String message;

    public void init() {
        message = "Hello World!";
    }

    public void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException {
        response.setContentType("text/html");
        String name = request.getParameter("name");
        PrintWriter out = response.getWriter();
        out.println("<html><body>");
        out.println("<h1>" + "This is response of :" + GreetServlet.class.getName() +  "</h1>");
        out.println("<h1>" + message + name +  "</h1>");
        out.println("</body></html>");
    }


    protected void doGet_forward_to_jsp(HttpServletRequest req, HttpServletResponse response) throws ServletException, IOException {
        req.getRequestDispatcher("/greet.jsp").forward(req,response);
    }

    public void doGet_test_forward(HttpServletRequest request, HttpServletResponse response) throws IOException {
        response.setContentType("text/html");
        String cameFrom = (String) request.getAttribute("cameFrom");
        PrintWriter out = response.getWriter();
        out.println("<html><body>");
        out.println("<h1>" + message + "coming from servlet : " +cameFrom +  "</h1>");
        out.println("</body></html>");
    }

    public void doGet_test_include(HttpServletRequest request, HttpServletResponse response) throws IOException {
        String cameFrom = (String) request.getAttribute("INCLUDE_CAME_FROM");
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        out.println("<html><body>");
        out.println("<h1>" + "Last servlet request data  : " + cameFrom +  "</h1>");
        out.println("<h1>" + message + " response of servlet  : " +GreetServlet.class.getName() +  "</h1>");
        out.println("</body></html>");
    }

    public void destroy() {
    }
}