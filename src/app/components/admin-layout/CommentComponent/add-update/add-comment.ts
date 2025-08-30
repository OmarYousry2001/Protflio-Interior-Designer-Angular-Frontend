import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommentService } from '../comment-service';
import { ToastrService } from 'ngx-toastr';
import { Location } from "@angular/common";

@Component({
  selector: 'app-add-comment',
  imports: [ReactiveFormsModule],
  templateUrl: './add-comment.html',
  styleUrl: './add-comment.css'
})
export class AddComment implements OnInit {
  CommentId: string | null = null;
  formGroup!: FormGroup;

  name: string = "";
  constructor(
    private _location: Location,
    private _activatedRoute: ActivatedRoute,
    private _route: Router,
    private _commentService: CommentService,
    private _toaService: ToastrService,
    private _fb: FormBuilder
  ) {}

  ngOnInit(): void {
   
    this._activatedRoute.paramMap.subscribe((params) => {
      var id = params.get("id");
       console.log("ngOnInit" , id);
      if (id) {
  
        this._commentService.getById(id).subscribe({
          next: (response) => {
            this.CommentId = response.data.id;
            this.formGroup.patchValue(response.data)

            this.name = response.data.name;
          },
          error: (err) => {
            this._toaService.error("Failed to load  Comment", "Error");
          },
        });
      }
    });

    this.formValidation();
  }

  formValidation() {
    this.formGroup = this._fb.group({
      name: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ["", [Validators.required, Validators.email]],
      message: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(100)]]


    });
  }
  get _name() {
    return this.formGroup.get("name");
  }
    get _email() {
    return this.formGroup.get("email");
  }
     get _message() {
    return this.formGroup.get("message");
  }


  goBack() {
    this._location.back();
  }

  onSubmit() {
    if (this.CommentId) {
      this.formGroup.value.id = this.CommentId;  

      this._commentService.update(this.formGroup.value).subscribe({
        next: (response) => {
          this._toaService.success(response.message, "Success");
          this._route.navigateByUrl("/admin/comment");
        },
        error: (err) => {
          console.log(err);
          this._toaService.error("Failed to update Comment", "Error");
        },
      });
    } else {
      this._commentService.create(this.formGroup.value).subscribe({
        next: (response) => {
          this._toaService.success(response.message, "Success");
          this._route.navigateByUrl("/admin/comment");
        },
        error: (err) => {
          console.log(err);
          this._toaService.error("Failed to create Comment", "Error");
        },
      });
    }
  }
}
