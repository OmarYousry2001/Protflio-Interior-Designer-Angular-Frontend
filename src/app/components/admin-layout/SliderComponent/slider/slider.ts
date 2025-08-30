import { Component } from '@angular/core';
import { ISlider } from '../../../Shared/Models/Slider';
import { SliderService } from '../slider-service';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';
import { environment } from '../../../../../environments/environment.development';

@Component({
  selector: 'app-slider',
  imports: [RouterLink],
  templateUrl: './slider.html',
  styleUrl: './slider.css'
})
export class Slider {
 Sliders: ISlider[] = [];
   urlImages:string = environment.urlImages
  constructor(
    private _sliderService: SliderService,
    private _toaService: ToastrService
  ) {}
  ngOnInit(): void {
    this._sliderService.getAll().subscribe({
      next: (response) => {
        this.Sliders = response.data;
      },
      error: (err) => {
        console.log(err);
        this._toaService.error("Failed to load Sliders", "Error");
      },
    });
  }
  delete(id: string )
  {
    this._sliderService.Delete(id).subscribe({  
      next:(response) =>{
        this.Sliders =  this.Sliders.filter(c => c.id !== id);
        this._toaService.success(response.message, "Success");
      },
      error:(err) =>{
        console.log(err);
        this._toaService.error("Failed to delete Slider", "Error");
      }
  
    }); 

  }
}
