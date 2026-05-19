import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, 
  IonButton, IonIcon, IonGrid, IonRow, IonCol, IonCard, 
  IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle,
  IonAvatar, IonBadge, IonList, IonItem, IonLabel, IonMenuButton,
  IonNote, AlertController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  grid, people, time, calendar, documentText, 
  cash, barChart, notifications, search, settings,
  chevronUp, chevronDown, trendingUp, trendingDown, add, wallet,
  cube, business, refresh, documentTextOutline, cart, shieldCheckmark,
  optionsOutline
} from 'ionicons/icons';
import { FinancialService } from '../core/services/financial.service';
import { ProcurementService } from '../core/services/procurement.service';
import { SalesService } from '../core/services/sales.service';
import { ApprovalService } from '../core/services/approval.service';
import { InventoryService } from '../core/services/inventory.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, 
    IonButtons, IonButton, IonIcon, IonGrid, IonRow, IonCol, 
    IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, 
    IonCardTitle, IonAvatar, IonBadge, IonList, IonItem, IonLabel,
    IonMenuButton, IonNote
  ]
})
export class AdminPage implements OnInit {
  currentView: string = 'dashboard';
  private financialService = inject(FinancialService);
  private procurementService = inject(ProcurementService);
  private salesService = inject(SalesService);
  private approvalService = inject(ApprovalService);
  private inventoryService = inject(InventoryService);
  private alertController = inject(AlertController);
  
  overview = [
    { title: 'Total Karyawan', value: '248', icon: 'people', color: 'primary', trend: '+4 bulan ini' },
    { title: 'Persetujuan Pending', value: '5', icon: 'shield-checkmark', color: 'warning', trend: 'Perlu dicek' },
    { title: 'Penjualan Hari Ini', value: 'Rp 8.5M', icon: 'cart', color: 'success', trend: '+15% dari kemarin' },
    { title: 'Stok Rendah', value: '12', icon: 'cube', color: 'danger', trend: 'Segera Reorder' }
  ];

  financialSummary = { income: '0', expense: '0', balance: '0' };
  recentTransactions: any[] = [];
  purchaseOrders: any[] = [];
  salesOrders: any[] = [];
  inventoryProducts: any[] = [];
  pendingApprovals: { leaves: any[], purchase_orders: any[] } = { leaves: [], purchase_orders: [] };
  topProducts: any[] = [];
  cashFlowEntries: any[] = [];

  recentAttendance = [
    { name: 'Budi Santoso', time: '08:30:12', status: 'On-time', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Budi' },
    { name: 'Siti Rahayu', time: '08:45:05', status: 'Late', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Siti' },
    { name: 'Andi Pratama', time: '08:25:44', status: 'On-time', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Andi' },
    { name: 'Dewi Lestari', time: '08:55:10', status: 'Late', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dewi' }
  ];

  constructor() {
    addIcons({ 
      grid, people, time, calendar, documentText, 
      cash, barChart, notifications, search, settings,
      chevronUp, chevronDown, 'trending-up': trendingUp, 
      'trending-down': trendingDown, add, wallet,
      cube, business, refresh, 'document-text-outline': documentTextOutline,
      cart, 'shield-checkmark': shieldCheckmark,
      'options-outline': optionsOutline
    });
  }

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.loadFinancials();
    this.loadProcurement();
    this.loadSales();
    this.loadApprovals();
  }

  loadFinancials() {
    this.financialService.getSummary().subscribe(res => {
      this.financialSummary = {
        income: 'Rp ' + res.total_income,
        expense: 'Rp ' + res.total_expense,
        balance: 'Rp ' + res.balance
      };
      this.recentTransactions = res.recent_transactions;
    });
  }

  loadProcurement() { this.procurementService.getOrders().subscribe(res => this.purchaseOrders = res); }
  loadSales() { this.salesService.getOrders().subscribe(res => this.salesOrders = res); }
  loadApprovals() { this.approvalService.getPending().subscribe(res => this.pendingApprovals = res); }
  loadInventory() { this.inventoryService.getProducts().subscribe(res => this.inventoryProducts = res); }
  loadAnalytics() {
    this.financialService.getTopProducts().subscribe(res => this.topProducts = res);
    this.financialService.getCashFlow().subscribe(res => this.cashFlowEntries = res);
  }

  setView(view: string) {
    this.currentView = view;
    if (view === 'finance') this.loadFinancials();
    if (view === 'inventory') { this.loadProcurement(); this.loadInventory(); }
    if (view === 'sales') this.loadSales();
    if (view === 'approval') this.loadApprovals();
    if (view === 'reports') this.loadAnalytics();
  }

  // Stock Opname Alert
  async openStockOpname(product: any) {
    const alert = await this.alertController.create({
      header: 'Stock Opname',
      subHeader: product.name,
      inputs: [
        { name: 'new_quantity', type: 'number', placeholder: 'Jumlah Stok Baru (Fisik)' },
        { name: 'reason', type: 'text', placeholder: 'Alasan Penyesuaian' }
      ],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Simpan',
          handler: (data) => {
            this.inventoryService.adjustStock({
              product_id: product.id,
              warehouse_id: 1,
              new_quantity: data.new_quantity,
              reason: data.reason
            }).subscribe(res => {
              this.loadInventory();
            });
          }
        }
      ]
    });
    await alert.present();
  }

  receiveOrder(id: number) {
    this.procurementService.receiveOrder(id).subscribe(res => {
      alert(res.message);
      this.loadProcurement();
      this.loadFinancials();
    });
  }

  confirmSalesOrder(id: number) {
    this.salesService.confirmOrder(id).subscribe(res => {
      alert(res.message);
      this.loadSales();
      this.loadFinancials();
    });
  }

  processApproval(type: string, id: number, status: string) {
    this.approvalService.process({ type, id, status }).subscribe(res => {
      alert(res.message);
      this.loadApprovals();
    });
  }
}
