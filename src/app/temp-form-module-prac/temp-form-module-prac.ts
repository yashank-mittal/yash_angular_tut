import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-temp-form-module-prac',
  imports: [FormsModule],
  templateUrl: './temp-form-module-prac.html',
  styleUrl: './temp-form-module-prac.css',
})
export class TempFormModulePrac {
  users: any;
  userDetails(val: NgForm) {
    console.log(val);
    this.users = val;
  }
}
