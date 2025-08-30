import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, Location } from "@angular/common";
import { ProjectService } from '../project-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { CategoryService } from '../../categoryComponent/category-service';
import { ICategory } from '../../../Shared/Models/Category';
import { environment } from '../../../../../environments/environment.development';
import { FileValidators } from '../../../Shared/validators/filevalidators';
import { IImage } from '../../../Shared/Models/Image';

@Component({
  selector: 'app-add-project',
  imports: [ReactiveFormsModule , CommonModule],
  templateUrl: './add-project.html',
  styleUrl: './add-project.css'
})
export class AddProject implements OnInit {
  ProjectId: string | null = null;
  categories: ICategory[] = [];
  formGroup!:FormGroup
  isUpdate:boolean=false;
  currentYear: number = new Date().getFullYear();
ImagesPreviewUrl: { imgName?: string; file?: File; previewUrl: string; isCover: boolean }[] = [];



  urlImages:string = environment.urlImages

  constructor(
    private _activeRoute: ActivatedRoute,
    private _route: Router,
    private _location: Location,
    private _projectService:ProjectService,
    private _categoryService:CategoryService,
    private _fb: FormBuilder,
    private _toaService: ToastrService
  ){}
  ngOnInit(): void {
    this._activeRoute.paramMap.subscribe((params) =>{
      var id  = params.get('id');
      if(id)
      {
        this._projectService.getById(id).subscribe({
          next:(response)=>{
          this.isUpdate=true;
            this.ProjectId = response.data.id;
            
            const category = this.categories.find(c => c.name === response.data.categoryName);
            this.formGroup.patchValue({
               ...response.data,
              categoryId: category ? category.id : null
               });

            if(response.data.images.length>0 && response.data.images)
            {
            this.ImagesPreviewUrl=response.data.images.map((img:IImage)=>({
              imgName:img.imgName,
              previewUrl: this.urlImages + img.imgName,
              isCover:img.isCover
              
            }))
            }
           
            
          },
          error:(er)=>{
          this._toaService.error("Failed to load Project", "Error");
          }
        })

      }
    })
this.formValidation();
this.getAllCategories();

  }

  formValidation()
  {
    this.formGroup=this._fb.group({
      title:['' ,[Validators.required,Validators.minLength(2) , Validators.maxLength(100)]],
      description:['' ,[Validators.required,Validators.minLength(10) , Validators.maxLength(1000)]],
      clientName:['' ,[Validators.required,Validators.minLength(2),Validators.maxLength(100)]],
      year:['' ,[Validators.required,Validators.min(2010),Validators.max(this.currentYear)]],
      location:['' ,[Validators.required,Validators.minLength(2),Validators.maxLength(100)]],
      categoryId:['' ,[Validators.required]],
      Photos:[null , [FileValidators.maxFileSize(5) , FileValidators.allowedExtensions(['.jpg', '.jpeg', '.png', '.webp'])]],
    })

  } 

// Getters 
get _title() {
  return this.formGroup.get('title');
}

get _description() {
  return this.formGroup.get('description');
}

get _clientName() {
  return this.formGroup.get('clientName');
}

get _year() {
  return this.formGroup.get('year');
}

get _Location() {
  return this.formGroup.get('location');
}

get _photos() {
  return this.formGroup.get('photos');
}

get _categoryId() {
  return this.formGroup.get('categoryId');
}

get _hasCover(): boolean {
  return this.ImagesPreviewUrl.some(img => img.isCover);
}




  getAllCategories()
  {
    this._categoryService.getAll().subscribe({
      next: (response) => {
        this.categories = response.data;
      },
      error: (err) => {
        console.log(err);
        this._toaService.error("Failed to load categories", "Error");
      },
    });

  }

    goBack() {
    this._location.back();
  }
  onFileSelected(event: any) {
  if (event.target.files && event.target.files.length > 0) {
    const files = Array.from(event.target.files) as File[];
    
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        this.ImagesPreviewUrl.push({
          file: file,
          previewUrl: reader.result as string,
            isCover: false
          
        });
      };
      reader.readAsDataURL(file);
    });

    this.formGroup.patchValue({ photos: files });
  }
}

removeImage(img: any) {
  const index = this.ImagesPreviewUrl.indexOf(img);
  if(index > -1) {
    this.ImagesPreviewUrl.splice(index, 1);
  }
}

onSubmit() {
 const hasCover = this.ImagesPreviewUrl.some(img => img.isCover);

  if (!hasCover) {
    this._toaService.error("Please select a cover image", "Error");
    return;
  }

 


  if(this.formGroup.valid) {
     console.log('FormGroup values:', this.formGroup.value); 
    const formData = new FormData();
    formData.append('Title', this.formGroup.get('title')?.value);
    formData.append('Description', this.formGroup.get('description')?.value);
    formData.append('ClientName', this.formGroup.get('clientName')?.value);
    formData.append('Year', this.formGroup.get('year')?.value);
    formData.append('Location', this.formGroup.get('location')?.value);
    formData.append('CategoryId', this.formGroup.get('categoryId')?.value);



  this.ImagesPreviewUrl.forEach((img, index) => {
  if (img.file) {
    // new image
    formData.append('Photos', img.file as Blob);
    formData.append(`Images[${index}].IsCover`, String(img.isCover));
  } else if (img.imgName) {
    // old image
    formData.append(`Images[${index}].ImgName`, img.imgName);
    formData.append(`Images[${index}].IsCover`, String(img.isCover));
  }
});

 
    



if (this.isUpdate && this.ProjectId) {
      formData.append('Id', this.ProjectId);
        this._projectService.update(formData).subscribe({
      next: () => {
         this._toaService.success("Project updated successfully", 'success')
         this._route.navigate(['/admin/project'])
      } ,
      error: (er) => this._toaService.error(er.error.message , 'Failed')
    });
    }
    else{
      this._projectService.create(formData).subscribe({
      next: () =>{
     this._toaService.success("Project created successfully", 'success')
    this._route.navigate(['/admin/project'])
      } ,
      error: () => this._toaService.error("Failed to created project" , 'Failed')

    }
  
  )}
}


}

setCover(index: number) {
  this.ImagesPreviewUrl.forEach((img, i) => {
    img.isCover = (i === index); 
  });
}
}
