Ex. No: 6 - Three-tier Web Application using Java Servlet + JDBC
==================================================================

FILES
-----
- database/tickets.sql        -> Run this in MySQL first to create the DB/table
- web/index.html               -> Booking form (frontend/presentation tier)
- src/java/BookingServlet.java -> Servlet, business logic + JDBC (middle tier)
- web/WEB-INF/web.xml          -> Deployment descriptor

SETUP (NetBeans + GlassFish)
-----------------------------
1. Create a new "Java Web Application" project in NetBeans, target server GlassFish
   (works with GlassFish 4.1.1 / Jakarta EE 8, or GlassFish 5+ / Jakarta EE 9+).
2. Copy index.html into the project's "Web Pages" folder, replacing the default one.
3. Copy BookingServlet.java into the project's "Source Packages" (default package,
   or move it into a package and add the package declaration + matching import
   adjustments if your course requires one).
4. Copy web.xml into "Web Pages/WEB-INF", replacing the generated one (or just
   confirm the welcome-file-list matches).
5. Add the MySQL Connector/J JAR to the project's Libraries if it isn't already
   there (right-click project -> Properties -> Libraries -> Add JAR/Folder).

DATABASE SETUP
--------------
1. Open MySQL (Workbench, phpMyAdmin, or the mysql CLI).
2. Run database/tickets.sql. This creates the "ticketdb" database and the
   "tickets" table (ticket_id, user_name, event_name, num_tickets, booking_date).
3. If your MySQL root user has a password, update DB_PASSWORD in
   BookingServlet.java to match.

IMPORTANT - DRIVER VERSION
---------------------------
BookingServlet.java uses the modern driver class name:
    com.mysql.cj.jdbc.Driver
If your MySQL Connector/J version is older (pre-6.0) or your lab specifically
requires the legacy driver, change that line to:
    com.mysql.jdbc.Driver

RUNNING
-------
1. Clean and Build the project, then Run (Deploy to GlassFish).
2. NetBeans opens index.html automatically (e.g. http://localhost:8080/TicketBookingApp/).
3. Fill in Name, Event, and Number of Tickets, then submit.
4. The servlet inserts the row into "tickets", re-queries all rows, and
   generates an HTML page listing every booking so far - satisfying the
   "insert -> fetch -> display" requirement in the exercise.

NOTES FOR YOUR LAB RECORD
--------------------------
- Screenshot the booking form (index.html) as the "Input".
- Screenshot the confirmation table (after submitting) as the "Output".
- The DESCRIPTION / AIM / JDBC Architecture diagram text from the handout can
  be copied directly into your record as-is.
