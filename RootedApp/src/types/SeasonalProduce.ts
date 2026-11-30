export interface SeasonalProduce {
  id: string;
  name: string;
  category: 'Fruit' | 'Vegetables' | 'Herbs';
  months: number[];
  transitionMonths: number[];
  storageMonths: number[];
  description: string;
  storageTips: string;
  imageUrl: string;
  source: string;
}