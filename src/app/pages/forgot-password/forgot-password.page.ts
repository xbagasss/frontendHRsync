import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController, ToastController, LoadingController } from '@ionic/angular';
import { AuthService } from 'src/app/core/services/auth.service';
import { addIcons } from 'ionicons';
import { mailOutline, keyOutline } from 'ionicons/icons';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ForgotPasswordPage {
  email = '';

  private authService = inject(AuthService);
  private navCtrl = inject(NavController);
  private toastCtrl = inject(ToastController);
  private loadingCtrl = inject(LoadingController);

  constructor() {
    addIcons({ mailOutline, keyOutline });
  }

  async onReset() {
    if (!this.email) {
      this.showToast('Masukkan alamat manajemen email Anda.', 'warning');
      return;
    }
    const loading = await this.loadingCtrl.create({
      message: 'Memproses...',
      spinner: 'circles'
    });
    await loading.present();

    this.authService.forgotPassword(this.email).subscribe({
      next: (res) => {
        loading.dismiss();
        this.showToast(res.message || 'Instruksi dikirim ke email Anda', 'success');
        this.goBack();
      },
      error: (err) => {
        loading.dismiss();
        this.showToast('Gagal memproses. Pastikan email terdaftar.', 'danger');
      }
    });
  }

  goBack() {
    this.navCtrl.navigateBack('/login');
  }

  async showToast(msg: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 3000,
      color,
      position: 'top'
    });
    toast.present();
  }
}
