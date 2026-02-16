import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  private apiUrl = 'https://peticiones.online/api/series';

  constructor(private http: HttpClient) { }

  getSeries(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  createSeries(payload: { title: string, channel: string, rating: number }): Observable<any> {
    return this.http.post(this.apiUrl, payload);
  }
}
