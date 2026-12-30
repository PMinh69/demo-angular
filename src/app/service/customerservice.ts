import { Injectable } from '@angular/core';
import { Customer } from '../domain/customer';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  getCustomersLarge(): Promise<Customer[]> {
    const customers: Customer[] = [];

    for (let i = 1; i <= 50; i++) {
      customers.push({
        name: `Customer ${i}`,
        country: {
          name: `Country ${i}`,
          code: `C${i}`,
        },
        company: `Company ${i}`,
        representative: {
          name: `Representative ${i}`,
          image: '',
        },
      });
    }

    return Promise.resolve(customers);
  }
}
