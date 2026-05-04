import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('..');
  const token = localStorage.getItem('token');

  let headers: any = {
    'x-api-key': 'reqres_e66a5159dd384534bafd71db653b592c'
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const cloned = req.clone({
    setHeaders: headers
  });

  return next(cloned);
};