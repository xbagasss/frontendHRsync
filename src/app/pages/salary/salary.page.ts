import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { SalaryService } from 'src/app/core/services/operational.services';
import { AuthService } from 'src/app/core/services/auth.service';
import { addIcons } from 'ionicons';
import {
  wallet, receiptOutline, downloadOutline, trendingUp, trendingDown,
  chevronForward, checkmarkCircle, chevronBack, informationCircle
} from 'ionicons/icons';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

@Component({
  selector: 'app-salary',
  templateUrl: './salary.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class SalaryPage implements OnInit {
  history: any[] = [];
  selectedSalary: any = null;
  currentDate = new Date();
  user: any = null;
  private salaryService = inject(SalaryService);
  private authService = inject(AuthService);
  private toastCtrl = inject(ToastController);

  constructor() {
    addIcons({
      'wallet': wallet,
      'receipt-outline': receiptOutline,
      'download-outline': downloadOutline,
      'trending-up': trendingUp,
      'trending-down': trendingDown,
      'chevron-forward': chevronForward,
      'checkmark-circle': checkmarkCircle,
      'chevron-back': chevronBack,
      'information-circle': informationCircle
    });
  }

  ngOnInit() {
    this.authService.getUser().subscribe(user => {
      if (user) this.user = user;
    });

    this.salaryService.getHistory().subscribe({
      next: (res) => {
        this.history = res.map((item: any) => {
          // Mendeteksi berbagai kemungkinan nama variabel (key) dari backend (Inggris/Indonesia)
          const basic = Number(item.basic_salary) || Number(item.salary) || Number(item.gaji_pokok) || 0;
          const tax = Number(item.tax) || Number(item.pajak) || Number(item.pph21) || 0;
          const bpjs = Number(item.bpjs) || Number(item.jaminan_sosial) || 0;

          // Mengabaikan total dari API agar tunjangan benar-benar hilang dari kalkulasi keseluruhan
          const gross = basic;
          const deduction = Number(item.total_deduction) || (tax + bpjs);
          const net = gross - deduction;

          return {
            ...item,
            basic_salary: basic,
            tax: tax,
            bpjs: bpjs,
            gross_salary: gross,
            total_deduction: deduction,
            net_salary: net
          };
        });
        if (this.history.length > 0) {
          this.selectedSalary = this.history[0];
        }
      },
      error: () => {
        // Gunakan data dummy jika API belum siap
        this.history = [{
          id: 1,
          period: 'Mei 2026',
          pay_date: '10 Mei 2026',
          basic_salary: 5000000,
          allowance: 240000,
          gross_salary: 5240000,
          tax: 130000,
          bpjs: 120000,
          total_deduction: 250000,
          net_salary: 4990000,
        }];
        if (this.history.length > 0) {
          this.selectedSalary = this.history[0];
        }
      }
    });
  }

  selectSalary(item: any) {
    this.selectedSalary = item;
    // Optional: scroll to top
    // document.querySelector('ion-content')?.scrollToTop(500);
  }

  async downloadPayslip() {
    if (!this.selectedSalary) {
      const toast = await this.toastCtrl.create({
        message: 'Tidak ada data slip gaji untuk diunduh.',
        duration: 2000,
        color: 'warning',
        position: 'top'
      });
      toast.present();
      return;
    }

    const toast = await this.toastCtrl.create({
      message: `✅ Menyiapkan Slip Gaji ${this.selectedSalary.period} dalam format PDF...`,
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();

    setTimeout(() => {
      const element = document.getElementById('payslip-pdf');
      if (element) {
        // Temporarily make it visible to render but offscreen via z-index
        const originalLeft = element.style.left;
        element.style.left = '0';
        element.style.zIndex = '-1000';

        html2canvas(element, { scale: 2 }).then(canvas => {
          const imgData = canvas.toDataURL('image/png');
          const pdf = new jsPDF('p', 'mm', 'a4');
          const pdfWidth = pdf.internal.pageSize.getWidth();
          const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

          pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
          const fileName = `Slip_Gaji_HRSync_${this.selectedSalary.period.replace(' ', '_')}.pdf`;

          const pdfBase64 = pdf.output('datauristring').split(',')[1];

          Filesystem.writeFile({
            path: fileName,
            data: pdfBase64,
            directory: Directory.Cache
          }).then(uriRes => {
            Share.share({
              title: fileName,
              url: uriRes.uri,
              dialogTitle: 'Simpan / Bagikan Slip Gaji'
            });
          }).catch(err => {
            console.error("Gagal simpan di perangkat mobile:", err);
            // Fallback untuk Web
            pdf.save(fileName);
          });

          element.style.left = originalLeft;
          element.style.zIndex = '';
        }).catch(err => {
          console.error("Error generating PDF:", err);
          element.style.left = originalLeft;
          element.style.zIndex = '';
        });
      }
    }, 500);
  }
}
