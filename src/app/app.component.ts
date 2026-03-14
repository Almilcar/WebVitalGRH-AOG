import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header.component';
import { HeroComponent } from './features/home/components/hero/hero.component';
import { AboutSolutionComponent } from './features/home/components/about-solution/about-solution.component';
import { ModulesGridComponent } from './features/home/components/modules-grid/modules-grid.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet,HeaderComponent, HeroComponent, AboutSolutionComponent, ModulesGridComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'optirh-landing';
}
