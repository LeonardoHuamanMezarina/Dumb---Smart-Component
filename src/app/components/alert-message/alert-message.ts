import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alert-message',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert-message.html',
  styleUrl: './alert-message.scss'
})
export class AlertMessage {
  @Input() message: string = '';
  @Input() type: 'success' | 'error' | 'info' = 'info';
}