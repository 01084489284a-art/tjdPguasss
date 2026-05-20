export interface Restaurant {
  id: string;
  name: string;
  category: 'korean' | 'japanese' | 'chinese' | 'western';
  description: string;
  image: string;
  quote?: string;
  author?: string;
  tags?: string[];
  topRated?: boolean;
  signature?: string;
  extraInfo?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  koreanName: string;
  description: string;
  price: number;
  image: string;
}

export interface Review {
  quote: string;
  author: string;
}

export interface BookingState {
  guests: number | string;
  date: string;
  time: string | null;
  menus: { [menuId: string]: number };
}

export type ViewType = 'home' | 'restaurant_detail' | 'reservation';
