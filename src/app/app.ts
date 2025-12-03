import { Component } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ThemeToggleComponent } from './components/toggle-theme/toggle-theme';
import { ButtonComponent, FormFieldComponent } from '@ada-lib/ui-kit';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ThemeToggleComponent,
    ButtonComponent,
    FormFieldComponent
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {

  nameValue = 'John Doe';

  handleAction(event: MouseEvent) {
    console.log('Button clicked', event);
  }
}

