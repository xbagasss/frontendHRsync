import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LeaveService {
  private http = inject(HttpClient);
  getHistory(): Observable<any> { return this.http.get(`${environment.apiUrl}/leaves/history`); }
  requestLeave(data: any): Observable<any> { return this.http.post(`${environment.apiUrl}/leaves/request`, data); }
}

@Injectable({ providedIn: 'root' })
export class OvertimeService {
  private http = inject(HttpClient);
  getHistory(): Observable<any> { return this.http.get(`${environment.apiUrl}/overtimes/history`); }
  requestOvertime(data: any): Observable<any> { return this.http.post(`${environment.apiUrl}/overtimes/request`, data); }
}

@Injectable({ providedIn: 'root' })
export class SalaryService {
  private http = inject(HttpClient);
  getHistory(): Observable<any> { return this.http.get(`${environment.apiUrl}/payrolls/history`); }
  getDetail(id: number): Observable<any> { return this.http.get(`${environment.apiUrl}/payrolls/detail/${id}`); }
}
