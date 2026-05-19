import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonAvatar, IonList, IonItem, IonLabel, IonIcon, IonButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personOutline, mailOutline, lockClosedOutline, logOutOutline, chevronForwardOutline, businessOutline } from 'ionicons/icons';

@Component({
  selector: 'app-profile',
  template: `
    <ion-content>
      <div class="profile-header">
        <ion-avatar>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Budi" />
        </ion-avatar>
        <h2>Budi Santoso</h2>
        <p>Software Engineer</p>
      </div>

      <div class="settings-group">
        <div class="group-title">Informasi Akun</div>
        <ion-list lines="none">
          <ion-item button>
            <ion-icon name="person-outline" slot="start" color="primary"></ion-icon>
            <ion-label>Edit Profil</ion-label>
            <ion-icon name="chevron-forward-outline" slot="end" color="medium"></ion-icon>
          </ion-item>
          <ion-item button>
            <ion-icon name="business-outline" slot="start" color="secondary"></ion-icon>
            <ion-label>Data Karyawan</ion-label>
            <ion-icon name="chevron-forward-outline" slot="end" color="medium"></ion-icon>
          </ion-item>
        </ion-list>
      </div>

      <div class="settings-group">
        <div class="group-title">Sistem</div>
        <ion-list lines="none">
          <ion-item button>
            <ion-icon name="lock-closed-outline" slot="start"></ion-icon>
            <ion-label>Ganti Password</ion-label>
          </ion-item>
          <ion-item button class="logout-item" (click)="doLogout()">
            <ion-icon name="log-out-outline" slot="start" color="danger"></ion-icon>
            <ion-label color="danger">Keluar</ion-label>
          </ion-item>
        </ion-list>
      </div>

      <div class="app-version">Version 1.0.0 (Stable)</div>
    </ion-content>
  `,
  styles: [`
    .profile-header {
      padding: 60px 20px 30px;
      text-align: center;
      background: linear-gradient(to bottom, #f4f7fe 0%, #ffffff 100%);
    }
    ion-avatar { width: 100px; height: 100px; margin: 0 auto 16px; border: 4px solid white; box-shadow: 0 10px 20px rgba(0,0,0,0.05); }
    h2 { font-weight: 700; color: #1a1a1a; margin: 0; }
    p { color: #666; margin: 4px 0 0; }
    .settings-group { padding: 0 20px 20px; }
    .group-title { font-size: 13px; font-weight: 600; color: #999; margin-bottom: 12px; text-transform: uppercase; padding-left: 10px; }
    ion-list { border-radius: 20px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.03); background: #fff; padding: 5px 0; }
    ion-item { --padding-start: 15px; --inner-padding-end: 15px; font-size: 15px; font-weight: 500; }
    .app-version { text-align: center; color: #ccc; font-size: 11px; padding: 20px; }
  `],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonAvatar, IonList, IonItem, IonLabel, IonIcon, IonButton, CommonModule]
})
export class ProfilePage {
  constructor(private router: Router) {
    addIcons({ personOutline, mailOutline, lockClosedOutline, logOutOutline, chevronForwardOutline, businessOutline });
  }

  doLogout() {
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}
