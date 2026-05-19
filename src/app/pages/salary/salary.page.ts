import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { SalaryService } from 'src/app/core/services/operational.services';
import { addIcons } from 'ionicons';
import { 
  wallet, receiptOutline, downloadOutline, trendingUp, trendingDown, 
  chevronForward, checkmarkCircle, chevronBack 
} from 'ionicons/icons';

@Component({
  selector: 'app-salary',
  templateUrl: './salary.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class SalaryPage implements OnInit {
  history: any[] = [];
  private salaryService = inject(SalaryService);

  constructor() {
    addIcons({ 
      'wallet': wallet, 
      'receipt-outline': receiptOutline, 
      'download-outline': downloadOutline, 
      'trending-up': trendingUp, 
      'trending-down': trendingDown, 
      'chevron-forward': chevronForward,
      'checkmark-circle': checkmarkCircle,
      'chevron-back': chevronBack
    });
  }

  ngOnInit() {
    this.salaryService.getHistory().subscribe({
      next: (res) => this.history = res,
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
      }
    });
  }
}
