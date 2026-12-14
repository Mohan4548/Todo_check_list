import type { GitHubBranchResponse, GitHubInfoResponse, GitHubRepoResponse } from "../types/github";

const username = "Mohan4548";
const repo = "Todo_check_list";
const branch = "main";

const repoURL = `https://api.github.com/repos/${username}/${repo}`;
const branchURL = `${repoURL}/branches/${branch}`;

// default value in case of error
const EMPTY_GITHUB_INFO = {
  repoData: {},
  branchData: {},
} as GitHubInfoResponse;

/**
 * Function to fetch GitHub repository and branch information.
 * @returns {Promise<GitHubInfoResponse>} Promise that resolves to an object containing repository and branch data.
 */
export const fetchGitHubInfo = async (): Promise<GitHubInfoResponse> => {
  try {
    const [repoResponse, branchResponse] = await Promise.all([fetch(repoURL), fetch(branchURL)]);

    if (repoResponse.ok && branchResponse.ok) {
      const [repoData, branchData] = await Promise.all([
        repoResponse.json() as Promise<GitHubRepoResponse>,
        branchResponse.json() as Promise<GitHubBranchResponse>,
      ]);

      return {
        repoData,
        branchData,
      };
    }

    // Fail quietly on rate limits or missing public metadata so production UI stays clean
    console.warn(
      `GitHub metadata unavailable (${repoResponse.status}, ${branchResponse.status}).`,
    );
    return EMPTY_GITHUB_INFO;
  } catch (error: unknown) {
    console.warn("GitHub fetch skipped:", error instanceof Error ? error.message : error);
    return EMPTY_GITHUB_INFO;
  }
};
