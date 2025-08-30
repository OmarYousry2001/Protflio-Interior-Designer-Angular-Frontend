import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { IGenericResponse } from '../../Shared/Models/GenericResponse';
import { IComment } from '../../Shared/Models/Comment';

@Injectable({
  providedIn: 'root'
})
export class CommentService {
 baseUrl = environment.baseUrl;

  constructor(private _httpClient: HttpClient) {}
  getAll() {
    return this._httpClient.get<IGenericResponse<IComment[]>>(
      this.baseUrl + "Comment/GetAll" , { withCredentials: true }
    );
  }
  getById(id: string) {
    return this._httpClient.get<IGenericResponse<IComment>>(
      this.baseUrl + "Comment/" + id  , { withCredentials: true }
    );
  }
  create(Comment: IComment) {
    return this._httpClient.post<IGenericResponse<IComment>>(
      this.baseUrl + "Comment/Create",
      Comment, { withCredentials: true }
    );
  }
  update(Comment: IComment) {
    return this._httpClient.put<IGenericResponse<IComment>>(
      this.baseUrl + "Comment/Update",
      Comment, { withCredentials: true }
    );
  }
  Delete(id: string) {
    return this._httpClient.delete<IGenericResponse<boolean>>(
      this.baseUrl + "Comment/" + id, { withCredentials: true }
    );
  }
}
