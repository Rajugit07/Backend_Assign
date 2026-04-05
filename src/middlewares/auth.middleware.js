/**
 * Authentication middleware and Passport strategy configuration.
 */

const passport = require('passport');
const GitHubStrategy = require('passport-github2').Strategy;
const config = require('../config/config');

/* ─── Passport Serialization ──────────────────────────────────────────── */

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((obj, done) => {
  done(null, obj);
});

/* ─── GitHub OAuth 2.0 Strategy ───────────────────────────────────────── */

passport.use(
  new GitHubStrategy(
    {
      clientID: config.github.clientId,
      clientSecret: config.github.clientSecret,
      callbackURL: config.github.callbackURL,
      scope: ['read:user', 'repo'],
    },
    (accessToken, _refreshToken, profile, done) => {
      // Attach the access token to the user profile for later API calls.
      const user = {
        id: profile.id,
        username: profile.username,
        displayName: profile.displayName,
        avatarUrl: profile.photos?.[0]?.value || null,
        profileUrl: profile.profileUrl,
        accessToken,
      };
      return done(null, user);
    }
  )
);

/* ─── Route-level Guard ───────────────────────────────────────────────── */

/**
 * Middleware that ensures the request is authenticated.
 * Returns 401 JSON if the user has not logged in via GitHub OAuth.
 */
const ensureAuthenticated = (req, res, next) => {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }

  return res.status(401).json({
    success: false,
    error: {
      message:
        'Authentication required. Please log in via /auth/github to access this resource.',
    },
  });
};

module.exports = {
  passport,
  ensureAuthenticated,
};
