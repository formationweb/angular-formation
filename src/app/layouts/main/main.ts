import { Component } from '@angular/core';
import { Navbar } from '../../navbar/navbar';
import { Users } from '../../users/users';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Navbar, Users, RouterOutlet],
  selector: 'app-main',
  template: `
    <app-navbar />
    <router-outlet />
  `
})
export class Main {}
