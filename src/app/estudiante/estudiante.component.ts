import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { EstudianteService } from '../services/estudiante.service';
import { Estudiante } from '../models/estudiante.model';

@Component({
  selector: 'app-estudiante',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './estudiante.component.html',
  styleUrls: ['./estudiante.component.css']
})
export class EstudianteComponent {
  estudiantes: Estudiante[] = [];
  nuevoEstudiante: Estudiante = {
    nombre: '',
    email: '',
    carrera: '',
    semestre: 1
  };

  editando: boolean = false;
  estudianteEditandoId: number | null = null;

  constructor(private estudianteService: EstudianteService) {
    this.listar();
  }

  listar(): void {
    this.estudianteService.listar().subscribe(resp => {
      this.estudiantes = resp.data;
    });
  }

  agregar(): void {
    this.estudianteService.agregar(this.nuevoEstudiante).subscribe(() => {
      this.nuevoEstudiante = { nombre: '', email: '', carrera: '', semestre: 1 };
      this.listar();
    });
  }

  eliminar(id: number): void {
    this.estudianteService.eliminar(id).subscribe(() => {
      this.listar();
    });
  }

  editar(estudiante: Estudiante): void {
    this.nuevoEstudiante = { ...estudiante }; // Copia los datos del estudiante
    this.editando = true;
    this.estudianteEditandoId = estudiante.id!;
  }

  actualizar(): void {
    if (this.estudianteEditandoId !== null) {
      this.estudianteService.editar(this.estudianteEditandoId, this.nuevoEstudiante)
        .subscribe(() => {
          this.listar();
          this.cancelarEdicion();
        });
    }
  }

  cancelarEdicion(): void {
    this.nuevoEstudiante = { nombre: '', email: '', carrera: '', semestre: 1 };
    this.editando = false;
    this.estudianteEditandoId = null;
  }
}
