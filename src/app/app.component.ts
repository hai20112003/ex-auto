import { Component } from '@angular/core';
import { saveAs } from 'file-saver';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import * as ExcelJS from 'exceljs';
import * as XLSX from 'xlsx';

import { buffer } from 'rxjs';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true,
  imports: [FormsModule],
})
export class AppComponent {
  selectedDayOff: string = 'saturday';
  workbook: XLSX.WorkBook | null = null;
  monthYear: string = '';
  numberOfDaysInMonth: any;
  workbook2: any;
  onDayOffChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    console.log('Bạn đã chọn nghỉ:', selectedValue);

    // Gắn logic tại đây nếu muốn xử lý tiếp theo
    if (selectedValue === 'saturday') {
      this.selectedDayOff = selectedValue;
      // ví dụ: xử lý tính ngày công không tính thứ 7
    } else if (selectedValue === 'sunday') {
      this.selectedDayOff = selectedValue;
      // xử lý không tính chủ nhật
    }
  }
  onFileChange(event: any) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      this.workbook = XLSX.read(data, { type: 'array' });
      this.updateWorkbook();
    };

    reader.readAsArrayBuffer(file);
  }

  onMonthChange(event: any) {
    this.monthYear = event.target.value;
    const [year, month] = this.monthYear.split('-').map(Number);

    this.numberOfDaysInMonth = new Date(year, month, 0).getDate();
    if (this.workbook) {
      this.updateWorkbook();
    }
  }
  mapFuncHC(x: any | undefined) {
    if (x === 'HC') {
      return {
        time1: this.randomTime('7:20', '07:30'),
        time2: this.randomTime('17:00', '17:10'),
      };
    } else if (x === 'HC1') {
      return {
        time1: this.randomTime('7:20', '07:30'),
        time2: this.randomTime('16:00', '16:04'),
      };
    } else if (x == undefined) {
      return undefined;
    } else {
      return x;
    }
  }
  randomTime(start: any, end: any) {
    const startHour = parseInt(start.split(':')[0], 10);
    const startMinute = parseInt(start.split(':')[1], 10);
    const endHour = parseInt(end.split(':')[0], 10);
    const endMinute = parseInt(end.split(':')[1], 10);
    const startDate = new Date();
    startDate.setHours(startHour, startMinute, 0, 0);
    const endDate = new Date();
    endDate.setHours(endHour, endMinute, 0, 0);
    const randomDate = new Date(
      startDate.getTime() +
        Math.random() * (endDate.getTime() - startDate.getTime())
    );
    const hours = String(randomDate.getHours()).padStart(2, '0');
    const minutes = String(randomDate.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  }
  mapFuncCatDan(x: any | undefined) {
    if (x === 'k1' || x === 'K1') {
      return {
        time1: this.randomTime('04:50', '05:03'),
        time2: this.randomTime('14:00', '14:10'),
      };
    } else if (x === 'k11' || x === 'K11') {
      return {
        time1: this.randomTime('06:58', '07:00'),
        time2: this.randomTime('14:00', '14:10'),
      };
    } else if (x === 'k2' || x === 'K2') {
      return {
        time1: this.randomTime('13:50', '14:00'),
        time2: this.randomTime('23:00', '23:10'),
      };
    } else if (x === 'k21' || x === 'K21') {
      return {
        time1: this.randomTime('13:50', '14:00'),
        time2: this.randomTime('21:00', '21:03'),
      };
    } else if (x == undefined) {
      return undefined;
    } else {
      return x;
    }
  }
  mapFunc(x: any | undefined) {
    if (x === 'k1' || x === 'K1') {
      return {
        time1: this.randomTime('05:50', '06:03'),
        time2: this.randomTime('13:50', '14:00'),
      };
    } else if (x === 'k2' || x === 'K2') {
      return {
        time1: this.randomTime('13:50', '14:00'),
        time2: this.randomTime('22:00', '22:03'),
      };
    } else if (x === 'k3' || x === 'K3') {
      return {
        time1: this.randomTime('21:50', '22:03'),
        time2: this.randomTime('06:00', '06:10'),
      };
    } else if (x == undefined) {
      return undefined;
    } else {
      return x;
    }
  }
  isInRange(time: string, start: string, end: string): boolean {
    const [h, m] = time.split(':').map(Number);
    const [hs, ms] = start.split(':').map(Number);
    const [he, me] = end.split(':').map(Number);

    const t = h * 60 + m;
    const s = hs * 60 + ms;
    const e = he * 60 + me;

    return t >= s && t <= e;
  }

  countNightShiftPairs(arr: any[]): number {
    let count = 0;
    for (let i = 0; i < arr.length - 1; i++) {
      const first = arr[i];
      const second = arr[i + 1];

      if (
        typeof first === 'string' &&
        typeof second === 'string' &&
        /^\d{2}:\d{2}$/.test(first) &&
        /^\d{2}:\d{2}$/.test(second)
      ) {
        if (
          this.isInRange(first, '21:50', '22:03') &&
          this.isInRange(second, '06:00', '06:10')
        ) {
          count++;
        }
      }
    }
    return count;
  }

  findTeam(teamName: any, dataArray: any[][]): any[] {
    const data = [];

    for (let i = 0; i < dataArray.length; i++) {
      if (dataArray[i][1] === teamName) {
        for (let y = i + 1; y < dataArray.length; y++) {
          if (typeof dataArray[y][0] === 'number') {
            data.push(dataArray[y]);
          } else {
            data.push(dataArray[y]);
            return data;
          }
        }
      }
    }

    return data; // đảm bảo luôn trả về 1 mảng, kể cả khi không có gì khớp
  }

  updateWorkbook() {
    const newWorkbook = new ExcelJS.Workbook();
    const newWorksheet = newWorkbook.addWorksheet('Sheet1');
    if (!this.workbook || !this.monthYear) {
      return;
    }
    let merges = [];

    let worksheet = this.workbook.Sheets[this.workbook.SheetNames[0]];
    let sheetData = XLSX.utils.sheet_to_json<any[]>(worksheet, { header: 1 });

    let [year, month] = this.monthYear.split('-');
    let startDay = `01/${month}/${year}`;
    let endDay = new Date(parseInt(year), parseInt(month), 0).getDate();
    let newTitle = `BẢNG CHẤM CÔNG TỪ NGÀY ${startDay} ĐẾN NGÀY ${endDay}/${month}/${year}`;

    // Xây dựng lại dữ liệu bảng
    let dataNew: any[][] = [
      ['NHÀ MÁY NHỰA 1'],
      ['115 Nguyễn Thiện Thuật, Minh Khai, TP Hưng Yên'],
      ['BẢNG THỐNG KÊ CHẤM CÔNG'],
      [newTitle],
      ['STT', 'Tên nhân viên'],
      ['', ''],
    ];

    // Xử lý thêm ngày và các cột như code gốc (bạn có thể copy đoạn xử lý dataNew từ code gốc vào đây)

    // Ví dụ thêm các ngày trong tháng (mình chỉ viết ví dụ để bạn dễ tiếp tục):
    for (let i = 1; i <= endDay; i++) {
      const date = new Date(parseInt(year), parseInt(month) - 1, i);
      const dayOfWeekIndex = date.getDay();
      const colIndex = dataNew[4].length;
      dataNew[4].push(i.toString());
      dataNew[4].push('');
      const weekdays = ['CN', 'T.2', 'T.3', 'T.4', 'T.5', 'T.6', 'T.7'];
      dataNew[5].push(weekdays[dayOfWeekIndex]);
      dataNew[5].push('');
      merges.push({
        s: { r: 4, c: colIndex },
        e: { r: 4, c: colIndex + 1 },
      });
      merges.push({
        s: { r: 5, c: colIndex },
        e: { r: 5, c: colIndex + 1 },
      });
      // Cần tạo merges nếu muốn (bạn có thể add tương tự)
    }
    dataNew[4].push(
      'Ngày công',
      '',
      '',
      '',
      'Giờ công',
      '',
      '',
      '',
      'Vào Trễ',
      '',
      'Ra sớm',
      '',
      'Tăng ca (giờ)',
      '',
      '',
      'Vắng KP',
      'Ngày nghỉ',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      'Ký tên'
    );
    dataNew[5].push(
      'NT',
      'CT',
      'NT(Ca3)',
      'CT(Ca3)',
      'NT',
      'CT',
      'NT(Ca3)',
      'CT(Ca3)',
      'Lần',
      'Phút',
      'Lần',
      'Phút',
      'TC1',
      'TC2',
      'TC3',
      '',
      'OM',
      'TS',
      'R',
      'Ro',
      'P',
      'F',
      'CO',
      'CD',
      'H',
      'CT',
      'Le'
    );
    const lengthCount = dataNew[5].length - 1;

    // TODO: Thêm phần xử lý merges, thêm dữ liệu nhân viên, tùy chỉnh logic mapFunc,...
    merges.push(
      { s: { r: 0, c: 0 }, e: { r: 0, c: lengthCount } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: lengthCount } },
      { s: { r: 2, c: 0 }, e: { r: 2, c: lengthCount } },
      { s: { r: 3, c: 0 }, e: { r: 3, c: lengthCount } },
      { s: { r: 4, c: 0 }, e: { r: 5, c: 0 } },
      { s: { r: 4, c: 1 }, e: { r: 5, c: 1 } },
      {
        s: { r: 4, c: dataNew[4].indexOf('Ngày công') },
        e: { r: 4, c: dataNew[4].indexOf('Ngày công') + 3 },
      },
      {
        s: { r: 4, c: dataNew[4].indexOf('Giờ công') },
        e: { r: 4, c: dataNew[4].indexOf('Giờ công') + 3 },
      },
      {
        s: { r: 4, c: dataNew[4].indexOf('Vào Trễ') },
        e: { r: 4, c: dataNew[4].indexOf('Vào Trễ') + 1 },
      },
      {
        s: { r: 4, c: dataNew[4].indexOf('Ra sớm') },
        e: { r: 4, c: dataNew[4].indexOf('Ra sớm') + 1 },
      },
      {
        s: { r: 4, c: dataNew[4].indexOf('Tăng ca (giờ)') },
        e: { r: 4, c: dataNew[4].indexOf('Tăng ca (giờ)') + 2 },
      },
      {
        s: { r: 4, c: dataNew[4].indexOf('Ngày nghỉ') },
        e: { r: 4, c: dataNew[4].indexOf('Ngày nghỉ') + 10 },
      },
      {
        s: { r: 4, c: dataNew[4].indexOf('Vắng KP') },
        e: { r: 5, c: dataNew[4].indexOf('Vắng KP') },
      },
      {
        s: { r: 4, c: dataNew[4].indexOf('Ký tên') },
        e: { r: 5, c: dataNew[4].indexOf('Ký tên') },
      }
    );

    const dataTo = [
      'Hành chính',
      'Tổ KTSX, VC',
      'Tổ Cấp dưỡng, vệ sinh',
      'Tổ Thổi 1',
      'Tổ Thổi 2',
      'Tổ Thổi 3',
      'Tổ cắt dán 1',
      'Tổ cắt dán 2',
      'Tổ kiểm 1',
      'Tổ kiểm 2',
    ];

    dataTo.forEach((teamName) => {
      let check = false;

      const teamData = this.findTeam(teamName, sheetData);

      dataNew.push([teamName]);

      teamData.forEach(async (item) => {
        if (item[1] != 'Cộng') {
          const endRow = dataNew.length - 1;
          check = false;
          if (
            teamName === 'Tổ Thổi 1' ||
            teamName === 'Tổ Thổi 2' ||
            teamName === 'Tổ Thổi 3'
          ) {
            dataNew.push([item[0], item[1]], []);
            dataNew[dataNew.length - 1].push('');
            dataNew[dataNew.length - 1].push('');
            let check = false;
            let key;
            for (let i = 2; i < item.length; i++) {
              key = i;

              if (typeof item[i] === 'string' || !item[i]) {
                let time;
                if (check) {
                  const key =
                    item[i] == 'N'
                      ? item[i]
                      : (item[i - 2] == 'k3' || item[i - 2] == 'K3'
                      ? 'N'
                      : (!['k1', 'K1', 'k2', 'K2', 'k3', 'K3'].includes(
                          item[i - 2]
                        )
                      ? (item[i] == 'k1' || item[i] == 'K1'
                        ? 'N'
                        : item[i] == 'k2' || item[i] == 'K2'
                        ? 'k1'
                        : item[i] == 'k3' || item[i] == 'K3' ? 'K2' : item[i])
                      : item[i - 2]));
                  time = this.mapFunc(key);
                } else {
                  time = this.mapFunc(item[i]);
                }
                if (!time) {
                  if (this.selectedDayOff == 'sunday') {
                    check = true;
                  } else {
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 1].push('');
                    dataNew[dataNew.length - 1].push('');
                  }
                } else if (time.time1 && time.time2) {
                  dataNew[dataNew.length - 2].push(time.time1);
                  dataNew[dataNew.length - 2].push(time.time2);
                  if (
                    item[i] === 'k11' ||
                    item[i] === 'K11' ||
                    item[i] === 'K21' ||
                    item[i] === 'k21' ||
                    item[i] === 'K31' ||
                    item[i] === 'k31'
                  ) {
                    dataNew[dataNew.length - 1].push(Number(7));
                    dataNew[dataNew.length - 1].push('');
                  } else {
                    dataNew[dataNew.length - 1].push(Number(8));
                    dataNew[dataNew.length - 1].push('');
                  }
                  if (check) {
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 1].push('');
                    dataNew[dataNew.length - 1].push('');
                    check = false;
                  }
                } else {
                  dataNew[dataNew.length - 2].push(time);
                  dataNew[dataNew.length - 2].push('');
                  dataNew[dataNew.length - 1].push('');
                  dataNew[dataNew.length - 1].push('');

                  if (check) {
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 1].push('');
                    dataNew[dataNew.length - 1].push('');
                    check = false;
                  }
                }
              } else {
                let total78 = dataNew[dataNew.length - 1].filter(
                  (item) => item === 7 || item === 8
                ).length;
                const result = this.countNightShiftPairs(
                  dataNew[dataNew.length - 2]
                );
                dataNew[dataNew.length - 2].push(total78 - result);
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push(result);
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                // Tăng ca\
                dataNew[dataNew.length - 2].push(item[i + 3]);

                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');

                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push(item[i + 4]);
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push(item[i + 5]);
                dataNew[dataNew.length - 2].push('');

                return;
              }
            }
          } else if (
            teamName === 'Tổ kiểm 1' ||
            teamName === 'Tổ kiểm 2' ||
            teamName === 'Tổ cắt dán 1' ||
            teamName === 'Tổ cắt dán 2'
          ) {
            dataNew.push([item[0], item[1]], []);
            const endRow = dataNew.length - 1;
            dataNew[dataNew.length - 1].push('');
            dataNew[dataNew.length - 1].push('');
            let check = false;
            let key;
            for (let i = 2; i < item.length; i++) {
              key = i;
              if (typeof item[i] === 'string' || !item[i]) {
                let time = this.mapFuncCatDan(item[i]);
                if (check) {
                  const key =
                    item[i] == 'N'
                      ? item[i]
                      : !['k1', 'K1', 'k2', 'K2', 'k3', 'K3'].includes(
                          item[i - 2]
                        )
                      ? item[i] == 'k1' || item[i] == 'K1'
                        ? 'k2'
                        : (item[i] == 'k2' || item[i] == 'K2' ? 'K1' : item[i]) 
                      : item[i - 2];
                  time = this.mapFuncCatDan(key);
                } else {
                  time = this.mapFuncCatDan(item[i]);
                }
                if (!time) {
                  if (this.selectedDayOff == 'sunday') {
                    check = true;
                  } else {
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 1].push('');
                    dataNew[dataNew.length - 1].push('');
                  }
                } else if (time.time1 && time.time2) {
                  dataNew[dataNew.length - 2].push(time.time1);
                  dataNew[dataNew.length - 2].push(time.time2);
                  if (
                    item[i] === 'k11' ||
                    item[i] === 'K11' ||
                    item[i] === 'K21' ||
                    item[i] === 'k21'
                  ) {
                    dataNew[dataNew.length - 1].push(Number(7));
                    dataNew[dataNew.length - 1].push('');
                  } else {
                    dataNew[dataNew.length - 1].push(Number(8));
                    dataNew[dataNew.length - 1].push(1);
                  }
                  if (check) {
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 1].push('');
                    dataNew[dataNew.length - 1].push('');
                    check = false;
                  }
                } else {
                  dataNew[dataNew.length - 2].push(time);
                  dataNew[dataNew.length - 2].push('');
                  dataNew[dataNew.length - 1].push('');
                  dataNew[dataNew.length - 1].push('');
                  if (check) {
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 1].push('');
                    dataNew[dataNew.length - 1].push('');
                    check = false;
                  }
                }
              } else {
                let total78 = dataNew[dataNew.length - 1].filter(
                  (item) => item === 7 || item === 8
                ).length;
                let total1 = dataNew[dataNew.length - 1].filter(
                  (item) => item === 1
                ).length;
                dataNew[dataNew.length - 2].push(total78);
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push(item[i + 1]);
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                // Tăng ca
                dataNew[dataNew.length - 2].push(total1);
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');

                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push(item[i + 4]);
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push(item[i + 5]);
                dataNew[dataNew.length - 2].push('');
                return;
              }
            }
          } else {
            dataNew.push([item[0], item[1]], []);
            const endRow = dataNew.length - 1;
            dataNew[dataNew.length - 1].push('');
            dataNew[dataNew.length - 1].push('');

            let key;
            for (let i = 2; i < item.length; i++) {
              key = i;
              if (typeof item[i] === 'string' || !item[i]) {
                let time;

                if (check) {
                  time = this.mapFuncHC('HC');
                } else {
                  time = this.mapFuncHC(item[i]);
                }
                if (!time) {
                  if (this.selectedDayOff == 'sunday') {
                    check = true;
                  } else {
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 1].push('');
                    dataNew[dataNew.length - 1].push('');
                  }
                } else if (time.time1 && time.time2) {
                  dataNew[dataNew.length - 2].push(time.time1);
                  dataNew[dataNew.length - 2].push(time.time2);
                  if (item[i] === 'HC1') {
                    dataNew[dataNew.length - 1].push(Number(7));
                    dataNew[dataNew.length - 1].push('');
                  } else {
                    dataNew[dataNew.length - 1].push(Number(8));
                    dataNew[dataNew.length - 1].push('');
                  }
                  if (check) {
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 1].push('');
                    dataNew[dataNew.length - 1].push('');
                    check = false;
                  }
                } else {
                  dataNew[dataNew.length - 2].push(time);
                  dataNew[dataNew.length - 2].push('');
                  dataNew[dataNew.length - 1].push('');
                  dataNew[dataNew.length - 1].push('');
                  if (check) {
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 2].push('');
                    dataNew[dataNew.length - 1].push('');
                    dataNew[dataNew.length - 1].push('');
                    check = false;
                  }
                }
              } else {
                let total78 = dataNew[dataNew.length - 1].filter(
                  (item) => item === 7 || item === 8
                ).length;
                dataNew[dataNew.length - 2].push(total78);
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push(item[i + 1]);
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                // Tăng ca
                dataNew[dataNew.length - 2].push(item[i + 3]);
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');

                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push(item[i + 4]);
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push('');
                dataNew[dataNew.length - 2].push(item[i + 5]);
                dataNew[dataNew.length - 2].push('');
                return;
              }
            }
          }
        } else {
          let count = this.getEmployeesByGroupWithHeader(dataNew, teamName);

          dataNew.push([
            '',
            item[1],
            ...this.getR(endDay),
            ...this.getR(endDay),
            count.totalNT,
            '',
            count.totalNTC3,
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            count.totalTC,
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            item[endDay + 6],
            '',
            '',
            '',
            '',
            item[endDay + 7],
          ]);
        }
      });
      dataNew.push([]);
      dataNew.push([]);
      dataNew.push([]);
    });

    // Tạo một workbook mới

    dataNew.forEach((rowData: any[]) => {
      newWorksheet.addRow(rowData);
    });

    // Giả sử bạn đã có dữ liệu trong newWorksheet rồi
    for (let rowIndex = 1; rowIndex <= 6; rowIndex++) {
      const row = newWorksheet.getRow(rowIndex);
      const totalCols = newWorksheet.columnCount;

      for (let col = 1; col <= totalCols; col++) {
        const cell = row.getCell(col);
        // Chỉ set font in đậm, giữ nguyên nền
        cell.font = {
          ...cell.font, // giữ nguyên các thuộc tính font khác nếu có
          bold: true,
        };
      }
      row.commit();
    }

    const mergedSet = new Set<string>();

    merges.forEach((merge) => {
      const key = `${merge.s.r}-${merge.s.c}-${merge.e.r}-${merge.e.c}`;
      if (!mergedSet.has(key)) {
        mergedSet.add(key);

        const startRow = merge.s.r + 1;
        const startCol = merge.s.c + 1;
        const endRow = merge.e.r + 1;
        const endCol = merge.e.c + 1;

        // Chỉ merge nếu là merge dọc
        try {
          newWorksheet.mergeCells(startRow, startCol, endRow, endCol);

          // Căn giữa cả chiều ngang và dọc
          const cell = newWorksheet.getCell(startRow, startCol);
          cell.alignment = { vertical: 'middle' };
        } catch (err) {
          console.warn(
            `Skip merge due to conflict (${startRow},${startCol}→${endRow},${endCol})`,
            err
          );
        }
      } else {
        console.warn(`Duplicate merge skipped: ${key}`);
      }
    });
    newWorksheet.eachRow({ includeEmpty: true }, (row) => {
      row.eachCell({ includeEmpty: true }, (cell) => {
        if (cell.value && typeof cell.value === 'string') {
          if (dataTo.includes(cell.value.trim())) {
            cell.font = { bold: true };
          }
        }
      });
    });
    // Thêm merge nếu có
    newWorksheet.eachRow({ includeEmpty: true }, (row) => {
      if (row.number >= 5) {
        row.eachCell({ includeEmpty: true }, (cell) => {
          cell.border = {
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' },
          };
        });
      }
    });

    this.workbook2 = newWorkbook;
    console.log('done');
  }
  getEmployeesByGroupWithHeader(datatt: string | any[], groupName: any) {
    const data = [...datatt];
    const result = [];
    const resultdong2 = [];

    for (let i = 0; i < data.length; i++) {
      const row = data[i];

      if (Array.isArray(row) && row.length === 1 && row[0] === groupName) {
        let j = i + 1;
        while (j < data.length) {
          const nextRow = data[j];

          if (Array.isArray(nextRow) && typeof nextRow[1] === 'string') {
            const subRow = data[j]; // dòng phụ
            const subRowr2 = data[j + 1]; // dòng phụ

            if (Array.isArray(subRow)) {
              result.push(subRow);
            }
            if (Array.isArray(subRowr2)) {
              resultdong2.push(subRowr2);
            }
            j += 2; // bỏ qua 2 dòng
          } else {
            break; // kết thúc group
          }
        }

        break; // chỉ lấy một group
      }
    }
    console.log(resultdong2);

    const indexNT = 2 + this.numberOfDaysInMonth * 2;
    const indexNTC3 = 4 + this.numberOfDaysInMonth * 2;
    const indexTC = 14 + this.numberOfDaysInMonth * 2;
    // const indexNT = 3 + this.numberOfDaysInMonth * 2;
    console.log(result);
    let totalNT = 0;
    let totalNTC3 = 0;
    let totalTC = 0;
    for (const row of result) {
      if (Array.isArray(row)) {
        const value = row[indexNT];
        const valueNTC3 = row[indexNTC3];
        const valueTC = row[indexTC];

        // Kiểm tra nếu là số thì mới cộng
        if (typeof value === 'number') {
          totalNT += value;
        } else if (
          value &&
          typeof value === 'string' &&
          value.trim() !== '' &&
          !isNaN(Number(value))
        ) {
          totalNT += Number(value);
        }
        if (typeof valueNTC3 === 'number') {
          totalNTC3 += valueNTC3;
        } else if (
          valueNTC3 &&
          typeof valueNTC3 === 'string' &&
          value.trim() !== '' &&
          !isNaN(Number(valueNTC3))
        ) {
          totalNTC3 += Number(valueNTC3);
        }

        if (typeof valueTC === 'number') {
          totalTC += valueTC;
        } else if (
          valueTC &&
          typeof valueTC === 'string' &&
          value.trim() !== '' &&
          !isNaN(Number(valueTC))
        ) {
          totalTC += Number(valueTC);
        }
      }
    }
    console.log('totalNT:', totalNT);
    console.log('totalNTC3:', totalNTC3);

    return {
      totalNT: totalNT,
      totalNTC3: totalNTC3,
      totalTC: totalTC,
    };
  }

  // Sau khi tạo xong dataNew, tạo worksheet mới và cập nhật workbook:
  // Cập nhật merges nếu có:
  // ws['!merges'] = merges;
  encodeCell(r: number, c: number) {
    // c là số cột, convert sang chữ cái (A, B, C,...)
    const colLetter = String.fromCharCode(65 + c); // đơn giản cho 26 cột đầu
    return `${colLetter}${r + 1}`; // r + 1 vì r là 0-based, Excel là 1-based
  }
  exportExcel() {
    this.workbook2.xlsx.writeBuffer().then((buffer: BlobPart) => {
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      saveAs(blob, `BangChamCong_${this.monthYear}.xlsx`);
    });
  }
  getR(daysInMonth: any) {
    return new Array(daysInMonth).fill('');
  }
}
