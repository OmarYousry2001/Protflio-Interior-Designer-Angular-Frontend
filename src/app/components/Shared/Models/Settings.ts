// settings.dto.ts
export interface ISettings {
  id:string;
  location: string;
  phone: string;
  email: string;
  interiorLink: string;   // or WebsiteLink
  aboutMe: string;
  copyrightText: string;
  projectsCompleted: number;
  yearsExperience: number;
  happyClients: number;

  logoName?: string;
  personPhotoName?: string;
  videoName?: string;

  photo?: File;
  personPhoto?: File;
  video?: File;
}
