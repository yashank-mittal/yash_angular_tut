import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-effects-ap',
  imports: [],
  templateUrl: './effects-ap.html',
  styleUrl: './effects-ap.css',
})
export class EffectsAP {

  count = signal(0);
  displayDiv=false;
  constructor()
  {
    effect(()=>{
      if(this.count()==2)
      {
        console.log(this.count());
        
        this.displayDiv=true
      }else{
        this.displayDiv=false;
      }
    })
  }
  updateCount()
  {
    this.count.set(this.count()+1);
  }
}
