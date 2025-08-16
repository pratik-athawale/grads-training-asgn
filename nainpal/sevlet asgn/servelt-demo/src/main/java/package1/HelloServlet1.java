package package1;

import java.io.*;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;


public class HelloServlet1 extends HttpServlet {
    private String message;

    public void init() {
        message = "Hello World!";
    }



    //do send redirect to servlet inside application verifying that request params are not passed due to new request
    public void doGet_test_redirect(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {
        response.setContentType("text/html");
        request.setAttribute("INCLUDE_CAME_FROM", UserPage.class.getName());
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        out.println("<html><body>");
        out.println("<h1>" + "Response generated in servlet :" + UserPage.class.getName() +  "</h1>");
        out.println("</body></html>");
        response.sendRedirect("/greet-servlet");
    }

    //send redirect to another servlet in application
    public void doGet_sendRedirect(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {
        ServletContext context = request.getServletContext();
        response.sendRedirect("/demo_servlet_war/greet-servlet");
    }

}
