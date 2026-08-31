import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

// If you are on Jakarta EE 8 / GlassFish 4.1.1 instead of Jakarta EE 9+,
// change the three "jakarta.servlet.*" imports above to "javax.servlet.*"

@WebServlet("/BookingServlet")
public class BookingServlet extends HttpServlet {

    // ---- Database connection settings ----
    // Update these to match your own MySQL setup if different.
    private static final String DB_URL = "jdbc:mysql://localhost:3306/ticketdb";
    private static final String DB_USER = "root";
    private static final String DB_PASSWORD = "";

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/html");
        PrintWriter out = response.getWriter();

        // Read form data
        String userName = request.getParameter("user_name");
        String eventName = request.getParameter("event_name");
        String numTicketsStr = request.getParameter("num_tickets");

        Connection con = null;

        try {
            // 1. Load the JDBC driver
            Class.forName("com.mysql.cj.jdbc.Driver");

            // 2. Establish a connection
            con = DriverManager.getConnection(DB_URL, DB_USER, DB_PASSWORD);

            // 3. Insert the ticket details into the database
            String insertSQL = "INSERT INTO tickets (user_name, event_name, num_tickets) VALUES (?, ?, ?)";
            PreparedStatement ps = con.prepareStatement(insertSQL);
            ps.setString(1, userName);
            ps.setString(2, eventName);
            ps.setInt(3, Integer.parseInt(numTicketsStr));

            int rows = ps.executeUpdate();
            ps.close();

            if (rows > 0) {
                out.println("<!DOCTYPE html>");
                out.println("<html><head><title>Ticket Booking Confirmation</title>");
                out.println("<style>");
                out.println("body{font-family:Arial,sans-serif;background:#f2f4f7;padding:40px;}");
                out.println("table{border-collapse:collapse;width:80%;margin:20px auto;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,0.1);}");
                out.println("th,td{border:1px solid #ddd;padding:10px;text-align:center;}");
                out.println("th{background:#2c7be5;color:white;}");
                out.println("h2{text-align:center;color:#2c3e50;}");
                out.println("</style></head><body>");
                out.println("<h2>Booking Successful! Here are all current bookings:</h2>");

                // 4. Fetch the updated ticket records
                out.println("<table>");
                out.println("<tr><th>Ticket ID</th><th>Name</th><th>Event</th><th>No. of Tickets</th><th>Booking Date</th></tr>");

                Statement stmt = con.createStatement();
                ResultSet rs = stmt.executeQuery("SELECT * FROM tickets ORDER BY ticket_id");

                while (rs.next()) {
                    out.println("<tr>"
                            + "<td>" + rs.getInt("ticket_id") + "</td>"
                            + "<td>" + rs.getString("user_name") + "</td>"
                            + "<td>" + rs.getString("event_name") + "</td>"
                            + "<td>" + rs.getInt("num_tickets") + "</td>"
                            + "<td>" + rs.getTimestamp("booking_date") + "</td>"
                            + "</tr>");
                }

                out.println("</table>");
                out.println("<p style='text-align:center;'><a href='index.html'>Book another ticket</a></p>");
                out.println("</body></html>");

                rs.close();
                stmt.close();
            } else {
                out.println("<h3>Booking failed. Please try again.</h3>");
            }

        } catch (ClassNotFoundException e) {
            out.println("<h3>JDBC Driver not found: " + e.getMessage() + "</h3>");
        } catch (Exception e) {
            out.println("<h3>Error while booking ticket: " + e.getMessage() + "</h3>");
        } finally {
            // 5. Close the connection
            try {
                if (con != null) con.close();
            } catch (Exception e) {
                out.println("<p>Error closing connection: " + e.getMessage() + "</p>");
            }
        }
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        doPost(request, response);
    }
}
