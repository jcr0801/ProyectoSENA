import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para componentes standalone
import { FormsModule } from '@angular/forms'; // Añadido para futuros formularios


@Component({
  selector: 'app-recibir-automovil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recibir-automovil.html',
  styleUrl: './recibir-automovil.css',
})
export class RecibirAutomovil {
  // Propiedades iniciales para el formulario
  placa: string = '';
  marca: string = '';
  modelo: string = '';
  anio: number | null = null;
  observaciones: string = '';

  // Función de ejemplo para el botón Registrar
  registrar() {
    console.log('Datos a registrar:', {
      placa: this.placa,
      marca: this.marca,
      modelo: this.modelo,
      anio: this.anio,
      observaciones: this.observaciones
    });
    // Aquí iría la lógica para enviar los datos a un servicio/API
    alert('Vehículo registrado. Revisa la consola para ver los datos.');
  }

  // Función de ejemplo para el botón Cancelar
  cancelar() {
    this.placa = '';
    this.marca = '';
    this.modelo = '';
    this.anio = null;
    this.observaciones = '';
    alert('Formulario cancelado y limpiado.');
  }
}
