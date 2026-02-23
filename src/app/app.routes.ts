import { Routes } from '@angular/router';
import { LibroFormComponent } from './pages/libro-form/libro-form';
import { LibroListComponent } from './pages/libro-list/libro-list';

export const routes: Routes = [
  { path: '', component: LibroFormComponent },
  { path: 'listado', component: LibroListComponent }
];