import { Component, HostListener, OnInit } from '@angular/core';
import { SettingsService } from '../../admin-layout/settingsComponent/settings-service';
import { ISettings } from '../../Shared/Models/Settings';
import { environment } from '../../../../environments/environment.development';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})

export class Header  implements OnInit{
    Settings:ISettings ={} as ISettings
      urlImages:string = environment.urlImages
    constructor(
      private _settingsService:SettingsService
    ){}
  isScrolled = false;
  isMenuOpen = false;

  logoText = "Mostafa Mahmoud";
  displayedText = "";
  private textIndex = 0;
  private isDeleting = false;
  private typingSpeed = 150; 

  ngOnInit() {
        this.typeEffect();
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
  @HostListener("window:scroll", ["$event"])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 50;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  private typeEffect() {
    const fullText = this.logoText;

    if (this.isDeleting) {
      this.displayedText = fullText.substring(0, this.textIndex--);
    } else {
      this.displayedText = fullText.substring(0, this.textIndex++);
    }


    if (!this.isDeleting && this.textIndex === fullText.length + 1) {
      this.isDeleting = true;
      this.typingSpeed = 100;
    }

    else if (this.isDeleting && this.textIndex === 0) {
      this.isDeleting = false;
      this.typingSpeed = 150;
    }

    setTimeout(() => this.typeEffect(), this.typingSpeed);
  }
}
