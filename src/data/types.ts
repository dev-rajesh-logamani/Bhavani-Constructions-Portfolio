export interface ProjectMedia {
  id: string;
  src: string;
  filename: string;
  type: "photo" | "video";
  duration?: string;
  captureDate?: string;
  uploader?: string;
  caption?: string;
  dims?: string;
  width?: number;
  height?: number;
}

export interface Project {
  slug: string;
  title: string;
  titleTa?: string;
  date: string; // e.g., "Nov 2026"
  sortDate: string; // YYYY-MM for sorting
  year: string; // e.g., "2026"
  location: string;
  locationTa?: string;
  category: string;
  categoryTa?: string;
  status: string;
  statusTa?: string;
  summary: string;
  summaryTa?: string;
  featured?: boolean;
  cover: string;
  mediaCount: number;
  media: ProjectMedia[];
}
