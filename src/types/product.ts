export interface ProductSpecification {
  parameter: string;
  value: string;
}

export interface ProductDownload {
  title: string;
  file: string;
}

export interface ProductVideo {
  title: string;
  youtube: string;
}

export interface ProductApplication {
  title: string;
  slug: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  slug: string;

  category: string;

  title: string;

  shortDescription: string;

  description: string;

  gallery: string[];

  specifications: ProductSpecification[];

  features: string[];

  applications: ProductApplication[];

  downloads: ProductDownload[];

  tds: ProductDownload[];

  videos: ProductVideo[];

  relatedProducts: string[];

  faq: ProductFAQ[];
}