import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonCard, IonCardContent, IonIcon, IonText, IonButton, IonFab, IonFabButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBack, timeOutline, addOutline, checkmarkCircleOutline, hourglassOutline } from 'ionicons/icons';

@Component({
  selector: 'app-overtime',
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home" [icon]="'chevron-back'"></ion-back-button>
        </ion-buttons>
        <ion-title>Riwayat Lembur</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <!-- Summary Card -->
      <div class="summary-card-wrap">
        <ion-card class="summary-card">
          <ion-card-content>
            <div class="flex-center">
              <div class="stat">
                <p>Bulan Ini</p>
                <h2>12.5 <span>Jam</span></h2>
              </div>
              <div class="divider"></div>
              <div class="stat">
                <p>Estimasi Bonus</p>
                <h2>Rp 435k</h2>
              </div>
            </div>
          </ion-card-content>
        </ion-card>
      </div>

      <div class="section-title">Riwayat Pengajuan</div>
      
      <ion-list lines="full">
        <ion-item *ngFor="let item of overtimeList">
          <ion-icon 
            [name]="item.status === 'Approved' ? 'checkmark-circle-outline' : 'hourglass-outline'" 
            slot="start" 
            [color]="item.status === 'Approved' ? 'success' : 'warning'">
          </ion-icon>
          <ion-label>
            <h3>{{ item.date }}</h3>
            <p>{{ item.startTime }} - {{ item.endTime }} ({{ item.duration }} Jam)</p>
            <p class="reason">{{ item.reason }}</p>
          </ion-label>
          <div slot="end" class="status-badge" [class.approved]="item.status === 'Approved'">
            {{ item.status }}
          </div>
        </ion-item>
      </ion-list>

      <!-- Float Action Button -->
      <ion-fab vertical="bottom" horizontal="end" slot="fixed">
        <ion-fab-button color="primary">
          <ion-icon name="add-outline"></ion-icon>
        </ion-fab-button>
      </ion-fab>
    </ion-content>
  `,
  styles: [`
    ion-toolbar { --padding-top: 20px; }
    .summary-card-wrap { padding: 20px; }
    .summary-card {
      background: linear-gradient(135deg, #6236ff 0%, #9013fe 100%);
      border-radius: 24px;
      margin: 0;
      color: white;
    }
    .flex-center { display: flex; justify-content: space-around; align-items: center; padding: 10px 0; }
    .divider { width: 1px; height: 40px; background: rgba(255,255,255,0.2); }
    .stat p { font-size: 12px; opacity: 0.8; margin-bottom: 4px; }
    .stat h2 { font-size: 24px; font-weight: 700; margin: 0; }
    .stat h2 span { font-size: 14px; font-weight: 400; }

    .section-title { padding: 24px 20px 10px; font-weight: 700; color: #666; font-size: 14px; text-transform: uppercase; }
    
    ion-item { --padding-start: 20px; }
    h3 { font-weight: 600; margin: 0; font-size: 15px; }
    p { font-size: 13px; margin: 2px 0 0; }
    .reason { font-style: italic; color: #888; }

    .status-badge {
      font-size: 11px;
      font-weight: 700;
      padding: 4px 8px;
      border-radius: 8px;
      background: #fff8e5;
      color: #ffab00;
    }
    .status-badge.approved {
      background: #eaffe5;
      color: #36b37e;
    }

    ion-fab-button { --box-shadow: 0 10px 20px rgba(98, 54, 255, 0.3); }
  `],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonCard, IonCardContent, IonIcon, IonText, IonButton, IonFab, IonFabButton, CommonModule]
})
export class OvertimePage {
  overtimeList = [
    { date: '18 Mei 2026', startTime: '17:00', endTime: '20:00', duration: '3.0', reason: 'Penyelesaian laporan bulanan', status: 'Approved' },
    { date: '19 Mei 2026', startTime: '17:00', endTime: '19:30', duration: '2.5', reason: 'Meeting koordinasi IT', status: 'Approved' },
    { date: '21 Mei 2026', startTime: '17:00', endTime: '19:00', duration: '2.0', reason: 'Update server core', status: 'Pending' },
  ];

  constructor() {
    addIcons({ chevronBack, timeOutline, addOutline, checkmarkCircleOutline, hourglassOutline });
  }
}
