import { Component, computed, signal, Signal } from '@angular/core';

@Component({
  selector: 'app-computed-signals-p',
  imports: [],
  templateUrl: './computed-signals-p.html',
  styleUrl: './computed-signals-p.css',
})
export class ComputedSignalsP {
  x=signal(10);
  y=signal(20);
  z = computed(()=>this.x()+this.y());
  
    showVal()
    {
      console.log(this.z());
    }
    updateX()
    {
      this.x.set(100);
    }
}
