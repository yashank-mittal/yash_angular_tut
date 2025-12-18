import { Component } from '@angular/core';

@Component({
  selector: 'app-loop-it',
  imports: [],
  templateUrl: './loop-it.html',
  styleUrl: './loop-it.css',
})
export class LoopIt {
 students = [
  {name:"Yashank",age:"25",email:"yash@gmail.com"},
  {name:"Mittal",age:"23",email:"Mitt@gmail.com"},
  {name:"Gudia",age:"50",email:"Gu@gmail.com"},
  {name:"Mita",age:"27",email:"Mi@gmail.com"}
 ]

 getName(name:string)
 {
  console.log(name);
  
 }
}
