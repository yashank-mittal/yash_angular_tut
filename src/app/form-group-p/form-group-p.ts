import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-form-group-p',
  imports: [ReactiveFormsModule],
  templateUrl: './form-group-p.html',
  styleUrl: './form-group-p.css',
})
export class FormGroupP {
  emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  profileForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    password: new FormControl('', [
      Validators.required,
      Validators.maxLength(5),
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.pattern(this.emailPattern),
    ]),
  });
  onSubmit() {
    console.log(this.profileForm.value.name);
    console.log(this.profileForm.value.password);
    console.log(this.profileForm.value.email);
  }
  get name() {
    return this.profileForm.get('name');
  }
  get password() {
    return this.profileForm.get('password');
  }
  get email() {
    return this.profileForm.get('email');
  }
  // setValues() {
  //   this.profileForm.setValue({
  //     name: 'Yash',
  //     password: 124,
  //     email: 'yasha@gmail.com',
  //   });
  // }
}
