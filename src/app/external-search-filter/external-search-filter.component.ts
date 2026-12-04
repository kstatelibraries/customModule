import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { SearchQueryService } from './services/search-query.service';
import { ExternalSearchFilterRegistryService } from './services/external-search-filter-registry.service';
import { SearchTarget, SearchQuery } from './models/search-target.model';
import { EXTERNAL_SEARCH_SOURCES } from './config/external-sources.config';
import { AssetBaseService } from '../services/asset-base.service';
import { MixpanelService } from '../services/mixpanel.service';

/**
 * External Search Filter Component
 * Displays external search links in the NDE filter side navigation
 * Allows users to search the current query in external sources (WorldCat, Google Scholar, EBSCO)
 *
 * Note: NDE may insert this component multiple times (once before each filter group).
 * We use a registry service to ensure only one instance renders at a time,
 * properly handling component destruction/recreation during Angular lifecycle events.
 */
@Component({
  selector: 'tau-external-search-filter',
  standalone: true,
  imports: [CommonModule, MatExpansionModule, MatIconModule, MatDividerModule],
  templateUrl: './external-search-filter.component.html',
  styleUrls: ['./external-search-filter.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExternalSearchFilterComponent implements OnInit, OnDestroy {
  /**
   * Controls whether this specific instance should render
   * Determined by registry service during initialization
   */
  public shouldRender = false;

  /** List of external search sources to display */
  externalSources: SearchTarget[] = EXTERNAL_SEARCH_SOURCES;

  /** Parsed search data from URL */
  searchData: SearchQuery = {
    queries: [],
    filters: [],
    searchTerm: '',
  };

  /** Panel title */
  readonly panelTitle = 'External Search';

  /** Panel expanded state – defaults to collapsed */
  expanded = false;

  constructor(
    private searchQueryService: SearchQueryService,
    private registry: ExternalSearchFilterRegistryService,
    private assetService: AssetBaseService,
    private mixpanel: MixpanelService
  ) {}

  ngOnInit(): void {
    // Register with the singleton service
    // Only one instance across all component creations will successfully register
    this.shouldRender = this.registry.register(this);

    if (this.shouldRender) {
      // Extract search data from URL
      this.searchData = this.searchQueryService.getSearchData();

      console.log('ExternalSearchFilter initialized (active instance):', {
        searchData: this.searchData,
      });
    }
  }

  /**
   * Handle panel expansion changes: update state and track expansions in Mixpanel
   * @param isExpanded New expanded state from mat-expansion-panel
   */
  onExpandedChange(isExpanded: boolean): void {
    this.expanded = isExpanded;
    if (isExpanded) {
      this.mixpanel.track('External Search Filter Expanded', {
        search_term: this.searchData.searchTerm,
      });
    }
  }

  onSourceClick(source: SearchTarget): void {
    this.mixpanel.track('External Search Source Clicked', {
      source: source.name,
      search_term: this.searchData.searchTerm,
    });
  }

  ngOnDestroy(): void {
    // Unregister when component is destroyed
    // This allows a new instance to register during the next creation cycle
    this.registry.unregister(this);
  }

  /**
   * Build complete URL for external search source
   * Combines base URL with mapped query parameters
   * @param source External search target
   * @returns Complete URL with encoded search query
   */
  buildExternalUrl(source: SearchTarget): string {
    try {
      // Use the source's mapping function to format the query
      const mappedQuery = source.mapping(
        this.searchData.queries,
        this.searchData.filters
      );

      // Combine base URL with mapped query
      return `${source.url}${mappedQuery}`;
    } catch (e) {
      console.error(`Error building URL for ${source.name}:`, e);
      // Fallback: use simple search term
      return `${source.url}${encodeURIComponent(this.searchData.searchTerm)}`;
    }
  }

  /**
   * Check if we have a valid search query to display links
   * @returns True if search data is available
   */
  hasSearchQuery(): boolean {
    return (
      this.searchData.queries.length > 0 ||
      this.searchData.searchTerm.length > 0
    );
  }

  /** True when running on the local development server */
  private get isDev(): boolean {
    return (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1'
    );
  }

  /**
   * Logo source: dev-server asset in dev, deployed custom-module asset in production.
   * Resolved through AssetBaseService so the src is absolute from the first
   * request (a relative src would 404 under /nde/search and fire a spurious error).
   */
  logoSrc(source: SearchTarget): string {
    return this.assetService.resolveAssetUrl(
      this.isDev ? source.img_2 : source.img
    );
  }

  /**
   * If the primary logo fails to load, fall back to the other configured path.
   * @param event img error event
   * @param source External search target
   */
  onLogoError(event: Event, source: SearchTarget): void {
    const el = event.target as HTMLImageElement;
    const fallback = this.assetService.resolveAssetUrl(
      this.isDev ? source.img : source.img_2
    );
    // Prevent an infinite error loop if both paths fail
    if (el.getAttribute('src') !== fallback) {
      el.setAttribute('src', fallback);
    }
  }
}
