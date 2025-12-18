import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-datapassbetparentchild',
  imports: [],
  templateUrl: './datapassbetparentchild.html',
  styleUrl: './datapassbetparentchild.css',
})
export class Datapassbetparentchild {
  @Input() user: string = '';
  @Input() selectedUser: string = '';
}
