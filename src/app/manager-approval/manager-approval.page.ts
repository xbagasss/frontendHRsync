import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, 
  IonBackButton, IonItem, IonLabel, IonButton, IonIcon,
  IonCard, IonCardContent, IonAvatar, IonText, IonBadge, IonGrid, IonRow, IonCol, IonToast
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBack, checkmark, close, timeOutline, alertCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-manager-approval',
  templateUrl: './manager-approval.page.html',
  styleUrls: ['./manager-approval.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonContent, IonHeader, IonToolbar, 
    IonTitle, IonButtons, IonBackButton, IonItem, IonLabel, 
    IonButton, IonIcon, IonCard, IonCardContent, IonAvatar, 
    IonText, IonBadge, IonGrid, IonRow, IonCol, IonToast
  ]
})
export class ManagerApprovalPage {
  isToastOpen = false;
  toastMessage = '';
  pendingRequests = [
    {
      id: 1,
      name: 'Budi Santoso',
      type: 'Cuti Tahunan',
      duration: '5 hari',
      date: '25 - 30 April 2026',
      reason: 'Libur Lebaran bersama keluarga',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Budi'
    },
    {
      id: 2,
      name: 'Siti Rahayu',
      type: 'Lembur',
      duration: '4 jam',
      date: '19 April 2026',
      reason: 'Deadline Proyek E-Commerce',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Siti'
    },
    {
      id: 3,
      name: 'Andi Pratama',
      type: 'Izin Sakit',
      duration: '1 hari',
      date: '18 April 2026',
      reason: 'Gejala flu dan demam',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Andi'
    }
  ];

  constructor() {
    addIcons({ chevronBack, checkmark, close, timeOutline, alertCircleOutline });
  }

  approve(id: number) {
    const request = this.pendingRequests.find(r => r.id === id);
    if (!request) return;
    
    this.pendingRequests = this.pendingRequests.filter(r => r.id !== id);
    this.toastMessage = `Pengajuan ${request.name} telah DISETUJUI.`;
    this.isToastOpen = true;
  }

  reject(id: number) {
    const request = this.pendingRequests.find(r => r.id === id);
    if (!request) return;

    this.pendingRequests = this.pendingRequests.filter(r => r.id !== id);
    this.toastMessage = `Pengajuan ${request.name} telah DITOLAK.`;
    this.isToastOpen = true;
  }

  setOpen(isOpen: boolean) {
    this.isToastOpen = isOpen;
  }
}
