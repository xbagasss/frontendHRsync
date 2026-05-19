import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProcurementService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/procurement`;

  getOrders(): Observable<any> {
    return this.http.get(`${this.apiUrl}/orders`);
  }

  receiveOrder(id: number, warehouseId: number = 1): Observable<any> {
    return this.http.post(`${this.apiUrl}/receive/${id}`, { warehouse_id: warehouseId });
  }
}
