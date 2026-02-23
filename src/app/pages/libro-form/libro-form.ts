import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AutorService } from '../../services/autor';
import { LibroService } from '../../services/libro';
import { Autor } from '../../models/autor';

@Component({
  selector: 'app-libro-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './libro-form.html'
})
export class LibroFormComponent implements OnInit {

  titulo = '';
  isbn = '';
  precio = 0;
  autorId!: number;
  autores: Autor[] = [];

  constructor(
    private autorService: AutorService,
    private libroService: LibroService
  ) {}

  ngOnInit() {
    this.autorService.listar().subscribe(data => {
      this.autores = data;
    });
  }

  guardar() {
    const libro = {
      titulo: this.titulo,
      isbn: this.isbn,
      precio: this.precio,
      autor: {} as any
    };

    this.libroService.guardar(libro, this.autorId)
      .subscribe(() => {
        alert('Libro guardado');
      });
  }
}