import { Component } from '@angular/core';
import { OutageSplitComponent } from './outage-split/outage-split';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [OutageSplitComponent],
  template: `<app-outage-split></app-outage-split>`
})
export class App {}
