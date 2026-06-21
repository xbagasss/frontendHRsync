import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);

  getProfile(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/user`);
  }

  updateProfile(data: any): Observable<any> {
    return this.http.post(`${environment.apiUrl}/user/update`, data);
  }

  updatePhoto(blob: Blob): Observable<any> {
    const formData = new FormData();
    const fileName = `profile_${new Date().getTime()}.jpg`;
    formData.append('photo', blob, fileName);
    return this.http.post(`${environment.apiUrl}/user/update-photo`, formData);
  }
}
