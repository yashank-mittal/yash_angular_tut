import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-two-way-binding-p',
  imports: [FormsModule],
  templateUrl: './two-way-binding-p.html',
  styleUrl: './two-way-binding-p.css',
})
export class TwoWayBindingP {
  name="";
}
