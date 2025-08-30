export interface IProject {
  id: string;           // Guid ≈ string
  title: string;
  description: string;
  clientName: string;
  year: number;
  location: string;
  photos?: File[]; // IFormFileCollection ≈ File[]
  imageName?: string[];
  categoryId: string; // Guid ≈ string
}