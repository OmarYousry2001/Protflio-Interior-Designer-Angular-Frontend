import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { ISlider } from '../../Shared/Models/Slider';
import { IGenericResponse } from '../../Shared/Models/GenericResponse';

@Injectable({
  providedIn: 'root'
})
export class SliderService {
baseUrl = environment.baseUrl;

  constructor(private _httpClient: HttpClient) {}
  getAll() {
    return this._httpClient.get<IGenericResponse<ISlider[]>>(
      this.baseUrl + "Slider/GetAll" , { withCredentials: true }
    );
  }
  getById(id: string) {
    return this._httpClient.get<IGenericResponse<ISlider>>(
      this.baseUrl + "Slider/" + id  , { withCredentials: true }
    );
  }
  create(slider: any) {
    return this._httpClient.post<IGenericResponse<ISlider>>(
      this.baseUrl + "Slider/Create",
      slider, { withCredentials: true }
    );
  }
  update(slider: any) {
    return this._httpClient.put<IGenericResponse<ISlider>>(
      this.baseUrl + "Slider/Update",
      slider, { withCredentials: true }
    );
  }
  Delete(id: string) {
    return this._httpClient.delete<IGenericResponse<boolean>>(
      this.baseUrl + "Slider/" + id, { withCredentials: true }
    );
  }
}
