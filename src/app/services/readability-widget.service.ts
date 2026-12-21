import { Injectable } from '@angular/core';

declare const __webpack_public_path__: string;

/**
 * Loads the vendored readability widget (NCSU-Libraries-UX/readability-widget, MIT)
 * from `assets/readability-widget/widget.js`.
 *
 * The widget is a vanilla-JS classic script, so it is injected as a <script> tag
 * rather than imported/bundled. Its CSS and OpenDyslexic fonts live next to the
 * script in the same assets folder and are resolved relative to the script URL.
 *
 * See src/assets/readability-widget/VENDOR-NOTES.md for the local modifications.
 */
@Injectable({
  providedIn: 'root',
})
export class ReadabilityWidgetService {
  private static readonly SCRIPT_ID = 'readability-widget-script';
  private static readonly SCRIPT_PATH = 'assets/readability-widget/widget.js';

  init(): void {
    if (typeof document === 'undefined') {
      return;
    }
    if (document.getElementById(ReadabilityWidgetService.SCRIPT_ID)) {
      return; // already loading/loaded
    }

    const script = document.createElement('script');
    script.id = ReadabilityWidgetService.SCRIPT_ID;
    script.src = this.resolveAssetUrl(ReadabilityWidgetService.SCRIPT_PATH);
    script.async = true;
    script.onerror = () => {
      console.warn(
        `readability-widget: failed to load ${script.src}`,
      );
    };
    document.body.appendChild(script);
  }

  /**
   * Resolves an assets/... path against the webpack public path so the script
   * URL works no matter what base URL the host page serves the remote from
   * (same approach as AssetsPublicPathDirective).
   */
  private resolveAssetUrl(path: string): string {
    const base =
      (typeof __webpack_public_path__ === 'string'
        ? __webpack_public_path__
        : '') || '';
    if (!base) {
      return path;
    }
    return base.endsWith('/') ? base + path : base + '/' + path;
  }
}