import { Autor } from "./autor";

export interface Libro {
  id?: number;
  titulo: string;
  isbn: string;
  precio: number;
  impuesto?: number;
  autor: Autor;
}