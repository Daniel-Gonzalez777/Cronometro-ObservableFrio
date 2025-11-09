import { Injectable } from '@angular/core';
import { interval, Observable, Subject } from 'rxjs';
import { map, takeUntil, filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class Cronometro {
  private corriendo = false;
  private inicio = 0;
  private acumulado = 0;
  private detener$ = new Subject<void>();

  obtenerTiempo(): Observable<number> {
    return interval(100).pipe(
      filter(() => this.corriendo),
      map(() => {
        const ahora = Date.now();
        this.acumulado = ahora - this.inicio;
        return this.acumulado;
      }),
      takeUntil(this.detener$)
    );
  }

  iniciar() {
    if (!this.corriendo) {
      this.corriendo = true;
      this.inicio = Date.now() - (this.acumulado || 0);
      this.detener$ = new Subject<void>();
    }
  }

  pausar() {
    this.corriendo = false;
    this.detener$.next();
    this.detener$.complete();
  }

  reiniciar() {
    this.corriendo = false;
    this.detener$.next();
    this.detener$.complete();
    this.inicio = 0;
    this.acumulado = 0;
  }

  estaCorriendo(): boolean {
    return this.corriendo;
  }
}