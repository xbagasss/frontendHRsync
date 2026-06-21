import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController, ToastController, LoadingController, AlertController } from '@ionic/angular';
import { AuthService } from 'src/app/core/services/auth.service';
import { addIcons } from 'ionicons';
import { mailOutline, lockClosedOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LoginPage {
  credentials = { email: '', password: '' };
  isLoggingIn = false;

  private authService = inject(AuthService);
  private navCtrl = inject(NavController);
  private toastCtrl = inject(ToastController);
  private loadingCtrl = inject(LoadingController);
  private alertCtrl = inject(AlertController);

  constructor() {
    addIcons({ mailOutline, lockClosedOutline });
  }

  async onLogin() {
    if (!this.credentials.email || !this.credentials.password) {
      this.showToast('Mohon isi email dan password Anda.', 'warning');
      return;
    }

    this.isLoggingIn = true;
    const loading = await this.loadingCtrl.create({
      message: 'Masuk...',
      spinner: 'circles'
    });
    await loading.present();

    this.authService.login(this.credentials).subscribe({
      next: () => {
        this.isLoggingIn = false;
        loading.dismiss();
        this.navCtrl.navigateRoot('/home');
      },
      error: (err) => {
        this.isLoggingIn = false;
        loading.dismiss();
        this.showToast('Gagal masuk. Periksa email dan password.', 'danger');
      }
    });
  }

  goToForgot() {
    this.navCtrl.navigateForward('/forgot-password');
  }

  async goToRegister() {
    const phoneNumber = '6285773301440'; // Nomor Sales B2B / Admin
    const message = encodeURIComponent('Halo tim Sales HRSync, saya tertarik untuk mendaftarkan perusahaan saya dan melihat demo aplikasi.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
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
