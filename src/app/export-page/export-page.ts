import { Component, Input } from '@angular/core';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { HourlyOutage } from '../outage-split/outage-split';

@Component({
  selector: 'app-export',
  template: `<button (click)="exportToExcel()" [disabled]="!data.length">Export to Excel</button>`,
  standalone: true
})
export class ExportComponent {
  @Input() data: HourlyOutage[] = [];

  exportToExcel() {
    if (!this.data.length) return;

    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(
      this.data.map(d => ({
        No: d.no,
        Site: d.site,
        Date: d.date.toLocaleDateString(),
        Hour: d.hour.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }))
    );

    const workbook: XLSX.WorkBook = { Sheets: { 'Sheet1': worksheet }, SheetNames: ['Sheet1'] };
    const wbout = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    saveAs(new Blob([wbout], { type: 'application/octet-stream' }), 'hourly_outages.xlsx');
  }
}
