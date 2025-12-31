import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../core/services/user-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-add',
  imports: [ReactiveFormsModule],
  templateUrl: './user-add.html',
  styleUrl: './user-add.css',
})
export class UserAdd {
 form;

  constructor(
    private fb: FormBuilder,
    private userservice: UserService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  submit() {
    if (this.form.valid) {
      const newUser = this.form.value;
      console.log('User added:', newUser);

      alert('User added successfully!');
      this.router.navigate(['/users']);
    }
  }
}
