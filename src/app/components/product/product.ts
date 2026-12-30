import { Component, OnInit, inject } from '@angular/core';
import { SupabaseService } from '../../services/supabase';
import { ImportsModule } from '../imports';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [ImportsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  private supabaseService = inject(SupabaseService);

  products: any[] = [];

  ngOnInit(): void {
    this.loadProducts();
  }

  async loadProducts() {
    try {
      const data = await this.supabaseService.getProduct();
      this.products = data ?? [];
    } catch (error) {
      console.error('Lỗi lấy danh sách Product:', error);
    }
  }

  getEnvironmentName(type: number): string {
    switch (type) {
      case 0:
        return 'Test';
      case 1:
        return 'Test UAT';
      case 2:
        return 'Product';
      default:
        return 'Unknown';
    }
  }

  getStatus(isLive: boolean): string {
    return isLive ? 'Active' : 'Inactive';
  }

  getTeamClass(team: any) {
    switch (team) {
      case 'team1':
        return 'product-team-1';
      case 'team2':
        return 'product-team-2';
      case 'team3':
        return 'product-team-3';
      case 'team6':
        return 'product-team-6';
      case 'mscscrum':
        return 'product-team-mscscrum';
      default:
        return 'Unknown';
    }
  }
}
