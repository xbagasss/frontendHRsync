import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { AuthService } from 'src/app/core/services/auth.service';
import { DashboardService } from 'src/app/core/services/dashboard.service';
import { UserService } from 'src/app/core/services/user.service';
import { addIcons } from 'ionicons';
import { briefcase, mail, call, business, logOut, chevronForward, cameraOutline, lockClosed } from 'ionicons/icons';
import { LoadingController, ToastController } from '@ionic/angular';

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
    this.dashboardService.getSummary().subscribe({
      next: (res) => {
        const freshUser = res.user || res.data?.user || res.data || res;
        if (freshUser) {
           this.user = { ...this.user, ...freshUser };
           this.authService.updateUserInState(this.user);
        }
      },
      error: (err) => {
        console.warn('Gagal sinkronisasi profil, menggunakan data lokal', err);
      }
    });
  }

  async onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const loading = await this.loadingCtrl.create({
      message: 'Mengunggah foto...',
      spinner: 'crescent'
    });
    await loading.present();
    
    this.userService.updatePhoto(file).subscribe({
      next: async (res) => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Foto profil berhasil diperbarui!',
          duration: 3000,
          color: 'success',
          position: 'top'
        });
        await toast.present();
        this.syncProfile();
      },
      error: async (err) => {
        await loading.dismiss();
        console.error('Upload failed', err);
        const errorMessage = err.error?.message || 'Gagal mengunggah foto. Periksa koneksi atau ukuran file.';
        const toast = await this.toastCtrl.create({
          message: errorMessage,
          duration: 5000,
          color: 'danger',
          position: 'top'
        });
        await toast.present();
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
}
