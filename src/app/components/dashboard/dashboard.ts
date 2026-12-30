import { Component, OnInit, inject } from '@angular/core';
import { ImportsModule } from '../imports';
import { SupabaseService } from '../../services/supabase';
import { Customer, Representative } from '../../domain/customer';
import { CustomerService } from '../../service/customerservice';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ImportsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  providers: [CustomerService],
})
export class Dashboard implements OnInit {
  private supabaseService = inject(SupabaseService);

  products: any[] = [];

  customers!: Customer[];

  representatives!: Representative[];

  statuses!: any[];

  loading: boolean = true;

  activityValues: number[] = [0, 100];

  constructor(private customerService: CustomerService) {}

  ngOnInit() {
    this.loadProducts();
    this.customerService.getCustomersLarge().then((customers) => {
      this.customers = customers;
      this.loading = false;

      this.customers.forEach((customer) => (customer.date = new Date(<Date>customer.date)));
    });

    this.representatives = [
      { name: 'Amy Elsner', image: 'amyelsner.png' },
      { name: 'Anna Fali', image: 'annafali.png' },
      { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
      { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
      { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
      { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
      { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
      { name: 'Onyama Limba', image: 'onyamalimba.png' },
      { name: 'Stephen Shaw', image: 'stephenshaw.png' },
      { name: 'Xuxue Feng', image: 'xuxuefeng.png' },
    ];

    this.statuses = [
      { label: 'Unqualified', value: 'unqualified' },
      { label: 'Qualified', value: 'qualified' },
      { label: 'New', value: 'new' },
      { label: 'Negotiation', value: 'negotiation' },
      { label: 'Renewal', value: 'renewal' },
      { label: 'Proposal', value: 'proposal' },
    ];
  }

  async loadProducts() {
    try {
      this.loading = true;
      const data = await this.supabaseService.getProduct();
      this.products = data ?? [];
    } catch (error) {
      console.error('Lỗi lấy danh sách Product:', error);
    } finally {
      this.loading = false;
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

  getSeverity(status: string): any {
    switch (status) {
      case 'unqualified':
        return 'danger';

      case 'qualified':
        return 'success';

      case 'new':
        return 'info';

      case 'negotiation':
        return 'warn';

      case 'renewal':
        return null;
    }
  }
}
