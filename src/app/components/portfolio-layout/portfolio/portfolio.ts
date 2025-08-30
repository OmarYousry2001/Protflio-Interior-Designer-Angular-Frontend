import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { PortfolioItem } from "../../Shared/Models/PortfolioItem";
import { CategoryService } from "../../admin-layout/categoryComponent/category-service";
import { ProjectService } from "../../admin-layout/projectComponent/project-service";
import { ICategory } from "../../Shared/Models/Category";
import { IGetProject } from "../../Shared/Models/GetProject";
import { environment } from "../../../../environments/environment.development";

@Component({
  selector: "app-portfolio",
  imports: [CommonModule, FormsModule],
  templateUrl: "./portfolio.html",
  styleUrl: "./portfolio.css",
})
export class Portfolio implements OnInit {
  categories: ICategory[] = [];
  projects: IGetProject[] = [];
  CoverImage: string = "";
  currentImageIndex: number = 0;

  activeFilter = "all";
  lightboxActive = false;
  uploadModalActive = false;
  selectedItem: IGetProject | null = null;
  allLoaded = false;

  newProject = {
    title: "",
    category: "residential",
    client: "",
    location: "",
    year: new Date().getFullYear(),
    description: "",
    image: "",
  };
  urlImages = environment.urlImages;
  constructor(
    private _categoryService: CategoryService,
    private _projectService: ProjectService
  ) {}
  ngOnInit(): void {
    this.getAllCategories();
    this.getAllProjects();
  }
  getAllCategories() {
    this._categoryService.getAll().subscribe({
      next: (response) => {
        this.categories = response.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getAllProjects() {
    this._projectService.getAll().subscribe({
      next: (response) => {
        this.projects = response.data.map((p) => {
          if (p.images?.length) {
            const coverIndex = p.images.findIndex((img) => img.isCover);
            if (coverIndex > 0) {
              const coverImage = p.images.splice(coverIndex, 1)[0];
              p.images.unshift(coverImage);
            }
          }
          return p;
        });
        console.log(this.projects);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  setFilter(filter: string, categoryId?: string) {
    this.activeFilter = filter;

    if (filter === "all") {
      this.getAllProjects();
    } else if (categoryId) {
      this._projectService.getByCategoryId(categoryId).subscribe({
        next: (response) => {
          this.projects = response.data.map((p) => {
            if (p.images?.length) {
              const coverIndex = p.images.findIndex((img) => img.isCover);
              if (coverIndex > 0) {
                const coverImage = p.images.splice(coverIndex, 1)[0];
                p.images.unshift(coverImage);
              }
            }
            return p;
          });
        },
        error: (err) => console.log(err),
      });
    }
  }

  openUploadModal() {
    this.uploadModalActive = true;
    document.body.style.overflow = "hidden";
  }

  closeUploadModal() {
    this.uploadModalActive = false;
    document.body.style.overflow = "auto";
    this.resetForm();
  }

  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (file) {
      // In a real app, you would upload the file to a server
      // For demo purposes, we'll use a placeholder
      this.newProject.image =
        "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800";
    }
  }

  resetForm() {
    this.newProject = {
      title: "",
      category: "residential",
      client: "",
      location: "",
      year: new Date().getFullYear(),
      description: "",
      image: "",
    };
  }

  loadMore() {
    // Simulate loading more items
    this.allLoaded = true;
  }

  openLightbox(item: IGetProject) {
    this.selectedItem = item;
    this.currentImageIndex = 0;
    this.lightboxActive = true;
    document.body.style.overflow = "hidden"; // prevent scrolling while Lightbox is open
  }

  closeLightbox() {
    this.lightboxActive = false;
    this.selectedItem = null;
    document.body.style.overflow = "auto";
  }

  nextImage() {
    if (!this.selectedItem) return;
    this.currentImageIndex =
      (this.currentImageIndex + 1) % this.selectedItem.images.length;
  }

  prevImage() {
    if (!this.selectedItem) return;
    this.currentImageIndex =
      (this.currentImageIndex - 1 + this.selectedItem.images.length) %
      this.selectedItem.images.length;
  }
}
