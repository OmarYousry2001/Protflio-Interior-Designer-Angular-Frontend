import { Component } from '@angular/core';
import { ISettings } from '../../Shared/Models/Settings';
import { environment } from '../../../../environments/environment.development';
import { SettingsService } from '../../admin-layout/settingsComponent/settings-service';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
   Settings:ISettings ={} as ISettings
     urlImages:string = environment.urlImages
  currentYear = new Date().getFullYear();

      constructor(
            private _settingsService:SettingsService
          ){}
  ngOnInit(): void {
    this.getAll()
  }
  getAll()
  {
    this._settingsService.getAll().subscribe({
      next:(response) =>{
        this.Settings =response.data[0];
      },
      error:(er)=>{

      }
    })
  }
}
