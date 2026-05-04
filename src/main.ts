import { bootstrapApplication } from '@angular/platform-browser';
import { LoginComponent } from './app/pages/login/login.component';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app/app.component';


bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));