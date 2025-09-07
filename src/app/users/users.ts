import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {
  searchText: string = '';
 users = [
  {
    name: 'Maya',
    email: 'maya@gmail.com',
    phone: '01277766655',
    birthdate: '2003-11-11',
    role: 'user',
    image: 'https://i.pravatar.cc/150?img=10'
  },
  {
    name: 'Nour',
    email: 'nour@gmail.com',
    phone: '01111122233',
    birthdate: '1997-07-15',
    role: 'admin',
    image: 'https://i.pravatar.cc/150?img=5'
  },
  {
    name: 'Omar',
    email: 'omar@gmail.com',
    phone: '01522233344',
    birthdate: '2004-03-03',
    role: 'user',
    image: 'https://i.pravatar.cc/150?img=4'
  },
  {
    name: '3tris',
    email: '3tris@gmail.com',
    phone: '01234567890',
    birthdate: '1950-01-22',
    role: 'moderator',
    image: 'https://i.pravatar.cc/150?img=6'
  },
  {
    name: 'Ali',
    email: 'ali@gmail.com',
    phone: '01057681234',
    birthdate: '2005-05-10',
    role: 'user',
    image: 'https://i.pravatar.cc/150?img=7'
  },
  {
    name: 'Gom3a',
    email: 'gom3a@gmail.com',
    phone: '01056781234',
    birthdate: '2000-09-22',
    role: 'moderator',
    image: 'https://i.pravatar.cc/150?img=8'
  },
  {
    name: 'Hana',
    email: 'hana@gmail.com',
    phone: '01099988877',
    birthdate: '1998-04-15',
    role: 'admin',
    image: 'https://i.pravatar.cc/150?img=9'
  },
  {
    name: 'Loly',
    email: 'loly@gmail.com',
    phone: '01012345678',
    birthdate: '2002-01-01',
    role: 'moderator',
    image: 'https://i.pravatar.cc/150?img=47'
  }

];

  get filteredUsers() {
  return this.users.filter(u =>
    u.name?.toLowerCase().includes(this.searchText.toLowerCase()) ||
    u.email.toLowerCase().includes(this.searchText.toLowerCase())
  );
}


}
