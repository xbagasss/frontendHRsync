import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonAvatar, IonButton, IonIcon, IonLabel, IonBadge, IonText, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonToast } from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { HttpClient } from '@angular/common/http';
import { home, calendar, documentText, time, person, location, statsChart, chevronForward, batteryFull, wifi, cellular, timerOutline } from 'ionicons/icons';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Geolocation } from '@capacitor/geolocation';
import { environment } from '../../environments/environment';
import { App } from '@capacitor/app';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [CommonModule, RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonAvatar, IonButton, IonIcon, IonLabel, IonBadge, IonText, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonToast],
})
export class HomePage implements OnInit {
  isCheckedIn: boolean = false;
  isCheckedOut: boolean = false;
  checkInTime: string = '--:--';
  checkOutTime: string = '--:--';
  toastMessage: string = '';
  isToastOpen: boolean = false;

  constructor(private http: HttpClient, private alertCtrl: AlertController) {
    addIcons({ home, calendar, documentText, time, person, location, statsChart, chevronForward, batteryFull, wifi, cellular, timerOutline });
  }

  ngOnInit() {
    const savedAbsen = localStorage.getItem('user_absen_today');
    if (savedAbsen) {
      const data = JSON.parse(savedAbsen);
      this.isCheckedIn = data.isCheckedIn || false;
      this.isCheckedOut = data.isCheckedOut || false;
      this.checkInTime = data.time || '--:--';
      this.checkOutTime = data.outTime || '--:--';
    }
  }

  async handleAbsen() {
    try {
      // 0. Minta Izin
      const permStatus = await Geolocation.checkPermissions();
      if (permStatus.location !== 'granted') {
        await Geolocation.requestPermissions();
      }

      // 1. Ambil Lokasi
      const coordinates = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15000
      });
      const lat = coordinates.coords.latitude;
      const lng = coordinates.coords.longitude;

      const now = new Date();
      const timeString = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

      if (!this.isCheckedIn) {
        // Logika Absen Masuk
        this.isCheckedIn = true;
        this.checkInTime = timeString;
        this.saveToStorage();
        this.sendToWebAdmin('Check-in', lat, lng, undefined);
        this.toastMessage = 'Berhasil Absen Masuk!';
      } else if (!this.isCheckedOut) {
        // Logika Absen Pulang
        this.isCheckedOut = true;
        this.checkOutTime = timeString;
        this.saveToStorage();
        this.sendToWebAdmin('Check-out', lat, lng, undefined);
        this.toastMessage = 'Berhasil Absen Pulang!';
      }

      this.isToastOpen = true;
    } catch (error) {
      console.error('Absen gagal:', error);

      // Tampilkan popup peringatan alih-alih toast kecil
      const alert = await this.alertCtrl.create({
        header: '📍 Lokasi Mati',
        message: 'Gagal mendeteksi lokasi. Tolong buka Pengaturan lalu nyalakan Izin Lokasi dan pastikan GPS Anda aktif.',
        buttons: [
          {
            text: 'Nanti',
            role: 'cancel'
          },
          {
            text: 'Buka Pengaturan',
            handler: () => {
              if (App && (App as any).openAppSettings) {
                (App as any).openAppSettings();
              }
            }
          }
        ]
      });
      await alert.present();
    }
  }

  // Fungsi pengiriman data ke Web Laravel
  sendToWebAdmin(type: string, lat: number, lng: number, photo: string | undefined) {
    const endpoint = type === 'Check-in' ? '/attendance/check-in' : '/attendance/check-out';
    const payload = {
      lat: lat,
      long: lng,
      photo: photo
    };

    // Catatan: Di aplikasi nyata, tambahkan header Authorization Bearer token
    this.http.post(environment.apiUrl + endpoint, payload).subscribe({
      next: (res) => console.log('Data tersinkron ke Web Admin:', res),
      error: (err) => console.error('Gagal kirim ke Web (Cek CORS/Server/Auth):', err)
    });
  }

  saveToStorage() {
    const dataAbsen = {
      isCheckedIn: this.isCheckedIn,
      isCheckedOut: this.isCheckedOut,
      time: this.checkInTime,
      outTime: this.checkOutTime,
      date: new Date().toDateString()
    };
    localStorage.setItem('user_absen_today', JSON.stringify(dataAbsen));
  }

  setOpen(isOpen: boolean) {
    this.isToastOpen = isOpen;
  }
}
