import { Component, OnInit } from '@angular/core';
import { SettingsService } from '../settings-service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { CommonModule, Location } from "@angular/common";
import { environment } from '../../../../../environments/environment.development';
import { FileValidators } from '../../../Shared/validators/filevalidators';

@Component({
  selector: 'app-update-settings',
  imports: [ReactiveFormsModule , CommonModule],
  templateUrl: './update-settings.html',
  styleUrl: './update-settings.css'
})
export class UpdateSettings implements OnInit {
  settingsId!:string ;
  formGroup!:FormGroup
 


  logoPreviewUrl?: string;
  personPhotoPreviewUrl?: string;
  videoPreviewUrl?: string;

  logoUrl?: string;
  personPhotoUrl?: string;
  videoUrl?: string;
  urlImages:string = environment.urlImages


  constructor(
    private _settingsService:SettingsService,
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
        this.settingsId = id;
        this._settingsService.getById(id).subscribe({
          next:(response) =>{
               this.formGroup.patchValue(response.data);

           if (response.data.logoName) {
            this.logoPreviewUrl = `${this.urlImages}${response.data.logoName}`;
            this.logoUrl = response.data.logoName;
          }
          if (response.data.personPhotoName) {
            this.personPhotoPreviewUrl = `${this.urlImages}${response.data.personPhotoName}`;
            this.personPhotoUrl = response.data.personPhotoName;
          }
          if (response.data.videoName) {
            this.videoPreviewUrl = `${this.urlImages}${response.data.videoName}`;
            this.videoUrl = response.data.videoName;
          }
            
      
          },
          error:(err) =>{
            console.log(err);
            this._toaService.error("Failed to load settings", "Error");
          }
  
        });
        this.formValidation();

      }

    })
    
  }
  formValidation()
  {
    this.formGroup=this._fb.group({
      location:['',[Validators.required,Validators.minLength(2),Validators.maxLength(100)  ]],
      phone:['' ,[Validators.required,  Validators.pattern(/^0\d{10}$/)] ],
      email:['' ,[Validators.required, Validators.email]],
      interiorLink:['',[Validators.required]],
      aboutMe:['',[Validators.required,Validators.minLength(10),Validators.maxLength(1000)]],
      copyrightText:['',[Validators.required,Validators.minLength(2),Validators.maxLength(100)]],
      projectsCompleted:['',[Validators.required,Validators.min(2), Validators.max(1000)]],
      yearsExperience:['',[Validators.required,Validators.min(2), Validators.max(100)]],
      happyClients:['',[Validators.required,Validators.min(2),Validators.max(1000)]],
      logo:[null , [FileValidators.maxFileSize(5) , FileValidators.allowedExtensions(['.jpg', '.jpeg', '.png', '.webp'])]],
      personPhoto:['',[FileValidators.maxFileSize(5) , FileValidators.allowedExtensions(['.jpg', '.jpeg', '.png', '.webp'])]],
      video:['',[FileValidators.maxFileSize(50) , FileValidators.allowedExtensions(['.mp4', '.avi', '.mov'])]],
    })
  }


  get _locationCtrl() { return this.formGroup.get('location'); }
  get _phone() { return this.formGroup.get('phone'); }
  get _email() { return this.formGroup.get('email'); }
  get _interiorLink() { return this.formGroup.get('interiorLink'); }
  get _aboutMe() { return this.formGroup.get('aboutMe'); }
  get _copyrightText() { return this.formGroup.get('copyrightText'); }
  get _projectsCompleted() { return this.formGroup.get('projectsCompleted'); }
  get _yearsExperience() { return this.formGroup.get('yearsExperience'); }
  get _happyClients() { return this.formGroup.get('happyClients'); }
  get _logo() { return this.formGroup.get('photo'); }
  get _personPhoto() { return this.formGroup.get('personPhoto'); }
  get _video() { return this.formGroup.get('video'); }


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
        if (controlName === 'logo') {
          this.logoPreviewUrl = reader.result as string;
        } else if (controlName === 'personPhoto') {
          this.personPhotoPreviewUrl = reader.result as string;
        }
      };
      reader.readAsDataURL(file);
    }

    if (file.type.startsWith('video')) {
      this.videoPreviewUrl = URL.createObjectURL(file);
    }
  }
}


onSubmit() {
  if (this.formGroup.valid) {
    const formData = new FormData();
    formData.append('Id', this.settingsId);
    formData.append('Location', this.formGroup.get('location')?.value);
    formData.append('Phone', this.formGroup.get('phone')?.value);
    formData.append('Email', this.formGroup.get('email')?.value);
    formData.append('InteriorLink', this.formGroup.get('interiorLink')?.value);
    formData.append('AboutMe', this.formGroup.get('aboutMe')?.value);
    formData.append('CopyrightText', this.formGroup.get('copyrightText')?.value);
    formData.append('ProjectsCompleted', this.formGroup.get('projectsCompleted')?.value);
    formData.append('YearsExperience', this.formGroup.get('yearsExperience')?.value);
    formData.append('HappyClients', this.formGroup.get('happyClients')?.value);

    formData.append('LogoName', this.logoUrl?? '' );
    formData.append('PersonPhotoName', this.personPhotoUrl ?? '');
    formData.append('VideoName', this.videoUrl?? '');

    const logo = this.formGroup.get('logo')?.value;
    if (logo) formData.append('Photo', logo);

    const personPhoto = this.formGroup.get('personPhoto')?.value;
    if (personPhoto) formData.append('PersonPhoto', personPhoto);

    const video = this.formGroup.get('video')?.value;
    if (video) formData.append('Video', video);

    this._settingsService.update(formData).subscribe({
      next: (response) => {
        this._toaService.success("Settings updated successfully","Success");
        this._router.navigate(['/admin/settings']);
      },
      error: (err) => {
        console.log(err);
        this._toaService.error("Failed to update settings","Error");
      }
    });
  } else {
    this.formGroup.markAllAsTouched();
  }
}


}
