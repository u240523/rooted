export interface Producer {
  id: string;
  name: string;
  description: string;
  type: string;
  address: string;
  county: string;
  latitude: number;
  longitude: number;
  categories: string[];
  openingHours: string;
  imageUrl: string;
  website: string;
  phone: string;
  sustainabilityTags: string[];
}