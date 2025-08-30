import { Component } from '@angular/core';
import { Header } from './header/header';
import { Hero } from './hero/hero';
import { Portfolio } from './portfolio/portfolio';
import { AboutComponent } from './About/about.component';
import { Services } from './services/services';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-portfolio-layout',
  imports: [
      Header,
        Hero,
        Portfolio,
        AboutComponent,
        Services,
        Contact,
        Footer,
  ],
  templateUrl: './portfolio-layout.html',
  styleUrl: './portfolio-layout.css'
})
export class PortfolioLayout {

}
