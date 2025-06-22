// src/app/components/products/products.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-md-12">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h2><i class="fas fa-box"></i> Product Management</h2>
          </div>
        </div>
      </div>

      <div class="row" *ngIf="loading">
        <div class="col-12 text-center">
          <div class="spinner-border" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>

      <div class="row" *ngIf="!loading">
        <div class="col-md-12">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">Products List ({{ products.length }} items)</h5>
            </div>
            <div class="card-body p-0">
              <div class="table-responsive">
                <table class="table table-hover mb-0">
                  <thead class="table-light">
                    <tr>
                      <th>
                        <input type="checkbox" class="form-check-input" 
                               (change)="toggleAllProducts($event)"
                               [checked]="areAllProductsSelected()"
                               title="Select All">
                      </th>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let product of products; let i = index" 
                        [class.table-warning]="product.selected">
                      <td>
                        <input type="checkbox" class="form-check-input" 
                               [(ngModel)]="product.selected"
                               title="Select Product">
                      </td>
                      <td>{{ product.id }}</td>
                      <td>
                        <strong>{{ product.name }}</strong>
                      </td>
                      <td>
                        <span class="badge bg-success">\${{ product.price | number:'1.2-2' }}</span>
                      </td>
                      <td>
                        <span class="badge" [class]="getQuantityBadgeClass(product.quantity)">
                          {{ product.quantity }}
                        </span>
                      </td>
                      <td>
                        <span class="badge" [class]="product.selected ? 'bg-info' : 'bg-secondary'">
                          {{ product.selected ? 'Selected' : 'Not Selected' }}
                        </span>
                      </td>
                      <td>
                        <div class="btn-group" role="group">
                          <button class="btn btn-sm btn-outline-primary" 
                                  title="View Details">
                            <i class="fas fa-eye"></i>
                          </button>
                          <button class="btn btn-sm btn-outline-warning" 
                                  title="Edit Product">
                            <i class="fas fa-edit"></i>
                          </button>
                          <button class="btn btn-sm btn-outline-danger" 
                                  (click)="deleteProduct(product.id!, i)"
                                  title="Delete Product">
                            <i class="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-3" *ngIf="!loading && products.length === 0">
        <div class="col-12">
          <div class="alert alert-info text-center">
            <i class="fas fa-info-circle"></i>
            No products found. <a href="#" class="alert-link">Add your first product</a> to get started.
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .table th {
      border-top: none;
      font-weight: 600;
    }
    
    .btn-group .btn {
      margin-right: 2px;
    }
    
    .card {
      border: none;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    
    .badge {
      font-size: 0.85em;
    }
    
    .table-hover tbody tr:hover {
      background-color: rgba(0, 123, 255, 0.05);
    }
  `]
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading: boolean = true;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }

  deleteProduct(id: number, index: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.products.splice(index, 1);
          console.log('Product deleted successfully');
        },
        error: (error) => {
          console.error('Error deleting product:', error);
          alert('Error deleting product. Please try again.');
        }
      });
    }
  }

  getQuantityBadgeClass(quantity: number): string {
    if (quantity === 0) return 'bg-danger';
    if (quantity < 10) return 'bg-warning';
    return 'bg-success';
  }

  toggleAllProducts(event: any): void {
    const isChecked = event.target.checked;
    this.products.forEach(product => product.selected = isChecked);
  }

  areAllProductsSelected(): boolean {
    return this.products.length > 0 && this.products.every(product => product.selected);
  }

  getSelectedProducts(): Product[] {
    return this.products.filter(product => product.selected);
  }

  deleteSelectedProducts(): void {
    const selectedProducts = this.getSelectedProducts();
    if (selectedProducts.length === 0) return;

    const confirmMessage = `Are you sure you want to delete ${selectedProducts.length} selected product(s)?`;
    if (confirm(confirmMessage)) {
      let deletedCount = 0;
      selectedProducts.forEach(product => {
        this.productService.deleteProduct(product.id!).subscribe({
          next: () => {
            deletedCount++;
            if (deletedCount === selectedProducts.length) {
              this.loadProducts();
              console.log(`${selectedProducts.length} products deleted successfully`);
            }
          },
          error: (error) => {
            console.error('Error deleting product:', error);
            alert('Error deleting some products. Please try again.');
          }
        });
      });
    }
  }
}