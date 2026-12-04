import { Injectable } from '@angular/core';
import { ExternalSearchFilterComponent } from '../external-search-filter.component';

/**
 * Registry service to ensure only one ExternalSearchFilter instance renders
 * at a time, even when components are destroyed and recreated during
 * Angular's lifecycle (e.g., when filters change).
 */
@Injectable({
  providedIn: 'root'
})
export class ExternalSearchFilterRegistryService {
  /**
   * Reference to the currently active (rendering) component instance
   */
  private activeInstance: ExternalSearchFilterComponent | null = null;

  /**
   * Register a component instance as the active renderer
   * @param component The component instance attempting to register
   * @returns true if successfully registered (should render), false otherwise
   */
  register(component: ExternalSearchFilterComponent): boolean {
    if (!this.activeInstance) {
      this.activeInstance = component;
      console.log('ExternalSearchFilter registered as active instance');
      return true;
    }
    // Expected: NDE inserts the component at every filter-group slot,
    // so all instances after the first are silently ignored.
    return false;
  }

  /**
   * Unregister a component instance when it's destroyed
   * Allows a new instance to register during next recreation cycle
   * @param component The component instance being destroyed
   */
  unregister(component: ExternalSearchFilterComponent): void {
    if (this.activeInstance === component) {
      this.activeInstance = null;
      console.log('ExternalSearchFilter unregistered (instance destroyed)');
    }
  }
}
