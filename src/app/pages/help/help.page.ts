import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { helpCircleOutline, callOutline, logoWhatsapp, chevronBack, chatbubblesOutline } from 'ionicons/icons';

@Component({
  selector: 'app-help',
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar
        style="--background: #ffffff; padding: calc(env(safe-area-inset-top) + 14px) 20px 10px; box-shadow: 0 1px 0 #f1f5f9;">
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home" style="--color: #1e293b;"></ion-back-button>
        </ion-buttons>
        <ion-title style="color: #0f172a; font-size: 17px; font-weight: 800; letter-spacing: -0.03em;">
          Pusat Bantuan
        </ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div style="background: #f8fafc; min-height: 100%; padding: 24px 20px 60px;">

        <!-- Support Card -->
        <div style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 28px; padding: 28px 24px; margin-bottom: 32px; position: relative; overflow: hidden; color: white;">
          <div style="position: absolute; right: -30px; top: -30px; width: 120px; height: 120px; background: rgba(255,255,255,0.05); border-radius: 50%;"></div>
          <div style="position: absolute; right: 40px; bottom: -40px; width: 80px; height: 80px; background: rgba(255,255,255,0.02); border-radius: 50%;"></div>
          
          <div style="position: relative; z-index: 10;">
            <div style="display: flex; gap: 16px; align-items: flex-start;">
              <div style="width: 54px; height: 54px; background: rgba(255,255,255,0.1); border-radius: 18px; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(10px); flex-shrink: 0;">
                <ion-icon name="chatbubbles-outline" style="font-size: 28px; color: white;"></ion-icon>
              </div>
              <div>
                <h3 style="margin: 0 0 6px; font-size: 20px; font-weight: 800; letter-spacing: -0.5px;">Butuh Bantuan?</h3>
                <p style="margin: 0 0 20px; font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.7); line-height: 1.5;">Tim HR & Support siap membantu kendala aplikasi dan urusan administrasi Anda.</p>
              </div>
            </div>

            <div style="display: flex; gap: 12px;">
              <button (click)="contactHR()" style="flex: 1; background: #22c55e; color: white; border: none; padding: 14px; border-radius: 14px; font-weight: 800; font-size: 13px; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; box-shadow: 0 8px 16px rgba(34, 197, 94, 0.25);">
                <ion-icon name="logo-whatsapp" style="font-size: 18px;"></ion-icon> Chat HR
              </button>
            </div>
          </div>
        </div>

        <p style="font-size: 11px; font-weight: 800; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.18em; margin: 0 4px 16px; padding-left: 4px;">Pertanyaan Umum (FAQ)</p>

        <!-- FAQ Items -->
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <!-- FAQ 1 -->
          <div style="background: white; border-radius: 20px; border: 1.5px solid #f1f5f9; box-shadow: 0 4px 12px rgba(0,0,0,0.02); overflow: hidden;">
            <ion-accordion-group>
              <ion-accordion value="first" toggleIconSlot="end" style="background: transparent;">
                <ion-item slot="header" style="--background: transparent; --padding-start: 20px; --inner-padding-end: 20px;">
                  <ion-label style="font-size: 14px; font-weight: 700; color: #1e293b; white-space: normal;">Bagaimana cara reset kata sandi?</ion-label>
                </ion-item>
                <div slot="content" style="padding: 0 20px 20px;">
                  <p style="margin: 0; font-size: 13px; color: #64748b; line-height: 1.6;">Anda dapat mereset kata sandi dengan menekan tombol <strong>Lupa Password</strong> di halaman Login aplikasi. Tautan reset akan dikirim ke email terdaftar Anda.</p>
                </div>
              </ion-accordion>
            </ion-accordion-group>
          </div>

          <!-- FAQ 2 -->
          <div style="background: white; border-radius: 20px; border: 1.5px solid #f1f5f9; box-shadow: 0 4px 12px rgba(0,0,0,0.02); overflow: hidden;">
            <ion-accordion-group>
              <ion-accordion value="second" toggleIconSlot="end" style="background: transparent;">
                <ion-item slot="header" style="--background: transparent; --padding-start: 20px; --inner-padding-end: 20px;">
                  <ion-label style="font-size: 14px; font-weight: 700; color: #1e293b; white-space: normal;">Kenapa absen saya sering gagal?</ion-label>
                </ion-item>
                <div slot="content" style="padding: 0 20px 20px;">
                  <p style="margin: 0; font-size: 13px; color: #64748b; line-height: 1.6;">Pastikan fitur GPS / Lokasi di handphone Anda sudah diaktifkan dan aplikasi HRSync memiliki izin akses lokasi yang disetel "Izinkan Selalu" atau "Izinkan saat aplikasi digunakan".</p>
                </div>
              </ion-accordion>
            </ion-accordion-group>
          </div>

          <!-- FAQ 3 -->
          <div style="background: white; border-radius: 20px; border: 1.5px solid #f1f5f9; box-shadow: 0 4px 12px rgba(0,0,0,0.02); overflow: hidden;">
            <ion-accordion-group>
              <ion-accordion value="third" toggleIconSlot="end" style="background: transparent;">
                <ion-item slot="header" style="--background: transparent; --padding-start: 20px; --inner-padding-end: 20px;">
                  <ion-label style="font-size: 14px; font-weight: 700; color: #1e293b; white-space: normal;">Berapa lama persetujuan cuti diproses?</ion-label>
                </ion-item>
                <div slot="content" style="padding: 0 20px 20px;">
                  <p style="margin: 0; font-size: 13px; color: #64748b; line-height: 1.6;">Normalnya persetujuan cuti memakan waktu paling lama 1x24 jam hari kerja. Jika berstatus mendesak, silakan langsung menghubungi manajer tim Anda.</p>
                </div>
              </ion-accordion>
            </ion-accordion-group>
          </div>
        </div>

      </div>
    </ion-content>
  `,
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class HelpPage {
  constructor() {
    addIcons({ helpCircleOutline, callOutline, logoWhatsapp, chevronBack, chatbubblesOutline });
  }

  contactHR() {
    // Ganti nomor dengan nomor WhatsApp HR/Admin perusahaan yang valid
    const phoneNumber = '6285773301440';
    const message = encodeURIComponent('Halo Tim HR, saya butuh bantuan terkait aplikasi HRSync.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  }
}
