import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonIcon, IonGrid, IonRow, IonCol } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBack, timeOutline, checkmarkCircle, calendarOutline, locationOutline, logInOutline, logOutOutline, closeCircleOutline } from 'ionicons/icons';
import { AttendanceService } from '../core/services/attendance.service';

@Component({
  selector: 'app-absensi',
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home" [icon]="'chevron-back'"></ion-back-button>
        </ion-buttons>
        <ion-title>Riwayat Kehadiran</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="banner-wrap">
        <div class="header-banner">
          <div class="banner-content">
            <p>Performa Kehadiran</p>
            <h2>{{ currentMonthName }}</h2>
            <ion-grid>
              <ion-row>
                <ion-col size="4">
                  <div class="stat-box">
                    <span class="val">{{ performance.hadir }}</span>
                    <span class="lbl">Hadir</span>
                  </div>
                </ion-col>
                <ion-col size="4">
                  <div class="stat-box">
                    <span class="val">{{ performance.izin }}</span>
                    <span class="lbl">Izin</span>
                  </div>
                </ion-col>
                <ion-col size="4">
                  <div class="stat-box">
                    <span class="val">{{ performance.alpa }}</span>
                    <span class="lbl">Alpa</span>
                  </div>
                </ion-col>
              </ion-row>
            </ion-grid>
          </div>
        </div>
      </div>

      <div class="section-title">Log Absensi Harian</div>

      <div class="history-container">
        <div class="history-item-card" *ngFor="let item of history">
          <div class="date-badge" [class.is-empty]="item.in === '-'">
            <span class="day">{{ item.date.split(' ')[0] }}</span>
            <span class="month">{{ item.date.split(' ')[1] }}</span>
          </div>
          
          <div class="info-content">
            <div class="top-row">
              <h3>{{ item.day }}</h3>
              <div class="status-tag" [class.present]="item.in !== '-'" [class.absent]="item.in === '-'">
                {{ item.in !== '-' ? 'Hadir' : 'Libur/Alpa' }}
              </div>
            </div>
            
            <div class="time-grid" *ngIf="item.in !== '-'">
              <div class="time-block">
                <ion-icon name="log-in-outline" color="primary"></ion-icon>
                <div>
                  <span class="label">Masuk</span>
                  <span class="value">{{ item.in }}</span>
                </div>
              </div>
              <div class="time-block">
                <ion-icon name="log-out-outline" color="success"></ion-icon>
                <div>
                  <span class="label">Pulang</span>
                  <span class="value">{{ item.out }}</span>
                </div>
              </div>
            </div>

            <div class="empty-state" *ngIf="item.in === '-'">
              <ion-icon name="close-circle-outline"></ion-icon>
              <span>Tidak ada catatan kehadiran</span>
            </div>
          </div>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    ion-toolbar { --padding-top: 20px; }
    
    .banner-wrap { padding: 20px; }
    .header-banner {
      background: linear-gradient(135deg, #0052cc 0%, #00b8d9 100%);
      border-radius: 28px;
      padding: 24px;
      color: white;
      box-shadow: 0 15px 30px rgba(0, 82, 204, 0.2);
    }
    .banner-content p { margin: 0; font-size: 14px; opacity: 0.8; font-weight: 500; }
    .banner-content h2 { margin: 4px 0 20px; font-size: 24px; font-weight: 700; }
    
    .stat-box { background: rgba(255,255,255,0.15); border-radius: 16px; padding: 12px; display: flex; flex-direction: column; align-items: center; backdrop-filter: blur(10px); }
    .stat-box .val { font-size: 18px; font-weight: 700; }
    .stat-box .lbl { font-size: 10px; text-transform: uppercase; opacity: 0.8; margin-top: 2px; }

    .section-title { padding: 10px 24px 15px; font-weight: 700; color: #1a1a1a; font-size: 16px; }

    .history-container { padding: 0 20px 20px; }
    .history-item-card {
      background: white;
      border-radius: 20px;
      padding: 16px;
      display: flex;
      gap: 16px;
      margin-bottom: 16px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.03);
      border: 1px solid #f0f0f0;
      transition: transform 0.2s;
    }
    .history-item-card:active { transform: scale(0.98); }

    .date-badge {
      width: 60px;
      height: 60px;
      background: #f4f7fe;
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .date-badge.is-empty { background: #fff1f1; }
    .date-badge .day { font-size: 20px; font-weight: 700; color: #1a1a1a; line-height: 1; }
    .date-badge .month { font-size: 10px; text-transform: uppercase; color: #666; font-weight: 600; margin-top: 2px; }

    .info-content { flex: 1; display: flex; flex-direction: column; justify-content: center; }
    .top-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .top-row h3 { margin: 0; font-size: 16px; font-weight: 700; color: #1a1a1a; }
    
    .status-tag { font-size: 10px; font-weight: 700; padding: 4px 10px; border-radius: 8px; text-transform: uppercase; }
    .status-tag.present { background: #eaffe5; color: #36b37e; }
    .status-tag.absent { background: #fff1f1; color: #ff5630; }

    .time-grid { display: flex; gap: 20px; }
    .time-block { display: flex; align-items: center; gap: 8px; }
    .time-block ion-icon { font-size: 20px; }
    .time-block div { display: flex; flex-direction: column; }
    .time-block .label { font-size: 10px; color: #999; text-transform: uppercase; font-weight: 600; }
    .time-block .value { font-size: 14px; font-weight: 700; color: #1a1a1a; }

    .empty-state { display: flex; align-items: center; gap: 8px; color: #999; font-size: 13px; font-style: italic; }
    .empty-state ion-icon { font-size: 18px; }
  `],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonIcon, IonGrid, IonRow, IonCol, CommonModule]
})
export class AbsensiPage implements OnInit {
  history: any[] = [];
  performance: any = { hadir: 0, izin: 0, alpa: 0 };
  currentMonthName: string = '';
  private attendanceService = inject(AttendanceService);

  constructor() {
    addIcons({ chevronBack, timeOutline, checkmarkCircle, calendarOutline, locationOutline, logInOutline, logOutOutline, closeCircleOutline });
  }

  ngOnInit() {
    this.attendanceService.getSummary().subscribe({
      next: (res) => {
        const data = res.data || res;
        const apiHistory = data.history || [];

        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        let countHadir = 0;

        apiHistory.forEach((item: any) => {
          const d = new Date(item.date);
          if (d.getMonth() === currentMonth && d.getFullYear() === currentYear && item.clock_in) {
            countHadir++;
          }
        });

        this.performance = data.performance || { hadir: countHadir, izin: 0, alpa: 0 };

        const fullMonths = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        this.currentMonthName = `${fullMonths[currentMonth]} ${currentYear}`;

        // Memetakan data dari backend Laravel ke dalam format tampilan
        this.history = apiHistory.map((item: any) => {
          const d = new Date(item.date);
          const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
          const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

          return {
            date: `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`,
            day: days[d.getDay()],
            in: item.clock_in ? item.clock_in.substring(0, 5) : '-',
            out: item.clock_out ? item.clock_out.substring(0, 5) : '-'
          };
        });
      },
      error: (err) => console.error('Gagal mengambil histori absen', err)
    });
  }
}
