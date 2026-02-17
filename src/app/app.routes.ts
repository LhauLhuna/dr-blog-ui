import { Routes } from '@angular/router';

// Components
import { PrivateComponent } from './components/modules/private/private.component';
import { DashboardComponent } from './components/pages/dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: "",
    component: PrivateComponent,
    children: [
      { path: "", component: DashboardComponent }
    ]
  },
];
