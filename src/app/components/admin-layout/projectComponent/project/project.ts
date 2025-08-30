import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../project-service';
import { ToastrService } from 'ngx-toastr';
import { IGetProject } from '../../../Shared/Models/GetProject';
import { environment } from '../../../../../environments/environment.development';

@Component({
  selector: 'app-project',
  imports: [RouterLink],
  templateUrl: './project.html',
  styleUrl: './project.css'
})
export class Project implements OnInit {
  projects:IGetProject[] = [];  
  urlImages = environment.urlImages;
  constructor(
    private _projectService:ProjectService,
    private _toaService: ToastrService
  ) {}
  ngOnInit(): void {
      this.loadData()
  }

  loadData()
  {
    this._projectService.getAll().subscribe({
      next: (response) => {
        this.projects = response.data;
      },
      error: (err) => {
        console.log(err);
        this._toaService.error("Failed to load projects", "Error");
      },
    }); 
  }

  deleteCategory(id: string )
  {
    this._projectService.Delete(id).subscribe({  
      next:(response) =>{
        this.projects =  this.projects.filter(c => c.id !== id);
        this._toaService.success(response.message, "Success");
      },
      error:(err) =>{
        console.log(err);
        this._toaService.error("Failed to delete category", "Error");
      }
  
    }); 

  }

}
