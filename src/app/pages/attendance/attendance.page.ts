import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { AttendanceService } from 'src/app/core/services/attendance.service';
import { Geolocation } from '@capacitor/geolocation';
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
    const days = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
    const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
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

  async getCurrentLocation() {
    try {
      const coordinates = await Geolocation.getCurrentPosition({
        enableHighAccuracy: false, // Set false for faster response on laptops
        timeout: 5000
      });
      this.lat = coordinates.coords.latitude;
      this.long = coordinates.coords.longitude;
    } catch (e) {
      // Fallback office coordinates
      this.lat = -6.295002;
      this.long = 107.313583;
      console.warn('Geolocation failed, using fallback', e);
    }
  }

  async startLocationTracking() {
    try {
      await this.getCurrentLocation();
      
      this.watchId = await Geolocation.watchPosition({
        enableHighAccuracy: false,
        timeout: 5000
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
