import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card-movies',
  imports: [],
  templateUrl: './card-movies.html',
  styleUrl: './card-movies.css',
})
export class CardMovies {
  postUrl = input<string>()
  title = input<string>()
  rating = input<string>()
}
