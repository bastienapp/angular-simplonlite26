import { Component, input } from '@angular/core';

@Component({
  selector: 'app-briefs-card',
  imports: [],
  templateUrl: './briefs-card.html',
  styleUrl: './briefs-card.css',
})
export class BriefsCard {

  title = input('titre par défaut');
}
