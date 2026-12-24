import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Footer } from './shared/footer/footer';
import { Header } from './shared/header/header';
import { QuoteDialog } from './shared/quote-dialog/quote-dialog';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, QuoteDialog],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
