import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsService } from '../settings-service';
import { ISettings } from '../../../Shared/Models/Settings';
import { environment } from '../../../../../environments/environment.development';

@Component({
  selector: 'app-settings',
  imports: [RouterLink],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings implements OnInit {
  settings: ISettings[] = [];
  urlImages:string = environment.urlImages


  constructor(private  _settingsService:SettingsService){}

  ngOnInit(): void {
   this.getAll();
  }
  getAll(){
    this._settingsService.getAll().subscribe({
      next:(response) =>{
        this.settings = response.data;
      },
      error:(err) =>{
        console.log(err);
      }

    });
  } 
  


}
