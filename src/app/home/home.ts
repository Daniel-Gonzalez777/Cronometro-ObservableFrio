import { Component } from '@angular/core';
import { CronometroComponent } from '../cronometro/cronometro';

@Component({
  selector: 'app-home',
  imports: [CronometroComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
