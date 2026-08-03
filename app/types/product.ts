export type Product = {

  id: string;

  name: string;

  price: number;

  description: string;

  fabric: string;

  fit: string;

  sizes: string[];

  colors?: string[];

  image?: string;

  image_url?: string;

  images: string[];

  stock_s: number;

  stock_m: number;

  stock_l: number;

  stock_xl: number;

  stock_xxl: number;

  featured?: boolean;

  limited?: boolean;

  createdAt?: Date;

};




export type CartProduct = {

  id: string;

  name: string;

  price: number;

  image: string;

  size: string;

  quantity: number;

  stock: number;

};