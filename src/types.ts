export type TvSizeCategory = 'todas' | 'compactas' | 'grandes' | '4k-qled';

export interface UsedTvProduct {
  id: string;
  title: string;
  brand: string;
  inches: number;
  category: Exclude<TvSizeCategory, 'todas'>;
  resolution: string;
  panelType: string;
  smartSystem: string;
  conditionGrade: string;
  warranty: string;
  price: number;
  referenceNewPrice?: number;
  availabilityLabel: string;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
  connectivity: string[];
  includedItems: string[];
}

export interface InspectionPoint {
  id: string;
  code: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  state: string;
  rating: number;
  date: string;
  avatar: string;
  topicTag?: string;
  comment: string;
  purchasedModel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}
