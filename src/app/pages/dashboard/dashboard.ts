import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertMessage } from '../../components/alert-message/alert-message';
import { ProductCard } from '../../components/product-card/product-card';
import { UserCard } from '../../components/user-card/user-card';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ AlertMessage, ProductCard, UserCard, CommonModule ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  alertMsg = 'Bienvenido al dashboard';
  alertType: 'success' | 'error' | 'info' = 'success';

  user = { name: 'Juan Pérez', email: 'juan@example.com' };
  product = { title: 'Laptop', price: 1200 };

  onUserSelected() {
    this.alertMsg = 'Usuario seleccionado';
    this.alertType = 'info';
  }

  onAddToCart() {
    this.alertMsg = 'Producto agregado al carrito';
    this.alertType = 'success';
  }
}
