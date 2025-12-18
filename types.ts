
export interface PageContent {
  id: number;
  title: string;
  subtitle?: string;
  image: string;
  sections: {
    heading: string;
    body: string;
  }[];
  footer?: string;
}

export interface CodePage {
  originalPageId: number;
  code: string;
}
