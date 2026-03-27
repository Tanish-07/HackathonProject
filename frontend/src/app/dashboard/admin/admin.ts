import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  ngOnInit(): void {
    this.loadUsers();
  }
  http= inject(HttpClient);
  users: any[] = [];

  loadUsers() {
    this.http.get("https://localhost:7006/api/User")
      .subscribe((res: any) => {
        this.users = res;
      });
  }

}
