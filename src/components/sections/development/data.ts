export type DevelopmentCourseId = "uiDesign" | "tailwindCss" | "nextjs";

export const developmentCourses: readonly {
  id: DevelopmentCourseId;
  status: "inProgress" | "planned";
}[] = [
  { id: "uiDesign", status: "inProgress" },
  { id: "tailwindCss", status: "planned" },
  { id: "nextjs", status: "planned" },
];

export type CertificateId = "reactTypeScript" | "reactComplete";

export const certificates: readonly {
  id: CertificateId;
  url: string;
}[] = [
  {
    id: "reactTypeScript",
    url: "https://www.origamid.com/certificate/87587311f1",
  },
  {
    id: "reactComplete",
    url: "https://www.origamid.com/certificate/a96694cf94",
  },
];

export const featuredCertificates = certificates.slice(0, 2);

export const githubUsername = "By-Moonteiro";
export const githubProfileUrl = `https://github.com/${githubUsername}`;
export const githubCalendarTimeZone = "America/Bahia";
