import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // constructor(private route:Router){}
  // goToProfile(name:string)
  // {
  //   this.route.navigate(['profile'],{queryParams:{name}});
  // }

  users = [
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Yash', age: 24 },
    { id: 3, name: 'Mittal', age: 23 },
  ];
}
