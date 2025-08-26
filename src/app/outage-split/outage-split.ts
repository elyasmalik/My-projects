import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ExportComponent } from '../export-page/export-page';

export interface HourlyOutage {
  no: number;
  site: string;
  date: Date;
  hour: Date;
}

@Component({
  selector: 'app-outage-split',
  standalone: true,
  imports: [FormsModule, CommonModule, ExportComponent],
  templateUrl: './outage-split.html',
  styleUrls: ['./outage-split.css']
})
export class OutageSplitComponent {
  site: string = '';
  dateFrom: string = '';
  dateTo: string = '';
  timeFrom: string = '';
  timeTo: string = '';

  hourlyData: HourlyOutage[] = [];
  @Output() hourlyDataChange = new EventEmitter<HourlyOutage[]>();

  onInputChange() {
    this.generateHourlyData();
  }

  generateHourlyData() {
    if (!this.site || !this.dateFrom || !this.dateTo) {
      this.hourlyData = [];
      this.hourlyDataChange.emit(this.hourlyData);
      return;
    }

    const startDate = new Date(this.dateFrom);
    const endDate = new Date(this.dateTo);

    const startHour = this.timeFrom ? parseInt(this.timeFrom.split(':')[0], 10) : 0;
    const endHour = this.timeTo ? parseInt(this.timeTo.split(':')[0], 10) : 23;

    const result: HourlyOutage[] = [];
    let rowNo = 1;

    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const isLastDay = d.toDateString() === endDate.toDateString();
      for (let h = 0; h < 24; h++) {
        const hourDate = new Date(d);
        hourDate.setHours(h, 0, 0, 0);

        if (d.getTime() === startDate.getTime() && h < startHour) continue;
        if (isLastDay && h >= endHour) break;

        result.push({
          no: rowNo++,
          site: this.site,
          date: new Date(d),
          hour: hourDate
        });
      }
    }

    this.hourlyData = result;
    this.hourlyDataChange.emit(this.hourlyData);
  }
}
