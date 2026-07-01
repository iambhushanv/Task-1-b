import { Component, OnInit } from '@angular/core';
import { SnackBarService } from '../../services/snack-bar.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from '../../validators/customValidation';
import { EmailValidation } from '../../validators/emailValidation';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent implements OnInit {

  
  userForm: FormGroup = new FormGroup({});

  constructor(private _snackbar: SnackBarService) { }

  ngOnInit(): void {
    this.onCreateForm();
    this.onEnableConfirmPasseword();
    this.onPasswordSame();
  }

  onCreateForm() {
    this.userForm = new FormGroup({
      personalInfo: new FormGroup({
        firstName: new FormControl(null, [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50),
        ]),
        lastName: new FormControl(null, [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50),
        ]),
        phone: new FormControl(null, [
          Validators.required,
          Validators.pattern('^[0-9]+$'),
          Validators.minLength(10),
          Validators.maxLength(10),
        ]),
      }),

      account: new FormGroup({
        email: new FormControl(
          null,
          [
            Validators.required,
            Validators.pattern(CustomRegex.email),
          ],
          [EmailValidation.isEmailExist]
        ),

        password: new FormControl(null, [
          Validators.required,
          Validators.pattern(CustomRegex.password),
        ]),

        confirmPassword: new FormControl(
          { value: null, disabled: true },
          [Validators.required]
        ),
      }),

      profile: new FormGroup({
        bio: new FormControl(null, [
          Validators.required,
          Validators.minLength(200),
        ]),

        website: new FormControl(null, [
          Validators.required,
          Validators.pattern(CustomRegex.website),
        ]),
      }),
    });
  }

  onEnableConfirmPasseword() {
    this.c['account']
      .get('password')
      ?.valueChanges.subscribe(() => {
        if (this.c['account'].get('password')?.valid) {
          this.c['account'].get('confirmPassword')?.enable();
        } else {
          this.c['account'].get('confirmPassword')?.disable();
        }
      });
  }

  onPasswordSame() {
    this.c['account']
      .get('confirmPassword')
      ?.valueChanges.subscribe((confirmPassword) => {

        const password = this.c['account'].get('password')?.value;

        if (password === confirmPassword) {
          this.c['account'].get('confirmPassword')?.setErrors(null);
        } else {
          this.c['account']
            .get('confirmPassword')
            ?.setErrors({
              passwordMismatch:
                'Password and confirm password must be the same.'
            });
        }
      });
  }

  onAddUser() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return 
    }
     else {
      this._snackbar.openSnackbar('User is registerd successfully !!!');
      console.log(this.userForm.value);
      this.userForm.reset();
    }

  }

  get c() {
    return this.userForm.controls;
  }

  get personalControl() {
    return this.userForm.get('personalInfo');
  }

}
