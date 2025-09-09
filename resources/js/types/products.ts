import { CategoryProps } from "./categories";

export interface SimilarProduct {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
}
export interface Product {
  id: string;
  name: string;
  price: number;
  image:string;
  original_price: number;
  rating: number;
  reviewCount: number;
  description: string;
  features: string;
  images: string[];
  status:string;
  in_stock:number;
  category:CategoryProps,
  is_featured:boolean,
  created_at:string
  colors:string;
}
export interface Products{
    data:Product[]
}
export interface RecentSalesProps{
        id: number;
        customer: string;
        email: string;
        product:string;
        date: string;
        amount:number;
        status:string;
}
