import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonBackButton, IonItem, IonLabel, IonSelect, IonSelectOption,
  IonDatetime, IonInput, IonTextarea, IonButton, IonIcon,
  IonCard, IonCardContent, IonBadge, IonList, IonNote, IonDatetimeButton, IonModal, IonToast, IonSegment, IonSegmentButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBack, cloudUpload, checkmarkCircle, closeCircle, calendarOutline } from 'ionicons/icons';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-leave-request',
  templateUrl: './leave-request.page.html',
  styleUrls: ['./leave-request.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonToolbar,
    IonTitle, IonButtons, IonBackButton, IonItem, IonLabel,
    IonSelect, IonSelectOption, IonDatetime, IonInput,
    IonTextarea, IonButton, IonIcon, IonCard, IonCardContent,
    IonBadge, IonList, IonNote, IonDatetimeButton, IonModal, IonToast, IonSegment, IonSegmentButton
  ]
})
export class LeaveRequestPage {
  currentView: string = 'request';
  leaveType: string = 'tahunan';
  startDate: string = new Date().toISOString();
  endDate: string = new Date().toISOString();
  totalDays: number = 6;
  reason: string = 'Libur Lebaran bersama keluarga';

  isToastOpen = false;
  toastMessage = '';

  history = [
    { type: 'Cuti Tahunan', date: '12 Jan 2026', status: 'Disetujui', statusColor: 'success' },
    { type: 'Izin Sakit', date: '05 Feb 2026', status: 'Disetujui', statusColor: 'success' },
    { type: 'Cuti Penting', date: '20 Mar 2026', status: 'Ditolak', statusColor: 'danger' }
  ];

  constructor(private http: HttpClient) {
    addIcons({ chevronBack, cloudUpload, checkmarkCircle, closeCircle, calendarOutline });
  }

  submitRequest() {
    if (!this.reason) return;

    const newEntry = {
      type: this.leaveType === 'tahunan' ? 'Cuti Tahunan' : (this.leaveType === 'sakit' ? 'Izin Sakit' : 'Cuti Penting'),
      date: new Date(this.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'Pending',
      statusColor: 'warning'
    };

    this.history.unshift(newEntry);

    // Kirim data ke Web Admin Laravel
    const payload = {
      name: 'Budi Santoso',
      type: newEntry.type,
      reason: this.reason,
      totalDays: this.totalDays
    };

    this.http.post(environment.apiUrl + '/cuti', payload).subscribe({
      next: (res) => console.log('Cuti tersinkron ke Web:', res),
      error: (err) => console.error('Gagal kirim cuti ke Web:', err)
    });

    this.toastMessage = 'Pengajuan cuti berhasil dikirim!';
    this.isToastOpen = true;

    // Reset form
    this.reason = '';
  }

  setOpen(isOpen: boolean) {
    this.isToastOpen = isOpen;
  }
}
