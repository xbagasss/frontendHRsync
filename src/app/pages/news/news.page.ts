import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { megaphoneOutline, documentTextOutline, imageOutline, chevronBack, downloadOutline, star, alertCircle } from 'ionicons/icons';

@Component({
  selector: 'app-news',
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar
        style="--background: #ffffff; padding: calc(env(safe-area-inset-top) + 14px) 20px 10px; box-shadow: none;">
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home" style="--color: #1e293b;"></ion-back-button>
        </ion-buttons>
        <ion-title style="color: #0f172a; font-size: 17px; font-weight: 800; letter-spacing: -0.03em;">
          Berita Perusahaan
        </ion-title>
      </ion-toolbar>
      <div style="background: #ffffff; padding: 0 20px 14px; box-shadow: 0 4px 10px rgba(0,0,0,0.02);">
        <ion-segment [(ngModel)]="segment" mode="ios"
          style="background: #f1f5f9; padding: 4px; border-radius: 12px; height: 40px; --background-checked: #ffffff;">
          <ion-segment-button value="announcements" style="--color-checked: #3b82f6; --color: #64748b; font-weight: 700;">
            <ion-label style="font-size: 11px; font-weight: 800; text-transform: uppercase;">Pengumuman</ion-label>
          </ion-segment-button>
          <ion-segment-button value="sop" style="--color-checked: #3b82f6; --color: #64748b; font-weight: 700;">
            <ion-label style="font-size: 11px; font-weight: 800; text-transform: uppercase;">SOP</ion-label>
          </ion-segment-button>
          <ion-segment-button value="articles" style="--color-checked: #3b82f6; --color: #64748b; font-weight: 700;">
            <ion-label style="font-size: 11px; font-weight: 800; text-transform: uppercase;">Artikel</ion-label>
          </ion-segment-button>
        </ion-segment>
      </div>
    </ion-header>

    <ion-content>
      <div style="background: #f8fafc; min-height: 100%; padding: 24px 20px 60px;">
        
        @if (segment === 'announcements') {
          <div style="display: flex; flex-direction: column; gap: 16px;">
            @for (item of announcements; track item.title) {
              <div (click)="openDetail(item)" style="background: white; border-radius: 20px; padding: 20px; border: 1.5px solid #f1f5f9; box-shadow: 0 4px 12px rgba(0,0,0,0.02); cursor: pointer; transition: transform 0.2s;">
                <div style="display: flex; flex-direction: column; gap: 12px;">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <div style="display: flex; gap: 12px;">
                      <div style="width: 44px; height: 44px; background: {{ item.isImportant ? '#fef2f2' : '#eff6ff' }}; color: {{ item.isImportant ? '#e11d48' : '#2563eb' }}; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0;">
                        <ion-icon [name]="item.isImportant ? 'alert-circle' : 'megaphone-outline'"></ion-icon>
                      </div>
                      <div>
                        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                           <p style="margin: 0; font-size: 10px; font-weight: 800; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.05em;">{{ item.author }} • {{ item.date }}</p>
                           @if (item.isImportant) {
                             <span style="background: #e11d48; color: white; padding: 2px 6px; font-size: 9px; font-weight: 800; border-radius: 4px; text-transform: uppercase;">Penting</span>
                           }
                        </div>
                        <h3 style="margin: 0 0 6px; font-weight: 800; color: #1e293b; font-size: 15px; line-height: 1.3;">{{ item.title }}</h3>
                      </div>
                    </div>
                  </div>
                  <p style="margin: 0; font-size: 13px; color: #64748b; line-height: 1.6;">{{ item.snippet }}</p>
                  <div style="color: #3b82f6; font-size: 12px; font-weight: 800; margin-top: 4px;">Baca Selengkapnya &rarr;</div>
                </div>
              </div>
            }
          </div>
        }

        @if (segment === 'sop') {
          <div style="display: flex; flex-direction: column; gap: 16px;">
            @for (sop of sops; track sop.title) {
              <div style="background: white; border-radius: 20px; padding: 18px 20px; display: flex; align-items: center; justify-content: space-between; border: 1.5px solid #f1f5f9; box-shadow: 0 4px 12px rgba(0,0,0,0.02);">
                <div style="display: flex; align-items: center; gap: 16px;">
                  <div style="width: 44px; height: 44px; background: #f0fdf4; color: #16a34a; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 22px;">
                    <ion-icon name="document-text-outline"></ion-icon>
                  </div>
                  <div>
                    <span style="font-weight: 700; color: #1e293b; font-size: 15px; display: block; margin-bottom: 4px;">{{ sop.title }}</span>
                    <div style="display: flex; gap: 8px; align-items: center;">
                      <span style="background: #f1f5f9; color: #64748b; font-size: 9px; padding: 2px 6px; border-radius: 4px; font-weight: 800; text-transform: uppercase;">{{ sop.format }}</span>
                      <span style="color: #94a3b8; font-size: 11px; font-weight: 600;">{{ sop.size }} • Diperbarui: {{ sop.update }}</span>
                    </div>
                  </div>
                </div>
                <button (click)="downloadSop(sop)" style="background: #eff6ff; color: #3b82f6; border: none; width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; cursor: pointer;">
                  <ion-icon name="download-outline"></ion-icon>
                </button>
              </div>
            }
          </div>
        }

        @if (segment === 'articles') {
          <div style="display: grid; grid-template-columns: 1fr; gap: 20px;">
            @for (article of articles; track article.title) {
              <div (click)="openDetail(article)" style="background: white; border-radius: 24px; overflow: hidden; border: 1px solid #f1f5f9; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.03); cursor: pointer; transition: transform 0.2s;">
                <div style="height: 160px; background: #e2e8f0; position: relative;">
                  <img [src]="article.image" style="width: 100%; height: 100%; object-fit: cover;" />
                  <div style="position: absolute; top: 12px; left: 12px; background: rgba(0,0,0,0.6); color: white; padding: 4px 10px; border-radius: 20px; font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; backdrop-filter: blur(4px);">{{ article.category }}</div>
                </div>
                <div style="padding: 20px;">
                  <p style="margin: 0 0 8px; font-size: 11px; font-weight: 800; color: #94a3b8; text-transform: uppercase;">{{ article.date }}</p>
                  <h3 style="margin: 0 0 8px; font-weight: 800; color: #1e293b; font-size: 16px; line-height: 1.3;">{{ article.title }}</h3>
                  <p style="margin: 0; font-size: 13px; color: #64748b; line-height: 1.6;">{{ article.snippet }}</p>
                </div>
              </div>
            }
          </div>
        }

      </div>
    </ion-content>
  `,
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class NewsPage {
  segment = 'announcements';
  private alertCtrl = inject(AlertController);

  announcements = [
    {
      title: 'Perubahan Jam Kerja Selama Bulan Ramadan',
      date: '2 Hari Lalu',
      author: 'Manajemen HR',
      snippet: 'Selama bulan suci Ramadan, jam kerja operasional akan disesuaikan...',
      content: 'Salam sejahtera.\n\nMengingat datangnya bulan suci Ramadan tahun ini, jam kerja operasional untuk seluruh karyawan akan disesuaikan menjadi pukul 08:00 WIB hingga 15:30 WIB.\n\nKebijakan ini berlaku mulai tanggal 1 Ramadan hingga selesai. Mohon menyesuaikan jadwal absensi Anda masing-masing agar tidak terkena potongan kedisiplinan.\n\nSelamat menunaikan ibadah puasa!\n\n- Manajemen HR',
      isImportant: true
    },
    {
      title: 'Undangan Tahunan Gathering Kantor 2026',
      date: '1 Minggu Lalu',
      author: 'Panitia Acara',
      snippet: 'Jangan lewatkan acara tahunan kita yang penuh kejutan! Tahun ini...',
      content: 'Halo semuanya!\n\nJangan lewatkan acara tahunan kita yang penuh kejutan! Tahun ini kita akan mengadakan outing ke Bali selama 3 hari 2 malam.\n\nHarap mengosongkan jadwal Anda pada tanggal 15-17 Agustus 2026. Akomodasi, tiket pesawat, dan konsumsi ditanggung penuh oleh perusahaan.\n\nSilakan isi form pendaftaran yang akan dibagikan via email minggu depan. Sampai jumpa di Bali!',
      isImportant: false
    },
    {
      title: 'Pembaruan Fitur Aplikasi HRSync',
      date: '2 Minggu Lalu',
      author: 'Tim IT',
      snippet: 'Ada pembaruan besar pada aplikasi HRSync! Silakan cek info selengkapnya...',
      content: 'Versi terbaru HRSync (v5) telah dirilis!\n\nKini Anda bisa menikmati fitur Manajemen Persetujuan, Riwayat Absensi yang lebih lengkap, serta Pusat Bantuan interaktif langsung dari dalam aplikasi.\n\nJika ada kendala selama penggunaan versi terbaru, harap segera lapor melalui menu Pusat Bantuan.',
      isImportant: false
    }
  ];

  sops = [
    { title: 'Panduan Klaim Reimburse Medis', update: 'Jan 2026', format: 'PDF', size: '2.4 MB' },
    { title: 'SOP Tata Tertib & Seragam Kantor', update: 'Des 2025', format: 'PDF', size: '1.1 MB' },
    { title: 'Kebijakan Pengajuan Cuti Tahunan', update: 'Okt 2025', format: 'DOCX', size: '500 KB' },
    { title: 'Panduan Penggunaan HRSync', update: 'Jun 2026', format: 'PDF', size: '3.8 MB' }
  ];

  articles = [
    {
      title: 'Sambut 5 Kawan Baru di Tim Engineer!',
      date: 'Kemarin',
      category: 'Welcome Onboarding',
      snippet: 'Mari kita beri sambutan hangat untuk lima rekan baru yang bergabung dengan tim Engineering kita bulan ini...',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
      content: 'Tepuk tangan meriah untuk 5 teman baru kita di lini Engineering: Sarah, Budi, Anton, Jessica, dan Michael!\n\nMereka akan bergabung dalam proyek pengembangan HRSync dan Backend Sistem. Mari sapa mereka jika berpapasan di pantry atau ruang istirahat.'
    },
    {
      title: 'Selamat kepada Rina, Karyawan Teladan Bulan Ini!',
      date: '3 Hari Lalu',
      category: 'Employee of the Month',
      snippet: 'Atas dedikasi dan kinerjanya yang luar biasa di kuartal pertama 2026, Rina terpilih menjadi...',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?auto=format&fit=crop&w=800&q=80',
      content: 'Selamat kepada saudari Rina dari divisi Sales yang telah memberikan performa luar biasa selama kuartal ini!\n\nRina sukses melampaui target penjualannya sebesar 150%. Sebagai bentuk apresiasi, Rina akan mendapatkan bonus liburan dan sertifikat penghargaan eksklusif. Terus pertahankan kerjanya, Rina!'
    }
  ];

  constructor() {
    addIcons({ megaphoneOutline, documentTextOutline, imageOutline, chevronBack, downloadOutline, star, alertCircle });
  }

  async openDetail(item: any) {
    const alert = await this.alertCtrl.create({
      header: item.title,
      subHeader: item.author || item.category,
      message: item.content.replace(/\\n/g, '<br>'), // Konversi newline untuk HTML
      buttons: [{ text: 'Tutup', role: 'cancel' }],
    });
    await alert.present();
  }

  async downloadSop(sop: any) {
    const alert = await this.alertCtrl.create({
      header: 'Mengunduh Dokumen',
      message: `File <strong>${sop.title}</strong> (${sop.size}) sedang diunduh ke perangkat Anda.`,
      buttons: ['Mengerti']
    });
    await alert.present();
  }
}
