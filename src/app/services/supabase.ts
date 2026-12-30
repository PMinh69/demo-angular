import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

  getClient(): SupabaseClient {
    return this.supabase;
  }

  async getProduct() {
    const { data, error } = await this.supabase
      .from('product')
      .select('*')
      .order('id', { ascending: false });

    if (error) {
      console.error('Lỗi lấy Product:', error);
      throw error;
    }

    return data;
  }

  async addProduct(formData: any) {
    const { error } = await this.supabase.from('product').insert([formData]);

    if (error) {
      console.error('Lỗi thêm Product:', error);
      throw error;
    }
  }

  async getSite() {
    const { data, error } = await this.supabase
      .from('site')
      .select('*')
      .order('id', { ascending: false });

    if (error) {
      console.error('Lỗi lấy Site:', error);
      throw error;
    }

    return data;
  }

  async addSite(formData: any) {
    const { error } = await this.supabase.from('site').insert([formData]);

    if (error) {
      console.error('Lỗi thêm Site:', error);
      throw error;
    }
  }

  async getProduct_Site() {
    const { data, error } = await this.supabase
      .from('product_site')
      .select('*')
      .order('id', { ascending: false });

    if (error) {
      console.error('Lỗi lấy Product_Site:', error);
      throw error;
    }

    return data;
  }
}
