import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SessionTitle } from "./session-title/session-title";
import { CardMovies } from "./card-movies/card-movies";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SessionTitle, CardMovies],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('fiap-movies');
}
