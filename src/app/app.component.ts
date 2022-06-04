import { Component, ElementRef, Injector, Input } from '@angular/core';
import {
  createCustomElement,
  NgElement,
  WithProperties,
} from '@angular/elements';

@Component({
  selector: 'my-toast',
  template: `<p [innerHTML]="message"></p>`,
  styles: [
    `
      :host {
        background: #30485e;
        padding: 5px 30px;
        display: block;
        position: absolute;
        left: 20px;
        bottom: 20px;
        max-width: 700px;
      }

      p {
        color: #c0c9d9;
      }
    `,
  ],
})
class Toast {
  @Input() message: string | undefined;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  constructor(private el: ElementRef, injector: Injector) {
    const customElement = createCustomElement(Toast, { injector });
    customElements.define('my-toast', customElement);
  }

  createComponent() {
    const element: NgElement & WithProperties<Toast> = document.createElement(
      'my-toast'
    ) as any;
    element.message = 'This is a simple toast.<br/><br/>' + new Date();
    setTimeout(() => element.remove(), 2_000);
    this.el.nativeElement.append(element);
  }
}
