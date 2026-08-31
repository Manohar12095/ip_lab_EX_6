const http = require('http');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');
const { DatabaseSync } = require('node:sqlite');

const PORT = process.env.PORT || 3000;

// Initialize SQLite Database
const dbPath = path.join(__dirname, 'tickets.db');
const db = new DatabaseSync(dbPath);

// Create table if not exists
db.exec(`
    CREATE TABLE IF NOT EXISTS tickets (
        ticket_id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_name TEXT NOT NULL,
        event_name TEXT NOT NULL,
        num_tickets INTEGER NOT NULL,
        booking_date DATETIME DEFAULT CURRENT_TIMESTAMP
    );
`);

// Insert initial sample data if empty
const countStmt = db.prepare('SELECT COUNT(*) AS count FROM tickets');
const { count } = countStmt.get();
if (count === 0) {
    const insertSample = db.prepare('INSERT INTO tickets (user_name, event_name, num_tickets) VALUES (?, ?, ?)');
    insertSample.run('John Doe', 'Tech Conference 2026', 2);
}

const server = http.createServer((req, res) => {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    let pathname = parsedUrl.pathname;

    // Static file: index.html
    if (pathname === '/' || pathname === '/index.html') {
        const filePath = path.join(__dirname, 'web', 'index.html');
        fs.readFile(filePath, 'utf8', (err, content) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error loading index.html');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
                res.end(content);
            }
        });
        return;
    }

    // Servlet endpoint: /BookingServlet
    if (pathname === '/BookingServlet' || pathname === '/BookingServlet/') {
        if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                const formData = querystring.parse(body);
                const userName = formData.user_name || '';
                const eventName = formData.event_name || '';
                const numTickets = parseInt(formData.num_tickets || '0', 10);

                if (userName && eventName && numTickets > 0) {
                    const insertStmt = db.prepare('INSERT INTO tickets (user_name, event_name, num_tickets) VALUES (?, ?, ?)');
                    insertStmt.run(userName, eventName, numTickets);
                }

                renderBookingsTable(res);
            });
        } else {
            renderBookingsTable(res);
        }
        return;
    }

    // Fallback 404
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
});

function renderBookingsTable(res) {
    const selectStmt = db.prepare('SELECT * FROM tickets ORDER BY ticket_id');
    const rows = selectStmt.all();

    res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
    let html = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Ticket Booking Confirmation</title>
    <style>
        body { font-family: Arial, sans-serif; background: #f2f4f7; padding: 40px; }
        table { border-collapse: collapse; width: 80%; margin: 20px auto; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        th, td { border: 1px solid #ddd; padding: 10px; text-align: center; }
        th { background: #2c7be5; color: white; }
        h2 { text-align: center; color: #2c3e50; }
    </style>
</head>
<body>
    <h2>Booking Successful! Here are all current bookings:</h2>
    <table>
        <tr>
            <th>Ticket ID</th>
            <th>Name</th>
            <th>Event</th>
            <th>No. of Tickets</th>
            <th>Booking Date</th>
        </tr>`;

    for (const row of rows) {
        html += `
        <tr>
            <td>${row.ticket_id}</td>
            <td>${escapeHtml(row.user_name)}</td>
            <td>${escapeHtml(row.event_name)}</td>
            <td>${row.num_tickets}</td>
            <td>${row.booking_date}</td>
        </tr>`;
    }

    html += `
    </table>
    <p style="text-align:center;"><a href="index.html">Book another ticket</a></p>
</body>
</html>`;

    res.end(html);
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

server.listen(PORT, () => {
    console.log(`Ticket Booking Application is running at: http://localhost:${PORT}/`);
});
