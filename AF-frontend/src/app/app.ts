import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router'; // 1. Importa aqui

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive], // 2. Adiciona aqui
  templateUrl: './app.html',
  styleUrl: './app.css' // (Nota: no teu ficheiro pode estar 'styles.css' se não tiveres o app.css, confirma o nome)
})
export class App {}