import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { AuthService } from 'src/app/core/services/auth.service';
import { DashboardService } from 'src/app/core/services/dashboard.service';
import { UserService } from 'src/app/core/services/user.service';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { briefcase, mail, call, business, logOut, chevronForward, cameraOutline, lockClosed } from 'ionicons/icons';
import { LoadingController, ToastController } from '@ionic/angular';

import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ProfilePage implements OnInit {
  user: any = null;
  private authService = inject(AuthService);
  private dashboardService = inject(DashboardService);
  private userService = inject(UserService);
  private alertCtrl = inject(AlertController);
  private loadingCtrl = inject(LoadingController);
  private toastCtrl = inject(ToastController);
  private router = inject(Router);

  constructor() {
    addIcons({
      'briefcase': briefcase,
      'mail': mail,
      'call': call,
      'business': business,
      'log-out': logOut,
      'chevron-forward': chevronForward,
      'camera-outline': cameraOutline,
      'lock-closed': lockClosed
    });
  }

  ngOnInit() {
    // Tampilkan data lokal segera jika ada
    this.authService.getUser().subscribe(user => {
      if (user) this.user = user;
    });
    this.syncProfile();
  }

  syncProfile() {
    this.userService.getProfile().subscribe({
      next: (res) => {
        const freshUser = res.user || res.data?.user || res.data || res;
        if (freshUser) {
          console.log('DEBUG PHOTO PATH:', freshUser?.employee?.photo);
          this.user = { ...this.user, ...freshUser };
          this.authService.updateUserInState(this.user);
        }
      },
      error: (err) => {
        console.warn('Gagal sinkronisasi profil, menggunakan data lokal', err);
      }
    });
  }

  async onLogout() {
    const alert = await this.alertCtrl.create({
      header: 'Keluar',
      message: 'Apakah Anda yakin ingin keluar dari aplikasi?',
      buttons: [
        { text: 'Batal', role: 'cancel' },
        { text: 'Ya, Keluar', handler: () => this.authService.logout() }
      ]
    });
    await alert.present();
  }

  goToForgot() {
    this.router.navigateByUrl('/forgot-password');
  }

  async showToast(msg: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 3000,
      color: color,
      position: 'top'
    });
    await toast.present();
  }
}
