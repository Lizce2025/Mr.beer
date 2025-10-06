import { Routes } from '@angular/router';

// 1. INICIO: La ruta es './inicio.component' porque el archivo está en la raíz de /app.
import { InicioComponent } from './inicio.component'; 

// 2. MENÚ, PRODUCTOS, CONTACTO: Estos componentes están en sus subcarpetas.
import { MenuComponent } from './menu/menu.component';
import { ProductosComponent } from './productos/productos.component';
import { ContactoComponent } from './contacto/contacto.component';

// Eliminamos la referencia a Reservas.

export const routes: Routes = [
  // Ruta por defecto que carga el Inicio
  { path: '', component: InicioComponent },
  { path: 'menu', component: MenuComponent },
  { path: 'productos', component: ProductosComponent },
  { path: 'contacto', component: ContactoComponent },
  // Ruta comodín que redirige al inicio
  { path: '**', redirectTo: '' }
];
