import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RecibirAutomovil } from './recibir-automovil/recibir-automovil';
import {Login} from './login/login';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RecibirAutomovil,Login],
  template: `
    <!-- Aquí usamos el selector del nuevo componente -->
    <app-recibir-automovil></app-recibir-automovil>
  `,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('wagen-frontend');
}
