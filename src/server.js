/**
 * HTTP server entry point.
 * Starts the Express application on the configured port.
 */

const app = require("./app");
const config = require("./config/config");

const PORT = config.port;

app.listen(PORT, () => {
    console.log(
        `\n🚀  GitHub Connector API is running on http://localhost:${PORT}`,
    );
    console.log(`🔑  Authenticate at http://localhost:${PORT}/auth/github\n`);
});
