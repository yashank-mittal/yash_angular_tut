import { Component, effect, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-signals-p',
  imports: [],
  templateUrl: './signals-p.html',
  styleUrl: './signals-p.css',
})
export class SignalsP {
  count: WritableSignal<number | string> = signal(10);

  constructor(){
      effect(()=>{
        console.log("Count Value : ",this.count());
        
      })
  }
  
}
