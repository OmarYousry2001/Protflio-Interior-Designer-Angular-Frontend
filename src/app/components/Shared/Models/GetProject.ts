import { IImage } from "./Image";

export interface IGetProject {
  id: string;             // Guid ≈ string
  title: string;         // Required, 2-100 chars
  description: string;   // Required, 10-1000 chars
  clientName: string;    // Required, 2-100 chars
  year: number;          // Required, >= 2010
  location: string;      // Required, 2-100 chars
  images: IImage[];    // Array of images
  categoryName: string;  // Required, 2-100 chars
}