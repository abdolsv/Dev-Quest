import { MOCK_GITHUB_REPOS } from "../constants";
import { GithubRepo } from "../types";

// This is a mock service to simulate fetching data from the GitHub API.
// In a real application, this would make an actual HTTP request.

export const fetchUserRepos = (username: string): Promise<GithubRepo[]> => {
    console.log(`Fetching mock repos for user: ${username}`);
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(MOCK_GITHUB_REPOS);
        }, 1000); // Simulate network delay
    });
};
