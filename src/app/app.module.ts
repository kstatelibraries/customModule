import {ApplicationRef, DoBootstrap, Injector, NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {AppComponent} from './app.component';
import {createCustomElement, NgElementConstructor} from "@angular/elements";
import {Router} from "@angular/router";
import {selectorComponentMap} from "./custom1-module/customComponentMappings";
import {TranslateModule} from "@ngx-translate/core";
import { CommonModule } from '@angular/common';
import { AutoAssetSrcDirective } from './services/auto-asset-src.directive';
import { ReadabilityWidgetService } from './services/readability-widget.service';
import {SHELL_ROUTER} from "./injection-tokens";
import {HttpClientModule, provideHttpClient} from '@angular/common/http'



export const AppModule = ({providers, shellRouter}: {providers:any, shellRouter: Router}) => {
   @NgModule({
    declarations: [
      AppComponent
    ],
    imports: [
      AutoAssetSrcDirective,
      BrowserModule,
      CommonModule,
      HttpClientModule,
      TranslateModule.forRoot({})
    ],
    exports: [AutoAssetSrcDirective],
    providers: [...providers, {provide: SHELL_ROUTER, useValue: shellRouter}, provideHttpClient()],
    bootstrap: []
  })
  class AppModule implements DoBootstrap{
    private webComponentSelectorMap = new Map<string,  NgElementConstructor<unknown>>();

    constructor(private injector: Injector, private router: Router) {
      router.dispose(); //this prevents the router from being initialized and interfering with the shell app router
    }

    ngDoBootstrap(appRef: ApplicationRef) {
      for (const [key, value] of selectorComponentMap) {
        const customElement = createCustomElement(value, {injector: this.injector});
        this.webComponentSelectorMap.set(key, customElement);
      }
      // Load the vendored readability widget (see src/assets/readability-widget/)
      this.injector.get(ReadabilityWidgetService).init();
    }

    /**
     * Use componentMapping, selectorComponentMap
     * @param componentName
     */
    public getComponentRef(componentName:string) {
      return this.webComponentSelectorMap.get(componentName);
    }
  }
  return AppModule
}
