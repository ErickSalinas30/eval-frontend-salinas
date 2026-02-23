import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LibroService } from '../../services/libro';
import { Libro } from '../../models/libro';

@Component({
  selector: 'app-libro-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './libro-list.html'
})
export class LibroListComponent implements OnInit {

  libros: Libro[] = [];

  constructor(private libroService: LibroService) {}

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.libroService.listar().subscribe(data => {
      this.libros = data;
    });
  }

  eliminar(id: number) {
    this.libroService.eliminar(id).subscribe(() => {
      this.cargar();
    });
  }
}