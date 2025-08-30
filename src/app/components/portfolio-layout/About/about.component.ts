import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SettingsService } from "../../admin-layout/settingsComponent/settings-service";
import { ISettings } from "../../Shared/Models/Settings";
import { environment } from "../../../../environments/environment.development";
@Component({
  selector: "app-about",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./about.component.html", // HTML file
  styleUrls: ["./about.component.css"], // CSS file
})
export class AboutComponent implements OnInit {
  Settings:ISettings ={} as ISettings
    urlImages:string = environment.urlImages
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
