import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { IonicModule, ToastController, AlertController } from '@ionic/angular';
import { AttendanceService } from 'src/app/core/services/attendance.service';
import { Geolocation } from '@capacitor/geolocation';
import { App } from '@capacitor/app';
import { addIcons } from 'ionicons';
import {
  location, locationOutline, enterOutline, exitOutline,
  checkmarkCircle, checkmarkDoneCircle, alarmOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-attendance',
  templateUrl: './attendance.page.html',
  styleUrls: ['./attendance.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, DecimalPipe]
})
export class AttendancePage implements OnInit, OnDestroy {
  attendance: any = null;
  history: any[] = [];
  lat: number = 0;
  long: number = 0;
  isLoading: boolean = false;
  currentTime: string = '';
  currentDate: string = '';
  timeStatus: string = '';

  private attendanceService = inject(AttendanceService);
  private toastCtrl = inject(ToastController);
  private alertCtrl = inject(AlertController);
  private clockInterval: any;
  private watchId: string | null = null;

  constructor() {
    addIcons({
      'location': location,
      'location-outline': locationOutline,
      'enter-outline': enterOutline,
      'exit-outline': exitOutline,
      'checkmark-circle': checkmarkCircle,
      'checkmark-done-circle': checkmarkDoneCircle,
      'alarm-outline': alarmOutline
    });
  }

  ngOnInit() {
    this.updateClock();
    this.clockInterval = setInterval(() => this.updateClock(), 1000);
    this.loadData();
    this.startLocationTracking();
  }

  ngOnDestroy() {
    if (this.clockInterval) clearInterval(this.clockInterval);
    if (this.watchId) Geolocation.clearWatch({ id: this.watchId });
  }

  updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHour = (hours % 12 || 12).toString().padStart(2, '0');
    this.currentTime = `${displayHour}:${minutes} ${ampm}`;

    // Indonesian date
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    this.currentDate = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

    // Work time status
    const h24 = now.getHours();
    if (h24 < 8) this.timeStatus = 'Belum jam kerja';
    else if (h24 < 9) this.timeStatus = '⚡ Waktunya absen masuk!';
    else if (h24 < 12) this.timeStatus = 'Jam kerja pagi aktif';
    else if (h24 < 13) this.timeStatus = 'Jam istirahat siang';
    else if (h24 < 17) this.timeStatus = 'Jam kerja sore aktif';
    else this.timeStatus = '🏠 Waktunya pulang!';
  }

  async getCurrentLocation(showPopupIfError = false): Promise<boolean> {
    try {
      const coordinates = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000
      });
      this.lat = coordinates.coords.latitude;
      this.long = coordinates.coords.longitude;
      return true;
    } catch (e) {
      // Fallback office coordinates
      this.lat = -6.295002;
      this.long = 107.313583;
      console.warn('Geolocation failed, using fallback', e);
      if (showPopupIfError) {
        const alert = await this.alertCtrl.create({
          header: '📍 Lokasi Mati',
          message: 'Gagal mendeteksi lokasi (GPS mati). Tolong buka Pengaturan, nyalakan Izin Lokasi dan GPS perangkat Anda, lalu coba absen kembali!',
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
      return false;
    }
  }

  async startLocationTracking() {
    try {
      // Periksa & minta izin lokasi terlebih dahulu
      const permStatus = await Geolocation.checkPermissions();
      if (permStatus.location !== 'granted') {
        await Geolocation.requestPermissions();
      }

      await this.getCurrentLocation();

      this.watchId = await Geolocation.watchPosition({
        enableHighAccuracy: true,
        timeout: 15000
      }, (position, err) => {
        if (position) {
          this.lat = position.coords.latitude;
          this.long = position.coords.longitude;
        }
      });
    } catch (e) {
      console.error('Error starting location tracking', e);
    }
  }

  loadData() {
    this.attendanceService.getSummary().subscribe({
      next: (res) => {
        // Handle both wrapped and unwrapped responses
        const data = res.data || res;
        this.attendance = data.today_attendance || null;
        this.history = data.history || [];
      },
      error: (err) => {
        console.error('Load summary failed', err);
        this.attendance = null;
      }
    });
  }

  async onCheckIn() {
    this.isLoading = true;

    // Paksa update lokasi saat tombol absen ditekan
    const hasLocation = await this.getCurrentLocation(true);
    if (!hasLocation) {
      this.isLoading = false;
      return; // Stop absen jika GPS mati
    }

    this.attendanceService.checkIn(this.lat, this.long).subscribe({
      next: () => {
        this.showToast('✅ Berhasil Check-in!', 'success');
        this.loadData();
        this.isLoading = false;
      },
      error: (err) => {
        const msg = err.error?.message || 'Gagal Check-in. Coba lagi.';
        this.showToast(`❌ ${msg}`, 'danger');
        this.isLoading = false;
      }
    });
  }

  async onCheckOut() {
    this.isLoading = true;

    // Paksa update lokasi saat tombol pulang ditekan
    const hasLocation = await this.getCurrentLocation(true);
    if (!hasLocation) {
      this.isLoading = false;
      return; // Stop absen jika GPS mati
    }

    this.attendanceService.checkOut(this.lat, this.long).subscribe({
      next: () => {
        this.showToast('✅ Berhasil Check-out!', 'success');
        this.loadData();
        this.isLoading = false;
      },
      error: (err) => {
        const msg = err.error?.message || 'Gagal Check-out. Coba lagi.';
        this.showToast(`❌ ${msg}`, 'danger');
        this.isLoading = false;
      }
    });
  }

  async showToast(msg: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2500,
      color,
      position: 'top'
    });
    toast.present();
  }
}
