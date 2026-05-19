import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SalesService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/sales`;

  getOrders(): Observable<any> {
    return this.http.get(`${this.apiUrl}/orders`);
  }

  confirmOrder(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/confirm/${id}`, {});
  }
}
