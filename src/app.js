/**
 * Express application setup.
 * Configures middleware, session, passport, routes, and error handling.
 */

const express = require('express');
const session = require('express-session');
const config = require('./config/config');
const { passport } = require('./middlewares/auth.middleware');
const githubRoutes = require('./routes/github.routes');
const { globalErrorHandler } = require('./utils/errorHandler');

const app = express();

/* ─── Core Middleware ──────────────────────────────────────────────────── */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ─── Session Configuration ───────────────────────────────────────────── */

app.use(
  session({
    secret: config.session.secret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production', // HTTPS only in production
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);

/* ─── Passport Initialization ─────────────────────────────────────────── */

app.use(passport.initialize());
app.use(passport.session());

/* ─── Health Check ────────────────────────────────────────────────────── */

app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'GitHub Connector API is running.',
    endpoints: {
      authenticate: '/auth/github',
      repos: '/repos',
      reposByUser: '/repos/:username',
      reposByOrg: '/repos/org/:orgName',
      logout: '/auth/logout',
    },
  });
});

/* ─── Routes ──────────────────────────────────────────────────────────── */

app.use('/', githubRoutes);

/* ─── 404 Handler ─────────────────────────────────────────────────────── */

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { message: 'Route not found.' },
  });
});

/* ─── Global Error Handler ────────────────────────────────────────────── */

app.use(globalErrorHandler);

module.exports = app;
