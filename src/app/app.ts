import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BriefsCard } from "./briefs-card/briefs-card";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BriefsCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
