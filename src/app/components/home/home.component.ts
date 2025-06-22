// src/app/components/home/home.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-md-12">
          <div class="jumbotron bg-primary text-white p-5 rounded">
            <h1 class="display-4">Welcome to Product Management System</h1>
            <p class="lead">Manage your products efficiently with our comprehensive system.</p>
            <hr class="my-4 bg-light">
            <p>Currently managing <strong>{{ totalProducts }}</strong> products in the system.</p>
            <a class="btn btn-light btn-lg" routerLink="/products" role="button">
              <i class="fas fa-box"></i> View All Products
            </a>
          </div>
        </div>
      </div>
      
      <div class="row mt-4 justify-content-center">
        <div class="col-md-4">
          <div class="card">
            <div class="card-body text-center">
              <i class="fas fa-box-open fa-3x text-primary mb-3"></i>
              <h5 class="card-title">Total Products</h5>
              <h2 class="text-primary">{{ totalProducts }}</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .jumbotron {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
    }
    
    .card {
      border: none;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s;
    }
    
    .card:hover {
      transform: translateY(-5px);
    }
    
    .fa-3x {
      font-size: 3rem;
    }
  `]
})
export class HomeComponent implements OnInit {
  totalProducts: number = 0;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProductCount();
  }

  loadProductCount(): void {
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.totalProducts = products.length;
      },
      error: (error) => {
        console.error('Error loading product count:', error);
      }
    });
  }
}