import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getSummary(): Observable<any> {
    return this.http.get(`${this.apiUrl}/dashboard-summary`);
  }

  // Penting: Pastikan menerima 2 argumen (lat dan long)
  checkIn(lat: number, long: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/attendance/check-in`, { 
      latitude: lat, 
      longitude: long,
      lat: lat,
      long: long
    });
  }

  checkOut(lat: number, long: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/attendance/check-out`, { 
      latitude: lat, 
      longitude: long,
      lat: lat,
      long: long
    });
  }
}
