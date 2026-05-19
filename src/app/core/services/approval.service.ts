import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApprovalService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/approvals`;

  getPending(): Observable<any> {
    return this.http.get(`${this.apiUrl}/pending`);
  }

  process(data: { type: string, id: number, status: string, comment?: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/process`, data);
  }
}
