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
  category:string;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  description: string;
  features: string;
  images: string[];
//   colors: {
//     name: string;
//     value: string;
//   }[];
//   sizes: string[];
//   inStock: boolean;
  status:string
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
