import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { personCircle, mailOutline, lockClosedOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LoginPage {
  credentials = { email: '', password: '' };
  
  private authService = inject(AuthService);
  private router = inject(Router);
  private loadingCtrl = inject(LoadingController);
  private toastCtrl = inject(ToastController);

  constructor() {
    // Daftarkan Icon yang pasti ada
    addIcons({ personCircle, mailOutline, lockClosedOutline });
  }

  async onLogin() {
    if (!this.credentials.email || !this.credentials.password) {
      this.showToast('Lengkapi data login Anda', 'warning');
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Mengecek Data...',
      spinner: 'crescent'
    });
    await loading.present();

    this.authService.login(this.credentials).subscribe({
      next: (res) => {
        loading.dismiss();
        this.router.navigateByUrl('/home', { replaceUrl: true });
      },
      error: (err) => {
        loading.dismiss();
        this.showToast('Email/Password salah. Pastikan server web aktif.', 'danger');
      }
    });
  }

  async showToast(msg: string, color: string) {
    const toast = await this.toastCtrl.create({ message: msg, duration: 2000, color });
    toast.present();
  }
}
