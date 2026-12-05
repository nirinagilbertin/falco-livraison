import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-acces-refuse',
  imports: [RouterLink, ButtonModule],
  templateUrl: './acces-refuse.html',
  styleUrl: './acces-refuse.css',
})
export class AccesRefuse {}