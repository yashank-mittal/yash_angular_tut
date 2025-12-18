import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  constructor(private route:ActivatedRoute){}
  username:string|null=''
  ngOnInit():void{
    // this.username = this.route.snapshot.paramMap.get('name');
      this.route.queryParams.subscribe(p=>this.username=p['name']);
  }
}
