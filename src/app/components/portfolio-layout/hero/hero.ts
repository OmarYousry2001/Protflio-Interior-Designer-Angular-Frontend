import { Component, OnDestroy, OnInit } from "@angular/core";
import { ISettings } from "../../Shared/Models/Settings";
import { environment } from "../../../../environments/environment.development";
import { SettingsService } from "../../admin-layout/settingsComponent/settings-service";
import { CommonModule } from "@angular/common";
import { ISlider } from "../../Shared/Models/Slider";
import { SliderService } from "../../admin-layout/SliderComponent/slider-service";

type NewType = ISettings;

@Component({
  selector: "app-hero",
  imports: [CommonModule],
  templateUrl: "./hero.html",
  styleUrl: "./hero.css",
})
export class Hero implements OnInit, OnDestroy {
  videoLoadError: boolean = false;
  Settings: ISettings = {} as ISettings;
  Sliders: ISlider[] = [];
  urlImages: string = environment.urlImages;

  currentImage: string  | undefined = "";
  private index = 0;
  private interval: any;

  constructor(
    private _settingsService: SettingsService,
    private _sliderService: SliderService
  ) {}
  ngOnInit(): void {
    this.getAll();
    this.getAllSlider();
  }
  getAll() {
    this._settingsService.getAll().subscribe({
      next: (response) => {
        this.Settings = response.data[0];
        console.log(this.Settings);
      },
      error: (er) => {},
    });
  }


  getAllSlider() {
    this._sliderService.getAll().subscribe({
      next: (response) => {
        this.Sliders = response.data;
        this.setIntervals();

        console.log(this.Settings);
      },
      error: (er) => {},
    });
  }


    setIntervals() {
         this.interval = setInterval(() => {
      this.index = (this.index + 1) % this.Sliders.length;
      this.currentImage = this.Sliders[this.index].imgPath;
    }, 2000);
  }

  // images: string[] = [
  //   "assets/images/",
  //   "assets/images/one.png",
  //   "assets/images/two.png",
  //   "assets/images/there.png",
  //   "assets/images/four.png",
  // ];



  ngOnDestroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}
