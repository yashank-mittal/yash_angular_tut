import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-arraydatapassbetpar-ch',
  imports: [],
  templateUrl: './arraydatapassbetpar-ch.html',
  styleUrl: './arraydatapassbetpar-ch.css',
})
export class ArraydatapassbetparCh {
  @Input() user: string = '';
}
