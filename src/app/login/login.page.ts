import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonInput, IonButton, IonIcon, IonText, IonSpinner, IonToast } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, lockClosedOutline, fingerPrintOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  template: `
    <ion-content [fullscreen]="true">
      <div class="login-container">
        <!-- Decoration Circles -->
        <div class="circle circle-1"></div>
        <div class="circle circle-2"></div>

        <div class="login-card">
          <div class="header">
            <div class="logo-wrap" style="width: 100px; height: 100px; padding: 0; box-shadow: 0 10px 25px rgba(0, 82, 204, 0.15);">
              <img src="assets/icon/logo.png" alt="Logo" style="width: 100%; height: 100%; border-radius: 20px; object-fit: cover;">
            </div>
            <p style="margin-top: 15px;">Sistem Informasi Sumber Daya Manusia</p>
          </div>

          <div class="form-section">
            <div class="input-item">
              <ion-icon name="mail-outline"></ion-icon>
              <ion-input type="email" placeholder="Email Karyawan" [(ngModel)]="email"></ion-input>
            </div>

            <div class="input-item">
              <ion-icon name="lock-closed-outline"></ion-icon>
              <ion-input [type]="showPassword ? 'text' : 'password'" placeholder="Kata Sandi" [(ngModel)]="password"></ion-input>
              <ion-icon [name]="showPassword ? 'eye-off-outline' : 'eye-outline'" class="eye-toggle" (click)="showPassword = !showPassword"></ion-icon>
            </div>

            <div class="forgot-pass">Lupa kata sandi?</div>

            <ion-button expand="block" (click)="doLogin()" class="login-btn" [disabled]="isLoading">
              <span *ngIf="!isLoading">Masuk Sekarang</span>
              <ion-spinner name="crescent" *ngIf="isLoading"></ion-spinner>
            </ion-button>

            <div class="biometric-wrap">
              <p>Atau masuk dengan</p>
              <div class="biometric-btn">
                <ion-icon name="finger-print-outline"></ion-icon>
              </div>
            </div>
          </div>
          
          <div class="footer">
            Belum punya akun? <span>Hubungi HRD</span>
          </div>
        </div>
      </div>

      <ion-toast [isOpen]="isToastOpen" [message]="toastMessage" [duration]="2000" (didDismiss)="isToastOpen = false" position="bottom" color="danger"></ion-toast>
    </ion-content>
  `,
  styles: [`
    ion-content { --background: #f4f7fe; }
    .login-container {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 30px;
      position: relative;
      overflow: hidden;
    }
    .circle { position: absolute; border-radius: 50%; z-index: 0; }
    .circle-1 { width: 300px; height: 300px; background: rgba(0, 82, 204, 0.05); top: -100px; right: -50px; }
    .circle-2 { width: 200px; height: 200px; background: rgba(0, 184, 217, 0.05); bottom: -50px; left: -50px; }

    .login-card {
      width: 100%;
      max-width: 400px;
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(20px);
      border-radius: 40px;
      padding: 40px 30px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.08);
      z-index: 1;
      border: 1px solid rgba(255, 255, 255, 0.5);
    }
    .header { text-align: center; margin-bottom: 35px; }
    .logo-wrap {
      width: 70px;
      height: 70px;
      margin: 0 auto 20px;
      background: white;
      padding: 12px;
      border-radius: 20px;
      box-shadow: 0 10px 20px rgba(0, 82, 204, 0.1);
    }
    .logo-wrap img { width: 100%; border-radius: 8px; }
    h1 { font-size: 24px; font-weight: 800; color: #1a1a1a; margin: 0; letter-spacing: -0.5px; }
    .header p { font-size: 13px; color: #666; margin: 8px 0 0; }

    .input-item {
      background: #f8faff;
      border: 1.5px solid transparent;
      border-radius: 18px;
      padding: 4px 16px;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      transition: all 0.3s ease;
    }
    .input-item:focus-within { border-color: var(--ion-color-primary); background: white; box-shadow: 0 4px 20px rgba(0, 82, 204, 0.05); }
    .input-item ion-icon { font-size: 20px; color: #999; margin-right: 12px; }
    .eye-toggle { margin-left: 10px; cursor: pointer; color: #999; }
    
    .forgot-pass { text-align: right; font-size: 13px; color: var(--ion-color-primary); font-weight: 600; margin-bottom: 25px; }

    .login-btn {
      --border-radius: 18px;
      --box-shadow: 0 10px 25px rgba(0, 82, 204, 0.2);
      font-weight: 700;
      height: 56px;
      margin-bottom: 30px;
    }

    .biometric-wrap { text-align: center; }
    .biometric-wrap p { font-size: 12px; color: #999; margin-bottom: 15px; }
    .biometric-btn {
      width: 50px;
      height: 50px;
      margin: 0 auto;
      border: 1.5px solid #eee;
      border-radius: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      color: var(--ion-color-primary);
      transition: all 0.3s;
    }
    .biometric-btn:active { background: #f0f4ff; }

    .footer { text-align: center; margin-top: 35px; font-size: 13px; color: #666; }
    .footer span { color: var(--ion-color-primary); font-weight: 700; }
  `],
  standalone: true,
  imports: [IonContent, IonInput, IonButton, IonIcon, IonText, IonSpinner, IonToast, CommonModule, FormsModule]
})
export class LoginPage {
  email = '';
  password = '';
  showPassword = false;
  isLoading = false;
  isToastOpen = false;
  toastMessage = '';

  constructor(private router: Router) {
    addIcons({ mailOutline, lockClosedOutline, fingerPrintOutline, eyeOutline, eyeOffOutline });
  }

  async doLogin() {
    if (!this.email || !this.password) {
      this.toastMessage = 'Email dan Password wajib diisi!';
      this.isToastOpen = true;
      return;
    }

    this.isLoading = true;

    // Simulasi Verifikasi Akun
    setTimeout(() => {
      this.isLoading = false;

      if (this.email === 'karyawan@majujaya.com' && this.password === 'maju2026') {
        this.router.navigate(['/home']);
      } else {
        this.toastMessage = 'Email atau Password Salah!';
        this.isToastOpen = true;
      }
    }, 1500);
  }
}
