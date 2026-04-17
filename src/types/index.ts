export interface AITool {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  image: string;
  category: string;
  tags: string[];
  link: string;
  featured: boolean;
  trending: boolean;
  dateAdded: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  date: string;
  link: string;
  image?: string;
}