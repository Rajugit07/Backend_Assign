/**
 * Application configuration.
 * Reads and validates environment variables, then exports a frozen config object.
 */

require('dotenv').config();

const REQUIRED_ENV_VARS = [
  'GITHUB_CLIENT_ID',
  'GITHUB_CLIENT_SECRET',
  'SESSION_SECRET',
];

/**
 * Validate that all required environment variables are set.
 * Throws immediately on startup if any are missing.
 */
const validateEnv = () => {
  const missing = REQUIRED_ENV_VARS.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}. ` +
        'Please check your .env file.'
    );
  }
};

validateEnv();

const config = Object.freeze({
  github: {
    clientId: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL:
      process.env.GITHUB_CALLBACK_URL ||
      'http://localhost:3000/auth/github/callback',
  },
  session: {
    secret: process.env.SESSION_SECRET,
  },
  port: parseInt(process.env.PORT, 10) || 3000,
});

module.exports = config;
