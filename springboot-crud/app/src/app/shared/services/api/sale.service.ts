import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sale, SaleCreatePayload } from '../../models/sale.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SaleService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/sales`;

  getAll(): Observable<Sale[]> {
    return this.http.get<Sale[]>(this.baseUrl);
  }

  getById(id: number): Observable<Sale> {
    return this.http.get<Sale>(`${this.baseUrl}/${id}`);
  }

  create(payload: SaleCreatePayload): Observable<Sale> {
    return this.http.post<Sale>(this.baseUrl, payload);
  }

  pay(id: number): Observable<Sale> {
    return this.http.patch<Sale>(`${this.baseUrl}/${id}/pagar`, {});
  }

  cancel(id: number): Observable<Sale> {
    return this.http.patch<Sale>(`${this.baseUrl}/${id}/cancelar`, {});
  }

  finalize(id: number): Observable<Sale> {
    return this.http.patch<Sale>(`${this.baseUrl}/${id}/finalizar`, {});
  }
}
