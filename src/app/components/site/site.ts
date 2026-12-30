import { Component, OnInit, inject } from '@angular/core';
import { SupabaseService } from '../../services/supabase';
import { ImportsModule } from '../imports';

@Component({
  selector: 'app-site',
  standalone: true,
  imports: [ImportsModule],
  templateUrl: './site.html',
  styleUrl: './site.css',
})
export class Site {
  private supabaseService = inject(SupabaseService);

  sites: any[] = [];

  ngOnInit(): void {
    this.loadSites();
  }

  async loadSites() {
    try {
      const data = await this.supabaseService.getSite();
      this.sites = data ?? [];
    } catch (error) {
      console.error('Lỗi lấy danh sách Site:', error);
    }
  }

  getSiteTypes(type: any) {
    switch (type) {
      case 1:
        return 'Website';
      case 2:
        return 'WebAPI';
      case 3:
        return 'WindowsService';
      case 4:
        return 'WorkerService';
      case 5:
        return 'DesktopApp';
      case 6:
        return 'MobileApp';
      default:
        return 'Unknown';
    }
  }

  getSiteStatuses(status: any) {
    switch (status) {
      case 1:
        return 'Run';
      case 0:
        return 'Pause';
      case -1:
        return 'Stop';
      default:
        return 'Unknown';
    }
  }

  expandedIps: Set<any> = new Set();

  getPublicIps(value: any): string[] {
    if (Array.isArray(value)) {
      return [
        ...new Set(
          value
            .filter((ip) => ip != null)
            .map((ip) => String(ip).trim())
            .filter((ip) => ip !== ''),
        ),
      ];
    }

    if (typeof value !== 'string' || value.trim() === '') {
      return [];
    }

    const trimmedValue = value.trim();

    const parsedValue = JSON.parse(trimmedValue);

    if (Array.isArray(parsedValue)) {
      return [
        ...new Set(
          parsedValue
            .filter((ip) => ip != null)
            .map((ip) => String(ip).trim())
            .filter((ip) => ip !== ''),
        ),
      ];
    }

    return [trimmedValue];
  }

  isIpExpanded(id: any): boolean {
    return this.expandedIps.has(id);
  }

  togglePublicIpDisplay(id: any): void {
    if (this.expandedIps.has(id)) {
      this.expandedIps.delete(id);
    } else {
      this.expandedIps.add(id);
    }
  }
}
