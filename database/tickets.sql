-- Ex. No: 6 - Three-tier web application using Java Servlet + JDBC
-- Run this script in MySQL (e.g. via phpMyAdmin, MySQL Workbench, or the mysql CLI)
-- before deploying the application.

CREATE DATABASE IF NOT EXISTS ticketdb;
USE ticketdb;

CREATE TABLE IF NOT EXISTS tickets (
    ticket_id      INT AUTO_INCREMENT PRIMARY KEY,
    user_name      VARCHAR(100)  NOT NULL,
    event_name     VARCHAR(150)  NOT NULL,
    num_tickets    INT           NOT NULL,
    booking_date   TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- Optional: a couple of sample rows so the "fetch" step has something to show
-- even before you book anything through the form.
-- INSERT INTO tickets (user_name, event_name, num_tickets) VALUES ('Test User', 'Sample Concert', 2);
