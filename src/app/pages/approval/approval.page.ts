import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, LoadingController, ToastController, AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { addIcons } from 'ionicons';
import { checkmarkDoneCircle, cafeOutline, chevronBack } from 'ionicons/icons';

@Component({
  selector: 'app-approval',
  templateUrl: './approval.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ApprovalPage implements OnInit {
  segment = 'leaves';
  pendingLeaves: any[] = [];
  pendingOvertimes: any[] = [];
  
  private http = inject(HttpClient);
  private loadingCtrl = inject(LoadingController);
  private toastCtrl = inject(ToastController);
  private alertCtrl = inject(AlertController);

  constructor() {
    addIcons({
      'checkmark-done-circle': checkmarkDoneCircle,
      'cafe-outline': cafeOutline,
      'chevron-back': chevronBack
    });
  }

  ngOnInit() {
    this.loadPending();
  }

  loadPending() {
    this.http.get(`${environment.apiUrl}/manager/approvals`).subscribe((res: any) => {
      this.pendingLeaves = res.leaves;
      this.pendingOvertimes = res.overtimes;
    });
  }

  async onApprove(type: string, id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Konfirmasi',
      message: `Setujui pengajuan ${type} ini?`,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Setujui',
          handler: () => this.processApproval(type, id, 'approved')
        }
      ]
    });
    await alert.present();
  }

  async onReject(type: string, id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Tolak',
      message: 'Berikan alasan penolakan:',
      inputs: [{ name: 'reason', type: 'textarea', placeholder: 'Alasan...' }],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Tolak',
          handler: (data) => this.processApproval(type, id, 'rejected', data.reason)
        }
      ]
    });
    await alert.present();
  }

  async processApproval(type: string, id: number, status: string, reason?: string) {
    const loading = await this.loadingCtrl.create({ message: 'Memproses...' });
    await loading.present();

    const url = type === 'Cuti' ? `/manager/approve-leave/${id}` : `/manager/approve-overtime/${id}`;
    
    this.http.post(`${environment.apiUrl}${url}`, { status, reason }).subscribe({
      next: () => {
        loading.dismiss();
        this.showToast('Berhasil diproses', 'success');
        this.loadPending();
      },
      error: () => {
        loading.dismiss();
        this.showToast('Gagal memproses pengajuan', 'danger');
      }
    });
  }

  async showToast(msg: string, color: string) {
    const toast = await this.toastCtrl.create({ message: msg, duration: 2000, color });
    toast.present();
  }
}
