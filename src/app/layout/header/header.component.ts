import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AuthService } from 'src/app/auth/auth.service';
import { selectStatus } from 'src/app/shopping-list/store/shopping-list.selectors';

@Component({
  standalone: false,
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.less'],
})
export class HeaderComponent {
  showMenu = false;
  private store = inject(Store);
  status$ = this.store.select(selectStatus);

  constructor(public authService: AuthService) {}
}
