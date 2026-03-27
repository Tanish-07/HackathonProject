import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-user',
  imports: [RouterLink,FormsModule],
  templateUrl: './login-user.html',
  styleUrl: './login-user.css',
})
export class LoginUser {
  http = inject(HttpClient);
  router = inject(Router);

  loginObj:any = {
    emailId: "",
    password: ""
  };

  onLogin() {
    this.http.post("https://localhost:7006/api/Auth/login", this.loginObj).subscribe((result: any) => {
      alert("Login Successful");
      localStorage.setItem("token", result.token);
      this.router.navigateByUrl("/dashboard/user");
    }, error => {
      alert(error.error.message);
    });
  }
}
