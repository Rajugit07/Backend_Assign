/**
 * GitHub Controller.
 * Handles incoming HTTP requests and delegates to the service layer.
 */

const githubService = require('../services/github.service');

/**
 * GET /repos
 * Returns repositories for the authenticated user.
 */
const getRepos = async (req, res, next) => {
  try {
    const { accessToken } = req.user;
    const { per_page, sort, direction, page } = req.query;

    const repos = await githubService.fetchUserRepos(accessToken, {
      perPage: per_page,
      sort,
      direction,
      page,
    });

    return res.status(200).json({
      success: true,
      count: repos.length,
      data: repos.map(formatRepo),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /repos/:username
 * Returns repositories for a given GitHub username.
 */
const getReposByUsername = async (req, res, next) => {
  try {
    const { accessToken } = req.user;
    const { username } = req.params;
    const { per_page, sort, direction, page } = req.query;

    if (!username || username.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: { message: 'Username parameter is required.' },
      });
    }

    const repos = await githubService.fetchReposByUsername(
      accessToken,
      username,
      { perPage: per_page, sort, direction, page }
    );

    return res.status(200).json({
      success: true,
      count: repos.length,
      data: repos.map(formatRepo),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /repos/org/:orgName
 * Returns repositories for a given GitHub organization.
 */
const getOrgRepos = async (req, res, next) => {
  try {
    const { accessToken } = req.user;
    const { orgName } = req.params;
    const { per_page, sort, direction, page } = req.query;

    if (!orgName || orgName.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: { message: 'Organization name parameter is required.' },
      });
    }

    const repos = await githubService.fetchOrgRepos(accessToken, orgName, {
      perPage: per_page,
      sort,
      direction,
      page,
    });

    return res.status(200).json({
      success: true,
      count: repos.length,
      data: repos.map(formatRepo),
    });
  } catch (error) {
    next(error);
  }
};

/* ─── Helpers ──────────────────────────────────────────────────────────── */

/**
 * Shape a raw GitHub repo object into a clean response payload.
 */
const formatRepo = (repo) => ({
  id: repo.id,
  name: repo.name,
  fullName: repo.full_name,
  description: repo.description,
  private: repo.private,
  htmlUrl: repo.html_url,
  cloneUrl: repo.clone_url,
  language: repo.language,
  stargazersCount: repo.stargazers_count,
  forksCount: repo.forks_count,
  openIssuesCount: repo.open_issues_count,
  defaultBranch: repo.default_branch,
  createdAt: repo.created_at,
  updatedAt: repo.updated_at,
});

module.exports = {
  getRepos,
  getReposByUsername,
  getOrgRepos,
};
