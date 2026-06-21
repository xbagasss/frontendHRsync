import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { DashboardService } from 'src/app/core/services/dashboard.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { addIcons } from 'ionicons';
import {
  statsChart, shieldCheckmark, calendarClear,
  time, calendarOutline, wallet, timer,
  chevronForward, alarm, alarmOutline, grid,
  checkmarkDoneCircle, documentText, helpBuoy
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule]
})
export class HomePage implements OnInit, OnDestroy {
  summary: any = null;
  currentTime: string = '';
  currentDate: string = '';
  attendanceStatus: string = 'Belum check-in hari ini';
  private clockInterval: any;

  private dashboardService = inject(DashboardService);
  private authService = inject(AuthService);

  constructor() {
    addIcons({
      'stats-chart': statsChart,
      'shield-checkmark': shieldCheckmark,
      'calendar-clear': calendarClear,
      'time': time,
      'calendar-outline': calendarOutline,
      'wallet': wallet,
      'timer': timer,
      'chevron-forward': chevronForward,
      'alarm': alarm,
      'alarm-outline': alarmOutline,
      grid,
      'checkmark-done-circle': checkmarkDoneCircle,
      'document-text': documentText,
      'help-buoy': helpBuoy
    });
  }

  ngOnInit() {
    this.updateClock();
    this.clockInterval = setInterval(() => this.updateClock(), 1000);

    // Langsung ambil data user dari auth state untuk konsistensi UI
    this.authService.getUser().subscribe(user => {
      if (user) {
        if (!this.summary) this.summary = {};
        this.summary.user = user;
      }
    });

    this.dashboardService.getSummary().subscribe({
      next: (res) => {
        // Gabungkan hasil dashboard dengan data user yang sudah ada
        this.summary = { ...this.summary, ...res };
      },
      error: () => {
        // Jangan timpa data user jika API summary gagal
        if (!this.summary || !this.summary.user) {
          this.summary = {
            user: { name: 'Karyawan HRSync' },
            leave_balance: 0,
            overtime_hours: 0
          };
        }
      }
    });
  }

  ngOnDestroy() {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
    }
  }

  updateClock() {
    const now = new Date();

    // Format jam: HH:MM AM/PM
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHour = (hours % 12 || 12).toString().padStart(2, '0');
    this.currentTime = `${displayHour}:${minutes} ${ampm}`;

    // Format tanggal bahasa Indonesia
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    this.currentDate = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

    // Update attendance status
    const hour24 = now.getHours();
    if (hour24 < 8) {
      this.attendanceStatus = 'Belum waktunya absen';
    } else if (hour24 < 9) {
      this.attendanceStatus = 'Waktunya absen masuk!';
    } else if (hour24 < 17) {
      this.attendanceStatus = 'Jam kerja aktif';
    } else {
      this.attendanceStatus = 'Saatnya pulang, jangan lupa absen!';
    }
  }
}
