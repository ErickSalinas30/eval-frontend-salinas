import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro } from '../models/libro';

@Injectable({ providedIn: 'root' })
export class LibroService {

  private api = 'http://127.0.0.1:8080/evalbackend/api/libros';

  constructor(private http: HttpClient) {}

  listar(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.api);
  }

  guardar(libro: Libro, autorId: number): Observable<Libro> {
    return this.http.post<Libro>(`${this.api}?autorId=${autorId}`, libro);
  }

//dasdfkdflkasjd
  //Codigo de comandos fdsffdd
  eliminar(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}