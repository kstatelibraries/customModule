import { ReadabilityWidgetService } from './readability-widget.service';

describe('ReadabilityWidgetService', () => {
  let service: ReadabilityWidgetService;

  beforeEach(() => {
    service = new ReadabilityWidgetService();
  });

  afterEach(() => {
    document.getElementById('readability-widget-script')?.remove();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('injects the widget script tag', () => {
    service.init();
    const script = document.getElementById(
      'readability-widget-script',
    ) as HTMLScriptElement;
    expect(script).toBeTruthy();
    expect(script.src).toContain('assets/readability-widget/widget.js');
  });

  it('does not inject the script twice', () => {
    service.init();
    service.init();
    expect(
      document.querySelectorAll('#readability-widget-script').length,
    ).toBe(1);
  });
});