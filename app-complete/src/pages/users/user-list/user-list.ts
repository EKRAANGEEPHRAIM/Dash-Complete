import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { UserService } from '../../../core/services/user-service';
import { User } from '../../../core/services/user-service';
import { AsyncPipe, CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-user-list',
  imports: [CommonModule, AsyncPipe, RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
users$ : Observable<User[]>;


constructor(private uService : UserService){
  this.users$ = this.uService.getUsers();
}



}
