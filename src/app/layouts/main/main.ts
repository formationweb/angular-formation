import { Component } from '@angular/core';
import { Navbar } from '../../navbar/navbar';
import { Users } from '../../users/users';

@Component({
  imports: [Navbar, Users],
  selector: 'app-main',
  template: `
    <app-navbar />
    <app-users />
  `
})
export class Main {}
