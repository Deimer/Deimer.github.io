export type GitHubRepo = {
    name: string;
    description: string | null;
    url: string;
    language: string | null;
    stars: number;
    forks: number;
    pushedAt: string;
    topics: string[];
};

export const githubUser = 'Deimer';
export const githubProfile = `https://github.com/${githubUser}`;

const excluded = new Set(['deimer.github.io', 'deimer']);

type ApiRepo = {
    name: string;
    description: string | null;
    html_url: string;
    language: string | null;
    stargazers_count: number;
    forks_count: number;
    pushed_at: string;
    topics?: string[];
    fork: boolean;
    archived: boolean;
    private: boolean;
};

let cache: Promise<GitHubRepo[]> | undefined;

async function load(): Promise<GitHubRepo[]> {
    const fixture = process.env.GITHUB_REPOS_FIXTURE;
    let data: ApiRepo[];
    try {
        if (fixture) {
            const { readFile } = await import('node:fs/promises');
            data = JSON.parse(await readFile(fixture, 'utf8'));
        } else {
            const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'deimer.github.io' };
            if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
            const response = await fetch(`https://api.github.com/users/${githubUser}/repos?per_page=100&sort=pushed`, {
                headers,
                signal: AbortSignal.timeout(10000)
            });
            if (!response.ok) {
                console.warn(`[github] repos request failed with ${response.status}`);
                return [];
            }
            data = await response.json();
        }
    } catch (error) {
        console.warn('[github] repos unavailable', error);
        return [];
    }
    if (!Array.isArray(data)) return [];
    return data
        .filter((repo) => !repo.fork && !repo.archived && !repo.private && !excluded.has(repo.name.toLowerCase()))
        .sort((a, b) => b.stargazers_count - a.stargazers_count || Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
        .slice(0, 6)
        .map((repo) => ({
            name: repo.name,
            description: repo.description,
            url: repo.html_url,
            language: repo.language,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            pushedAt: repo.pushed_at,
            topics: repo.topics ?? []
        }));
}

export function getGitHubRepos() {
    cache ??= load();
    return cache;
}
