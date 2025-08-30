import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IdentityService } from '../identity-service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { ResetPasswordForm } from '../../../Shared/Models/ResetPassowrd';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule , CommonModule],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css'
})
export class ResetPassword {
formGroup!: FormGroup;
ResetValue = new ResetPasswordForm();

  constructor(
    private router: ActivatedRoute,
    private fb: FormBuilder,
    private _service: IdentityService,
    private route: Router,
   private _toaService: ToastrService
  ) {}

  ngOnInit(): void {
    this.router.queryParams.subscribe((param) => {
      this.ResetValue.email = param['email'];
      this.ResetValue.code = param['code'];
    });
    this.FormValidation();
  }

  FormValidation() {
    this.formGroup = this.fb.group(
      {
        password: [
          '',
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[0-9])(?=.*[#$@!.\-])[A-Za-z\d#$@!.\-]{8,}$/
            ),
          ],
        ],
        confirmPassword: [
          '',
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[0-9])(?=.*[#$@!.\-])[A-Za-z\d#$@!.\-]{8,}$/
            ),
          ],
        ],
      },
      { validator: this.PasswordMatchValidation }
    );
  }

  PasswordMatchValidation(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMisMatch: true };
  }

  get _password() {
    return this.formGroup.get('password');
  }
  get _confirmPassword() {
    return this.formGroup.get('confirmPassword');
  }

  Submit() {
    if (this.formGroup.valid) {
      this.ResetValue.password = this.formGroup.value.password;

      this._service.ResetPassword(this.ResetValue).subscribe({
        next: () => {
          this._toaService.success('Password reset successfully', 'Success ');
          this.route.navigateByUrl('/admin/account/Login');
        },
        error:(err)=> {
          
            this._toaService.error(err.error.message, 'error');
          console.log(err);
        },
      });
    }
  }
}
