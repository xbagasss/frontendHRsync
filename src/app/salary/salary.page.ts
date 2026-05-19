import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonCard, IonCardContent, IonIcon, IonText } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBack, walletOutline, downloadOutline } from 'ionicons/icons';

@Component({
  selector: 'app-salary',
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home" [icon]="'chevron-back'"></ion-back-button>
        </ion-buttons>
        <ion-title>Laporan Gaji</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="salary-card-wrap">
        <ion-card class="main-salary-card">
          <ion-card-content>
            <p>Gaji Bulan Mei (Estimasi)</p>
            <h2>Rp 8.750.000</h2>
            <div class="status-tag">Terbayar</div>
          </ion-card-content>
        </ion-card>
      </div>

      <div class="section-title">Rincian Komponen</div>
      <ion-list lines="full">
        <ion-item>
          <ion-label>Gaji Pokok</ion-label>
          <ion-text slot="end">Rp 6.500.000</ion-text>
        </ion-item>
        <ion-item>
          <ion-label>Tunjangan Jabatan</ion-label>
          <ion-text slot="end">Rp 1.500.000</ion-text>
        </ion-item>
        <ion-item>
          <ion-label>Uang Makan & Lembur</ion-label>
          <ion-text slot="end">Rp 750.000</ion-text>
        </ion-item>
      </ion-list>

      <div class="section-title">Riwayat Slip Gaji</div>
      <ion-list lines="full">
        <ion-item button *ngFor="let month of months">
          <ion-icon name="wallet-outline" slot="start" color="primary"></ion-icon>
          <ion-label>
            <h3>Slip Gaji {{ month }}</h3>
            <p>Sudah dapat diunduh</p>
          </ion-label>
          <ion-icon name="download-outline" slot="end" color="medium"></ion-icon>
        </ion-item>
      </ion-list>
    </ion-content>
  `,
  styles: [`
    ion-toolbar { --padding-top: 20px; }
    .salary-card-wrap { padding: 20px; }
    .main-salary-card {
      background: linear-gradient(135deg, #0052cc 0%, #00b8d9 100%);
      border-radius: 24px;
      margin: 0;
      color: white;
    }
    .main-salary-card h2 { font-size: 32px; font-weight: 700; margin: 12px 0; }
    .main-salary-card p { opacity: 0.8; margin: 0; font-size: 14px; }
    .status-tag { 
      display: inline-block; padding: 6px 12px; background: rgba(255,255,255,0.2); 
      border-radius: 10px; font-size: 12px; font-weight: 600;
    }
    .section-title { padding: 24px 20px 10px; font-weight: 700; color: #666; font-size: 14px; text-transform: uppercase; }
    ion-item { --padding-start: 20px; font-size: 15px; }
    ion-text { font-weight: 700; color: #1a1a1a; }
    h3 { font-weight: 600; margin: 0; }
  `],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonCard, IonCardContent, IonIcon, IonText, CommonModule]
})
export class SalaryPage {
  months = ['April 2026', 'Maret 2026', 'Februari 2026'];
  constructor() {
    addIcons({ chevronBack, walletOutline, downloadOutline });
  }
}
