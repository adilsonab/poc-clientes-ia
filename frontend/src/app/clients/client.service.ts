import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Client, CreateClientRequest } from './client.model';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private readonly http = inject(HttpClient);
  private readonly clientsUrl = `${environment.apiUrl}`;

  createClient(request: CreateClientRequest): Observable<Client> {
    return this.http.post<Client>(`${this.clientsUrl}/createClient`, request);
  }

  listClients(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.clientsUrl}/listClients`);
  }
}
