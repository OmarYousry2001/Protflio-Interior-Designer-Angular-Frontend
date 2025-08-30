import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { IGenericResponse } from '../../Shared/Models/GenericResponse';
import { IGetProject } from '../../Shared/Models/GetProject';
import { IProject } from '../../Shared/Models/Project';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
 baseUrl = environment.baseUrl;
  constructor(private _httpClient:HttpClient) { }
  
   getAll() {
      return this._httpClient.get<IGenericResponse<IGetProject[]>>(
        this.baseUrl + "Project/GetAll" , { withCredentials: true }
      );
    }
    getById(id: string) {
      return this._httpClient.get<IGenericResponse<IGetProject>>(
        this.baseUrl + "Project/" + id, { withCredentials: true }
      );
    }
    create(category: FormData) {
      return this._httpClient.post<IGenericResponse<IProject>>(
        this.baseUrl + "Project/Create",
        category , { withCredentials: true }
      );
    }
    update(category: FormData) {
      return this._httpClient.put<IGenericResponse<IProject>>(
        this.baseUrl + "Project/Update",
        category , { withCredentials: true }
      );
    }
    Delete(id: string) {
      return this._httpClient.delete<IGenericResponse<boolean>>(
        this.baseUrl + "Project/" + id , { withCredentials: true }
      );
    }

    getByCategoryId(id: string) {
  return this._httpClient.get<IGenericResponse<IGetProject[]>>(
        this.baseUrl + "Project/GetByCategoryId/" + id , { withCredentials: true }
      );
}

}
