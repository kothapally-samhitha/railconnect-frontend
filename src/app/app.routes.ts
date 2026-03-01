import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { AddTrain } from './pages/add-train/add-train';
import { ViewTrains} from './pages/view-trains/view-trains';
import { Book } from './pages/book/book';
import { BoookingHistory} from './pages/boooking-history/boooking-history';

export const routes: Routes = [
  { path: '', component: Login },
{ path: 'book', component: Book },
  { path: 'add-train', component: AddTrain },
  { path: 'view-trains', component: ViewTrains },
 { path: 'booking-history', component: BoookingHistory },
  { path: 'home', component: Home }
];
