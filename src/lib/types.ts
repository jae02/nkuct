export interface Product {
  id: string;
  name: string;
  nameKo: string;
  series: string;
  category: string;
  categoryKo: string;
  description: string;
  descriptionEn?: string;
  applications: string[];
  certifications: string[];
  specs: Record<string, string>;
  image: string;
  featured?: boolean;
}

export interface Solution {
  slug: string;
  title: string;
  titleEn: string;
  icon: string;
  shortDescription: string;
  description: string;
  keyPoints: string[];
  relatedProducts: string[];
  stats: Record<string, string>;
}

export interface Reference {
  id: string;
  client: string;
  clientKo: string;
  project: string;
  location: string;
  year: number;
  ongoing: boolean;
  description: string;
  products: string[];
  scale: string;
  logo: string;
}
