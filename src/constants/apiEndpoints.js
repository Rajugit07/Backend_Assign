/**
 * GitHub API endpoint constants.
 * Centralizes all external API URLs used by the GitHub connector.
 */

const GITHUB_API_BASE_URL = 'https://api.github.com';

const GITHUB_ENDPOINTS = {
  /** Repositories for the authenticated user */
  USER_REPOS: '/user/repos',

  /** Repositories for a specific user — replace :username */
  REPOS_BY_USERNAME: (username) => `/users/${username}/repos`,

  /** Repositories for an organization — replace :org */
  ORG_REPOS: (org) => `/orgs/${org}/repos`,

  /** Authenticated user profile */
  USER_PROFILE: '/user',
};

module.exports = {
  GITHUB_API_BASE_URL,
  GITHUB_ENDPOINTS,
};
