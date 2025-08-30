import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { SettingsService } from "../../admin-layout/settingsComponent/settings-service";
import { ISettings } from "../../Shared/Models/Settings";
import { environment } from "../../../../environments/environment.development";
import { CommentService } from "../../admin-layout/CommentComponent/comment-service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-contact",
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: "./contact.html",
  styleUrl: "./contact.css",
})
export class Contact implements OnInit {
  Settings: ISettings = {} as ISettings;
  urlImages: string = environment.urlImages;
  formGroup!: FormGroup;
  constructor(
    private _settingsService: SettingsService,
    private _commentService: CommentService,
    private _fb: FormBuilder,
    private _toaService: ToastrService
  ) {}

  ngOnInit() {
    this.getAll();
    this.formValidation();
  }

  formValidation() {
    this.formGroup = this._fb.group({
      name: [
        "",
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(100),
        ],
      ],
      email: ["", [Validators.required, Validators.email]],
      message: [
        "",
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(100),
        ],
      ],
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

  getAll() {
    this._settingsService.getAll().subscribe({
      next: (response) => {
        this.Settings = response.data[0];
      },
      error: (er) => {},
    });
  }

  onSubmit() {
    console.log(this.formGroup.value);
    this._commentService.create(this.formGroup.value).subscribe({
      next: (r) => {
        this._toaService.success(
          "Your comment has been submitted successfully"
        );
        this.formGroup.reset();
        // Scroll to top
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
      error: (er) => {
        this._toaService.error("An error occurred. Please try again later");
      },
    });
  }
}
