import { Component } from '@angular/core';

import { ClientFormComponent } from './clients/client-form.component';
import { ClientListComponent } from './clients/client-list.component';

@Component({
  selector: 'app-root',
  imports: [ClientFormComponent, ClientListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
}
