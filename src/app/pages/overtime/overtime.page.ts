import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { OvertimeService } from 'src/app/core/services/operational.services';
import { DashboardService } from 'src/app/core/services/dashboard.service';
import { addIcons } from 'ionicons';
import { briefcase, timer, timeOutline, calendarOutline, sunnyOutline } from 'ionicons/icons';

@Component({
  selector: 'app-overtime',
  templateUrl: './overtime.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class OvertimePage implements OnInit {
  history: any[] = [];
  form = { date: '', type: 'workday', duration: 1, reason: '' };
  totalHours: number = 0;
  
  private overtimeService = inject(OvertimeService);
  private dashboardService = inject(DashboardService);
  private loadingCtrl = inject(LoadingController);
  private toastCtrl = inject(ToastController);

  constructor() {
    addIcons({ 
      'timer': timer, 
      'time-outline': timeOutline,
      'calendar-outline': calendarOutline,
      'sunny-outline': sunnyOutline,
      'briefcase': briefcase
    });
  }

  ngOnInit() { 
    this.loadHistory(); 
    this.loadStats();
  }

  loadStats() {
    this.dashboardService.getSummary().subscribe(res => {
      this.totalHours = res.overtime_hours || 0;
    });
  }

  loadHistory() {
    this.overtimeService.getHistory().subscribe(res => this.history = res);
  }

  async onSubmit() {
    if (!this.form.date || !this.form.reason) {
      this.showToast('Lengkapi data lembur', 'warning');
      return;
    }

    const loading = await this.loadingCtrl.create({ message: 'Mengirim pengajuan...' });
    await loading.present();

    this.overtimeService.requestOvertime(this.form).subscribe({
      next: () => {
        loading.dismiss();
        this.showToast('Pengajuan Lembur Berhasil', 'success');
        this.loadHistory();
        this.form = { date: '', type: 'workday', duration: 1, reason: '' };
      },
      error: (err) => {
        loading.dismiss();
        console.error('Overtime request failed', err);
        const msg = err.error?.message || 'Gagal mengirim pengajuan';
        this.showToast(msg, 'danger');
      }
    });
  }

  async showToast(msg: string, color: string) {
    const toast = await this.toastCtrl.create({ message: msg, duration: 2000, color });
    toast.present();
  }
}
