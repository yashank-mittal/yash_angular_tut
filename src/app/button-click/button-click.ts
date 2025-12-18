import { Component } from '@angular/core';

@Component({
  selector: 'app-buttonClick',
  imports: [],
  templateUrl: './button-click.html',
  styleUrl: './button-click.css',
})
export class ButtonCLick {
  handleClickEvent()
  {
    console.log("CLick Me!!");
    this.otherFunction();
    
  }
  otherFunction()
  {
    console.log("Other Function");
    
  }
}
