import { Component } from '@angular/core';

@Component({
  selector: 'app-data-type-var',
  imports: [],
  templateUrl: './data-type-var.html',
  styleUrl: './data-type-var.css',
})
export class DataTypeVar {
  sum(a:number,b:number|string)
  {
    if(typeof b === 'string')
    {
      console.log(String(a) + b);
      
    }else{
      console.log(a+b)
    }
    
  }
}
