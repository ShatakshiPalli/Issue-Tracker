import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="container">
      <h1>Issue Tracker</h1>
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {
  title = 'Issue Tracker';
}