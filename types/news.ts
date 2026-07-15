export interface NewsArticle {
  article_id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  source_name: string;
  source_icon: string | null;
  source_url: string;
  link: string;
  pubDate: string;
  creator: string[] | null;
  category: string[];
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  nextPage: string;
  results: NewsArticle[];
}