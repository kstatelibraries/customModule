import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface IlliadData {
  Articles: any[];
  Requests: any[];
  data: any[];

}

export interface userData {
  userId: string;
}

@Injectable({
  providedIn: 'root',
})

export class IllService {
  constructor(private http: HttpClient) {}

  getILLiadData(urlTemplate: string, user: string): Observable<IlliadData> {
    // urlTemplate may contain a {user} placeholder (see illiad-options.constant.ts);
    // the dev-server proxy (or the production server-side proxy) handles the rest.
    const url = urlTemplate.replace('{user}', encodeURIComponent(user));
    return this.http.get<IlliadData>(url);
  }
}