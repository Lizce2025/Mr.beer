import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router'; // <-- AGREGADO

@Component({
  selector: 'app-root',
  standalone: true, // Asumo que es un componente Standalone
  imports: [
    RouterOutlet,
    RouterLink,       // Permite usar [routerLink]
    RouterLinkActive  // Permite usar routerLinkActive y [routerLinkActiveOptions]
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Restaurante MR.BEER';
}
