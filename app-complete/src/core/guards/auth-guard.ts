import { inject } from '@angular/core';
import { AuthService } from './../services/auth';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if(authService.isAuthenticated()){
    return true;
  }

  router.navigate(['/login']); // redirect to login
  return false;// block the access to the road
};
