import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-page-introuvable',
  imports: [RouterLink, ButtonModule],
  templateUrl: './page-introuvable.html',
  styleUrl: './page-introuvable.css',
})
export class PageIntrouvable {}