import { CommonModule, Location } from "@angular/common";
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { environment } from '../../../../../environments/environment.development';
import { SliderService } from '../slider-service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FileValidators } from '../../../Shared/validators/filevalidators';

@Component({
  selector: 'app-add-slider',
  imports: [ReactiveFormsModule , CommonModule],
  templateUrl: './add-slider.html',
  styleUrl: './add-slider.css'
})
export class AddSlider {
  sliderId!:string ;
  formGroup!:FormGroup
   isUpdate:boolean=false;
 


  imgPreviewUrl?: string;
  personPhotoPreviewUrl?: string;
  videoPreviewUrl?: string;

 imgUrl?: string;
  personPhotoUrl?: string;
  videoUrl?: string;
  urlImages:string = environment.urlImages


  constructor(
    private _sliderService:SliderService,
    private _activatedRoute:ActivatedRoute,
    private _fb:FormBuilder ,
    private _router:Router, 
    private _location:Location, 
    private _toaService: ToastrService
   ){}


  ngOnInit(): void {
    this._activatedRoute.paramMap.subscribe((params) =>{
      var id = params.get("id");
      if(id)
      {
        this.isUpdate=true;
        this.sliderId = id;
        this._sliderService.getById(id).subscribe({
          next:(response) =>{
               this.formGroup.patchValue(response.data);
               

           if (response.data.imgPath) {
            this.imgPreviewUrl = `${this.urlImages}${response.data.imgPath}`;
            this.imgUrl = response.data.imgPath;
          }
         
      
            
      
          },
          error:(err) =>{
            console.log(err);
            this._toaService.error("Failed to load sliders", "Error");
          }
  
        });
        

      }

    })
    this.formValidation();
  }
  formValidation()
  {
    this.formGroup=this._fb.group({
      order:['',[Validators.required,Validators.min(1), Validators.max(20)]],
      img:[null , [FileValidators.maxFileSize(5) , FileValidators.allowedExtensions(['.jpg', '.jpeg', '.png', '.webp'])]],

    })
  }


  get _order() { return this.formGroup.get('order'); }
  get _img() { return this.formGroup.get('img'); }


     goBack() {
    this._location.back();
  }

onFileSelected(event: any, controlName: string) {
  if (event.target.files && event.target.files.length > 0) {
    const file = event.target.files[0];
    this.formGroup.patchValue({ [controlName]: file });

    const reader = new FileReader();

    if (file.type.startsWith('image')) {
      reader.onload = () => {
        if (controlName === 'img') {
          this.imgPreviewUrl = reader.result as string;
        } 
      };
      reader.readAsDataURL(file);
    }

       this.formGroup.patchValue({ img: file });
  }
}


onSubmit() {
  if (this.formGroup.valid) {
    const formData = new FormData();

    formData.append('Order', this.formGroup.get('order')?.value);

    formData.append('ImgPath', this.imgUrl?? '' );

    const img = this.formGroup.get('img')?.value;
    if (img) formData.append('Img', img);

    if(this.isUpdate && this.sliderId)
    {
     formData.append('Id', this.sliderId);
    this._sliderService.update(formData).subscribe({
      next: (response) => {
        this._toaService.success("Slider updated successfully","Success");
        this._router.navigate(['/admin/slider']);
      },
      error: (err) => {
        this._toaService.error("Failed to update Slider","Error");
      }
    });
    }
    else
    {
       this._sliderService.create(formData).subscribe({
      next: (response) => {
        this._toaService.success("Slider create successfully","Success");
        this._router.navigate(['/admin/slider']);
      },
      error: (err) => {
        console.log(err);
        this._toaService.error("Failed to create Slider","Error");
      }
    });
    }

  } else {
    this.formGroup.markAllAsTouched();
  }
}


}
