/**
 * GitHub API HTTP client factory.
 * Returns a pre-configured Axios instance authenticated with the given token.
 */

const axios = require('axios');
const { GITHUB_API_BASE_URL } = require('../constants/apiEndpoints');

/**
 * Create an Axios instance configured for the GitHub REST API.
 *
 * @param {string} accessToken — GitHub OAuth access token.
 * @returns {import('axios').AxiosInstance}
 */
const createGitHubClient = (accessToken) => {
  if (!accessToken) {
    throw new Error('Access token is required to create a GitHub API client.');
  }

  return axios.create({
    baseURL: GITHUB_API_BASE_URL,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    timeout: 10000, // 10 seconds
  });
};

module.exports = { createGitHubClient };
