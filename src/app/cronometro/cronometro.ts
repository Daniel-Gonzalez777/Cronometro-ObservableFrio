import { Component, signal, effect, OnDestroy } from '@angular/core';
import { Cronometro } from '../cronometro';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cronometro',
  templateUrl: './cronometro.html',
  styleUrl: './cronometro.css'
})
export class CronometroComponent implements OnDestroy {
  tiempo = signal(0);
  texto = signal('00:00:00');
  corriendo = signal(false);
  private suscripcion?: Subscription;

  constructor(private cronometro: Cronometro) {
    effect(() => {
      this.texto.set(this.formatear(this.tiempo()));
    });
  }

  ngOnDestroy() {
    this.suscripcion?.unsubscribe();
  }

  iniciar() {
    if (!this.corriendo()) {
      this.cronometro.iniciar();
      this.corriendo.set(true);
      this.suscripcion?.unsubscribe();
      this.suscripcion = this.cronometro.obtenerTiempo().subscribe(ms => {
        this.tiempo.set(ms);
      });
    }
  }

  reiniciar() {
    this.cronometro.pausar();
    this.corriendo.set(false);
    this.suscripcion?.unsubscribe();
    this.cronometro.reiniciar();
    this.tiempo.set(0);
  }

  private formatear(ms: number): string {
    const segundos = Math.floor(ms / 1000);
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segs = segundos % 60;
    return `${this.rellenar(horas)}:${this.rellenar(minutos)}:${this.rellenar(segs)}`;
  }

  private rellenar(n: number): string {
    return n.toString().padStart(2, '0');
  }
}
