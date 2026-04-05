/**
 * GitHub Routes.
 * Defines authentication and repository endpoints.
 */

const { Router } = require('express');
const { passport, ensureAuthenticated } = require('../middlewares/auth.middleware');
const githubController = require('../controllers/github.controller');

const router = Router();

/* ─── Authentication Routes ───────────────────────────────────────────── */

/**
 * GET /auth/github
 * Initiates the GitHub OAuth 2.0 flow.
 */
router.get(
  '/auth/github',
  passport.authenticate('github', { scope: ['read:user', 'repo'] })
);

/**
 * GET /auth/github/callback
 * GitHub redirects here after user authorizes the app.
 */
router.get(
  '/auth/github/callback',
  passport.authenticate('github', { failureRedirect: '/auth/failure' }),
  (_req, res) => {
    res.redirect('/auth/success');
  }
);

/**
 * GET /auth/success
 * Returns the authenticated user's profile info.
 */
router.get('/auth/success', ensureAuthenticated, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Successfully authenticated with GitHub.',
    user: {
      id: req.user.id,
      username: req.user.username,
      displayName: req.user.displayName,
      avatarUrl: req.user.avatarUrl,
      profileUrl: req.user.profileUrl,
    },
  });
});

/**
 * GET /auth/failure
 * Returned when OAuth authentication fails.
 */
router.get('/auth/failure', (_req, res) => {
  res.status(401).json({
    success: false,
    error: { message: 'GitHub authentication failed. Please try again.' },
  });
});

/**
 * GET /auth/logout
 * Logs the user out and destroys the session.
 */
router.get('/auth/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);

    req.session.destroy((sessionErr) => {
      if (sessionErr) return next(sessionErr);

      res.status(200).json({
        success: true,
        message: 'Successfully logged out.',
      });
    });
  });
});

/* ─── Repository Routes (protected) ──────────────────────────────────── */

/**
 * GET /repos
 * Fetch repositories for the authenticated user.
 * Query params: per_page, sort, direction, page
 */
router.get('/repos', ensureAuthenticated, githubController.getRepos);

/**
 * GET /repos/org/:orgName
 * Fetch repositories for a GitHub organization.
 * NOTE: This route MUST come before /repos/:username to avoid matching "org" as a username.
 */
router.get('/repos/org/:orgName', ensureAuthenticated, githubController.getOrgRepos);

/**
 * GET /repos/:username
 * Fetch repositories for a specific GitHub user.
 */
router.get('/repos/:username', ensureAuthenticated, githubController.getReposByUsername);

module.exports = router;
