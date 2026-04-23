const http = require("http");
const os = require("os");
const path = require("path");
const EventEmitter = require("events");

class ServerLogger extends EventEmitter {}

const logger = new ServerLogger();
const port = 3001;

logger.on("request", (method, url) => {
  console.log(`[${new Date().toISOString()}] ${method} ${url}`);
});

const server = http.createServer((req, res) => {
  logger.emit("request", req.method, req.url);

  if (req.url === "/system") {
    const payload = {
      hostname: os.hostname(),
      platform: os.platform(),
      architecture: os.arch(),
      homeDirectory: os.homedir(),
      currentFile: path.basename(__filename),
      currentDirectory: path.dirname(__filename)
    };
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(payload, null, 2));
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <html>
      <head><title>Node HTTP Server</title></head>
      <body style="font-family: Arial; padding: 32px;">
        <h1>Custom HTTP Server</h1>
        <p>This server is built using the Node.js <code>http</code> module.</p>
        <ul>
          <li><strong>os module:</strong> system information</li>
          <li><strong>path module:</strong> file path handling</li>
          <li><strong>events module:</strong> event-driven logging</li>
        </ul>
        <a href="/system">View system details</a>
      </body>
    </html>
  `);
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
