import { Component } from '@angular/core';
import { CommentService } from '../comment-service';
import { IComment } from '../../../Shared/Models/Comment';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-comment',
  imports: [RouterLink],
  templateUrl: './comment.html',
  styleUrl: './comment.css'
})
export class Comment {
Comments: IComment[] = [];
  constructor(
    private _commentService: CommentService,
    private _toaService: ToastrService
  ) {}
  ngOnInit(): void {
    this._commentService.getAll().subscribe({
      next: (response) => {
        this.Comments = response.data;
      },
      error: (err) => {
        console.log(err);
        this._toaService.error("Failed to load comments", "Error");
      },
    });
  }
  delete(id: string )
  {
    this._commentService.Delete(id).subscribe({  
      next:(response) =>{
        this.Comments =  this.Comments.filter(c => c.id !== id);
        this._toaService.success(response.message, "Success");
      },
      error:(err) =>{
        console.log(err);
        this._toaService.error("Failed to delete comments", "Error");
      }
  
    }); 

  }
}
