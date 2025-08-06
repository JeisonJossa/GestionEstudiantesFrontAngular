import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Estudiante } from '../models/estudiante.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {
  private baseUrl = 'http://localhost:8081/api/estudiantes';

  constructor(private http: HttpClient) {}

  listar(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  agregar(estudiante: Estudiante): Observable<any> {
    return this.http.post(this.baseUrl, estudiante);
  }

  eliminar(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  editar(id: number, estudiante: Estudiante): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, estudiante);
  }
}
