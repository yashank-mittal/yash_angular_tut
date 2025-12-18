import { Component } from '@angular/core';

@Component({
  selector: 'app-if-else-con',
  imports: [],
  templateUrl: './if-else-con.html',
  styleUrl: './if-else-con.css',
})
export class IfElseCon {
    color:number =0;
    handleChange(val:string)
    {
        console.log(val);
       
        if(val == "red")
        {
          this.color = 1;
        }else if(val == "green")
        {
          this.color = 2;
        }else if(val == "blue")
        {
          this.color = 3;
        }else if(val == "yellow")
        {
          this.color = 4;
        }
        
    }
}
