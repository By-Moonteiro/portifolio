import type {
  CertificateId,
  DevelopmentCourseId,
} from "@/components/sections/development/data";

export type GithubActivityCopy = Readonly<{
  locale: string;
  title: string;
  context: string;
  loading: string;
  heatmapLabel: string;
  contributionIntensity: string;
  dayTooltip: Readonly<{ singular: string; plural: string }>;
  less: string;
  more: string;
  totalContributions: string;
  publicRepositories: string;
  noContributions: string;
  contributionsUnavailable: string;
  repositoriesUnavailable: string;
}>;

export type DevelopmentCopy = Readonly<{
  section: Readonly<{
    eyebrow: string;
    title: string;
    description: string;
  }>;
  education: Readonly<{
    category: string;
    status: string;
    course: string;
    institution: string;
    institutionLabel: string;
    degreeTypeLabel: string;
    degreeType: string;
    description: string;
    footerStatus: string;
  }>;
  learning: Readonly<{
    category: string;
    status: string;
    title: string;
    description: string;
    provider: string;
    courses: Readonly<
      Record<
        DevelopmentCourseId,
        Readonly<{
          title: string;
          status: string;
        }>
      >
    >;
    footerLabel: string;
    footerValue: string;
  }>;
  certifications: Readonly<{
    category: string;
    count: string;
    title: string;
    description: string;
    completed: string;
    provider: string;
    certificates: Readonly<Record<CertificateId, Readonly<{ title: string }>>>;
    footerLabel: string;
  }>;
  github: GithubActivityCopy;
}>;
