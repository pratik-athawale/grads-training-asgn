// used servletConfig
// redirecting outside application

package package1;

import javax.servlet.ServletConfig;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;

// asgn 1
public class RedirectDemo extends HttpServlet {
    private String redirectURL;

    // init method is called after instantiating servlet object
    // it is called only once
    @Override
    public void init(ServletConfig config) throws ServletException {
        super.init(config);
        redirectURL = config.getInitParameter("redirectURL");
    }

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        resp.sendRedirect(redirectURL);
    }
}


//    getServletConfig() method of Servlet interface returns the object of ServletConfig.
//    we store servlet's data in its corresponding servletConfig object