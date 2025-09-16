import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <header><h1>Angular Deployment Assignment</h1></header>
    <nav style="padding:10px;"><a routerLink="/">Home</a> | <a routerLink="/users">Users</a></nav>
    <div class="container"><router-outlet></router-outlet></div>
  `
})
export class AppComponent { }
