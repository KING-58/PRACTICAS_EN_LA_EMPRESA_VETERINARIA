import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reservas.html',
  styleUrls: ['./reservas.css']
})
export class ReservasComponent {

  nombrePropietario = '';
  nombreMascota = '';
  motivo = '';
  especie = '';
  sexo = '';
  edad: number | null = null;
  raza = '';
  fecha = '';
  hora = '';
  firma = '';
  monto: number | null = null;

  mensaje: string | null = null;

  reservar() {

    const numero = '51957682140';

    let mensajeWhats = `
RESERVA DE CITA - VETERINARIA CURIOSIDADES

PROPIETARIO: ${this.nombrePropietario || 'NO INDICADO'}
MASCOTA: ${this.nombreMascota || 'NO INDICADO'}

MOTIVO DE LA VISITA: ${this.motivo || 'NO INDICADO'}
ESPECIE: ${this.especie || 'NO INDICADA'}
SEXO: ${this.sexo || 'NO INDICADO'}
EDAD: ${this.edad ?? 'NO INDICADA'}
RAZA: ${this.raza || 'NO INDICADA'}

FECHA: ${this.fecha || 'NO INDICADA'}
HORA: ${this.hora || 'NO INDICADA'}

FIRMA DEL INTERESADO: ${this.firma || 'NO INDICADA'}
MONTO DE ADELANTO: S/ ${this.monto ?? 0}

POR FAVOR CONFIRMAR LA CITA.
`;

    // Convertimos TODO a mayúsculas
    mensajeWhats = mensajeWhats.toUpperCase();

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensajeWhats.trim())}`;
    window.open(url, '_blank');

    this.mensaje = 'LA RESERVA HA SIDO ENVIADA POR WHATSAPP. ESPERA LA CONFIRMACIÓN.';
  }
}
