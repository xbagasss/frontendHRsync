import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FinancialService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/finances`;

  getSummary(): Observable<any> {
    return this.http.get(`${this.apiUrl}/summary`);
  }

  getTopProducts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/top-products`);
  }

  getCashFlow(): Observable<any> {
    return this.http.get(`${this.apiUrl}/cash-flow`);
  }

  paySalary(payrollId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/pay-salary`, { payroll_id: payrollId });
  }
}
