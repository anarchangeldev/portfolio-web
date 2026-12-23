import { siteConfig } from '@/config/content';

export type ContributionLevel = 'NONE' | 'FIRST_QUARTILE' | 'SECOND_QUARTILE' | 'THIRD_QUARTILE' | 'FOURTH_QUARTILE';

export type ContributionDay = {
  contributionCount: number;
  contributionLevel: ContributionLevel;
  date: string;
};

export type ContributionWeek = {
  contributionDays: ContributionDay[];
};

export async function fetchContributions(): Promise<ContributionWeek[] | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `query {
          user(login: "${siteConfig.githubUsername}") {
            contributionsCollection {
              contributionCalendar {
                weeks {
                  contributionDays {
                    contributionCount
                    contributionLevel
                    date
                  }
                }
              }
            }
          }
        }`,
      }),
      next: { revalidate: 86400 },
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data?.data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? null;
  } catch {
    return null;
  }
}
