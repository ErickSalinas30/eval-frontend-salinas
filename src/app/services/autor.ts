import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Autor } from '../models/autor';

@Injectable({ providedIn: 'root' })
export class AutorService {

  private api = 'http://127.0.0.1:8080/evalbackend/api/autores';

  constructor(private http: HttpClient) {}

  listar(): Observable<Autor[]> {
    return this.http.get<Autor[]>(this.api);
  }

  guardar(autor: Autor): Observable<Autor> {
    return this.http.post<Autor>(this.api, autor);
  }
}