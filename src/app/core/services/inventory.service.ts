import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/inventory`;

  getProducts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products`);
  }

  adjustStock(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/adjust`, data);
  }
}
