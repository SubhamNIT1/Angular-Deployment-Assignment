import { Component } from '@angular/core';

interface User { id:number; name:string; email:string; }

@Component({
  selector: 'app-users',
  template: `
    <h2>Users</h2>
    <form (ngSubmit)="addUser()" #f="ngForm">
      <input name="name" [(ngModel)]="newName" placeholder="Name" required>
      <input name="email" [(ngModel)]="newEmail" placeholder="Email" required>
      <button type="submit">Add</button>
    </form>
    <table *ngIf="users.length">
      <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Actions</th></tr></thead>
      <tbody>
        <tr *ngFor="let u of users">
          <td>{{u.id}}</td><td>{{u.name}}</td><td>{{u.email}}</td>
          <td><button (click)="remove(u.id)">Delete</button></td>
        </tr>
      </tbody>
    </table>
    <p *ngIf="!users.length">No users yet.</p>
  `
})
export class UsersComponent {
  users: User[] = [
    {id:1, name:'Alice', email:'alice@example.com'},
    {id:2, name:'Bob', email:'bob@example.com'}
  ];
  newName=''; newEmail='';
  addUser() {
    if(!this.newName || !this.newEmail) return;
    const id = this.users.length ? Math.max(...this.users.map(u=>u.id))+1 : 1;
    this.users.push({id, name:this.newName, email:this.newEmail});
    this.newName=''; this.newEmail='';
  }
  remove(id:number) { this.users = this.users.filter(u=>u.id!==id); }
}
