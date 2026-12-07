export type ProjectType = "fullstack" | "backend" | "other";

export interface ProjectCardCopy {
  number: string;
  category: string;
  typeLabel: string;
  title: string;
  description: string;
  highlights: readonly string[];
}

export type ProjectPreviewContent =
  | { kind: "bookshelf" }
  | {
      kind: "api";
      routes: readonly { method: string; path: string }[];
    };

export interface ProjectDefinition {
  copyKey: keyof ProjectSectionCopy["projects"];
  type: Exclude<ProjectType, "other">;
  status: "WIP" | "DONE";
  year: number;
  stack: readonly string[];
  repo: string;
  documentationUrl?: string;
  slug: string;
  preview: ProjectPreviewContent;
}

export interface Project {
  number: string;
  category: string;
  typeLabel: string;
  title: string;
  type: ProjectType;
  description: string;
  status: "WIP" | "DONE";
  year: number;
  stack: readonly string[];
  repo: string;
  documentationUrl?: string;
  slug: string;
  highlights: readonly string[];
  preview: ProjectPreviewContent;
}

export interface BookshelfPreviewCopy {
  frameLabel: string;
  newBook: string;
  filters: {
    all: string;
    wantToRead: string;
    reading: string;
    read: string;
  };
  books: {
    first: { title: string; author: string; status: string };
    second: { title: string; author: string; status: string };
    third: { title: string; author: string; status: string };
  };
  formTitle: string;
  schemaStatus: string;
  fields: {
    title: string;
    author: string;
    status: string;
    rating: string;
  };
  values: {
    title: string;
    author: string;
    status: string;
    rating: string;
  };
  footer: string;
  database: string;
}

export interface EcommercePreviewCopy {
  routeListLabel: string;
  created: string;
  authToken: string;
  requestLabel: string;
  responseLabel: string;
  guardLabel: string;
  transactionLabel: string;
  guardValue: string;
  transactionValue: string;
  footer: string;
  runtime: string;
}

export interface ProjectSectionCopy {
  section: {
    eyebrow: string;
    title: string;
    count: string;
    note: string;
    technologies: string;
  };
  filters: {
    all: string;
    fullstack: string;
    backend: string;
  };
  actions: {
    repository: string;
    documentation: string;
    details: string;
  };
  doneLabel: string;
  projects: {
    bookshelf: ProjectCardCopy;
    ecommerceApi: ProjectCardCopy;
  };
  preview: {
    bookshelf: BookshelfPreviewCopy;
    ecommerceApi: EcommercePreviewCopy;
  };
}
