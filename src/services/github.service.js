/**
 * GitHub Service layer.
 * Encapsulates business logic for fetching repository data from GitHub.
 */

const { createGitHubClient } = require('../integrations/github.client');
const { GITHUB_ENDPOINTS } = require('../constants/apiEndpoints');
const { AppError } = require('../utils/errorHandler');

/**
 * Fetch repositories for the authenticated user.
 *
 * @param {string} accessToken — GitHub OAuth access token.
 * @param {object} [options]   — Optional query parameters (per_page, sort, etc.).
 * @returns {Promise<object[]>} — Array of repository objects.
 */
const fetchUserRepos = async (accessToken, options = {}) => {
  try {
    const client = createGitHubClient(accessToken);
    const { data } = await client.get(GITHUB_ENDPOINTS.USER_REPOS, {
      params: {
        per_page: options.perPage || 30,
        sort: options.sort || 'updated',
        direction: options.direction || 'desc',
        page: options.page || 1,
      },
    });
    return data;
  } catch (error) {
    handleGitHubError(error, 'fetch authenticated user repositories');
  }
};

/**
 * Fetch public repositories for a specific GitHub user.
 *
 * @param {string} accessToken — GitHub OAuth access token.
 * @param {string} username    — GitHub username.
 * @param {object} [options]   — Optional query parameters.
 * @returns {Promise<object[]>}
 */
const fetchReposByUsername = async (accessToken, username, options = {}) => {
  try {
    const client = createGitHubClient(accessToken);
    const { data } = await client.get(
      GITHUB_ENDPOINTS.REPOS_BY_USERNAME(username),
      {
        params: {
          per_page: options.perPage || 30,
          sort: options.sort || 'updated',
          direction: options.direction || 'desc',
          page: options.page || 1,
        },
      }
    );
    return data;
  } catch (error) {
    handleGitHubError(error, `fetch repositories for user "${username}"`);
  }
};

/**
 * Fetch repositories for a GitHub organization.
 *
 * @param {string} accessToken — GitHub OAuth access token.
 * @param {string} orgName     — GitHub organization name.
 * @param {object} [options]   — Optional query parameters.
 * @returns {Promise<object[]>}
 */
const fetchOrgRepos = async (accessToken, orgName, options = {}) => {
  try {
    const client = createGitHubClient(accessToken);
    const { data } = await client.get(GITHUB_ENDPOINTS.ORG_REPOS(orgName), {
      params: {
        per_page: options.perPage || 30,
        sort: options.sort || 'updated',
        direction: options.direction || 'desc',
        page: options.page || 1,
      },
    });
    return data;
  } catch (error) {
    handleGitHubError(error, `fetch repositories for org "${orgName}"`);
  }
};

/* ─── Helpers ──────────────────────────────────────────────────────────── */

/**
 * Translate Axios / GitHub API errors into AppError instances.
 */
const handleGitHubError = (error, action) => {
  if (error.response) {
    const { status, data } = error.response;
    const msg = data?.message || 'Unknown GitHub API error';

    switch (status) {
      case 401:
        throw new AppError(
          `Authentication failed while trying to ${action}. Token may be expired.`,
          401
        );
      case 403:
        throw new AppError(
          `Access forbidden while trying to ${action}. ${msg}`,
          403
        );
      case 404:
        throw new AppError(
          `Resource not found while trying to ${action}. ${msg}`,
          404
        );
      default:
        throw new AppError(
          `GitHub API error (${status}) while trying to ${action}. ${msg}`,
          status
        );
    }
  }

  if (error.code === 'ECONNABORTED') {
    throw new AppError(
      `Request timed out while trying to ${action}. Please try again.`,
      504
    );
  }

  throw new AppError(`Failed to ${action}. ${error.message}`, 500);
};

module.exports = {
  fetchUserRepos,
  fetchReposByUsername,
  fetchOrgRepos,
};
