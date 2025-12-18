import { Component } from '@angular/core';

@Component({
  selector: 'app-get-set-input',
  imports: [],
  templateUrl: './get-set-input.html',
  styleUrl: './get-set-input.css',
})
export class GetSetInput {
 name:string = ""
 displayName:string = ""
 getName(e:Event)
 {  
  const val = (e.target as HTMLInputElement).value;
    this.name = val;
    console.log(val)
 }
 dName()
 {
  this.displayName = this.name;
 }
 setName()
 {
  this.name = "John Doe";
 }
 getEmail(val:string)
 {
  console.log(val);
  this.name = val;
 }
 setEmail()
 {
  this.name = "mittal@gmail.com"
 }
}
