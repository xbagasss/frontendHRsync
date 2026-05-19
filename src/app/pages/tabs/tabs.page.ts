import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  homeOutline, alarmOutline, calendarOutline, 
  walletOutline, personOutline,
  home, alarm, calendar, wallet, person
} from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  template: `
    <ion-tabs>
      <ion-tab-bar slot="bottom">

        <ion-tab-button tab="home">
          <ion-icon name="home"></ion-icon>
          <ion-label>Home</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="attendance">
          <ion-icon name="alarm"></ion-icon>
          <ion-label>Absensi</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="leave">
          <ion-icon name="calendar"></ion-icon>
          <ion-label>Cuti</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="salary">
          <ion-icon name="wallet"></ion-icon>
          <ion-label>Gaji</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="profile">
          <ion-icon name="person"></ion-icon>
          <ion-label>Profil</ion-label>
        </ion-tab-button>

      </ion-tab-bar>
    </ion-tabs>
  `,
  standalone: true,
  imports: [IonicModule],
  styles: [`
    ion-tabs {
      background: #f8fafc;
    }
    ion-tab-bar {
      --border-style: none;
      height: 85px;
      --background: #ffffff;
      border-top: 1px solid rgba(0, 0, 0, 0.05);
      box-shadow: 0 -10px 40px rgba(0,0,0,0.08);
      padding-bottom: env(safe-area-inset-bottom);
      border-radius: 30px 30px 0 0;
      transition: all 0.3s ease;
    }
    ion-tab-button {
      --color: #94a3b8;
      --color-selected: #2563eb;
      transition: all 0.2s ease;
    }
    ion-tab-button ion-label {
      font-weight: 700;
      font-size: 11px;
      letter-spacing: 0.02em;
    }
    ion-tab-button:active {
      transform: scale(0.9);
    }
  `]
})
export class TabsPage {
  constructor() {
    addIcons({ 
      home, alarm, calendar, wallet, person,
      homeOutline, alarmOutline, calendarOutline, walletOutline, personOutline 
    });
  }
}
