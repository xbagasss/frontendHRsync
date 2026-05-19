import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, LoadingController, ToastController, AlertController } from '@ionic/angular';
import { LeaveService, OvertimeService } from 'src/app/core/services/operational.services';
import { DashboardService } from 'src/app/core/services/dashboard.service';
import { addIcons } from 'ionicons';
import { calendar, medkit, calendarOutline, chevronBack, timer, timeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-leave',
  templateUrl: './leave.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LeavePage implements OnInit {
  history: any[] = [];
  leaveForm = { type: '', start_date: '', end_date: '', reason: '', approver: '' };
  leaveBalance: number = 0;

  private leaveService = inject(LeaveService);
  private dashboardService = inject(DashboardService);
  private loadingCtrl = inject(LoadingController);
  private toastCtrl = inject(ToastController);

  constructor() {
    addIcons({ 
      'calendar': calendar, 
      'medkit': medkit, 
      'calendar-outline': calendarOutline,
      'chevron-back': chevronBack,
      'timer': timer,
      'time-outline': timeOutline
    });
  }

  ngOnInit() {
    this.loadHistory();
    this.loadBalance();
  }

  loadBalance() {
    this.dashboardService.getSummary().subscribe(res => {
      this.leaveBalance = res.leave_balance || 0;
    });
  }

  loadHistory() {
    this.leaveService.getHistory().subscribe(res => this.history = res);
  }

  async onSubmit() {
    if (!this.leaveForm.type || !this.leaveForm.start_date || !this.leaveForm.end_date || !this.leaveForm.reason) {
      this.showToast('Lengkapi semua field pengajuan', 'warning');
      return;
    }

    const loading = await this.loadingCtrl.create({ message: 'Mengirim pengajuan...' });
    await loading.present();

    this.leaveService.requestLeave(this.leaveForm).subscribe({
      next: () => {
        loading.dismiss();
        this.showToast('Pengajuan Berhasil Dikirim', 'success');
        this.loadHistory();
        this.leaveForm = { type: '', start_date: '', end_date: '', reason: '', approver: '' };
      },
      error: () => {
        loading.dismiss();
        this.showToast('Gagal mengirim pengajuan', 'danger');
      }
    });
  }

  async showToast(msg: string, color: string) {
    const toast = await this.toastCtrl.create({ message: msg, duration: 2000, color });
    toast.present();
  }
}
