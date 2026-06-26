import { Component, input } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-small-card',
  imports: [RouterLink],
  templateUrl: './small-card.html',
  styleUrl: './small-card.css',
})
export class SmallCard {
  photoCover = input<string>('');
  cardTitle = input<string>('');
  id = input<string>('');
}