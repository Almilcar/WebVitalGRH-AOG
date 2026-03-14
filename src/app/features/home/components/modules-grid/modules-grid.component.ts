import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modules-grid',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modules-grid.component.html',
  styleUrls: ['./modules-grid.component.scss']
})
export class ModulesGridComponent {

}
