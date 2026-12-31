---
title: Dom
subtitle: DOM Operations
---

<alert>DOM manipulation utilities.</alert>

## When to Use

When you need to manipulate the DOM.

## Module Import
```ts
import { useHostRenderer } from "@tethys/cdk/dom";
```

## useHostRenderer
Operates on the Host DOM element. Inside the `useHostRenderer` function, `ElementRef` is automatically injected to obtain the Host Element, and the related functions operate directly on the Host element.
```ts
@Component({
    selector: 'thy-dom-use-host-renderer-test',
    template: 'Content'
})
export class ThyDomUseHostRendererTestComponent implements OnInit {
    hostRenderer = useHostRenderer();

    constructor() {}

    ngOnInit(): void {
        this.hostRenderer.updateClass(['thy-button', 'thy-button-primary']);
        this.hostRenderer.setStyle('color', '#000');
    }
}
```

## inject(HostRenderer)
When using the `inject` function to inject `HostRenderer`, you need to provide `providers: [HostRenderer]` at the component level.
```ts
@Component({
    selector: 'thy-dom-host-renderer-test',
    template: 'Content',
    providers: [HostRenderer]
})
export class ThyDomHostRendererTestComponent implements OnInit {
    hostRenderer = inject(HostRenderer);

    constructor() {}

    ngOnInit(): void {
        this.hostRenderer.updateClass(['thy-button', 'thy-button-primary']);
        this.hostRenderer.setStyle('color', '#000');
    }
}
```

## useElementRenderer
```ts
@Component({
    selector: 'thy-dom-use-element-renderer-test',
    template: '<div #container></div>'
})
export class ThyDomUseElementRendererTestComponent implements OnInit {
    @ViewChild('container', { read: ElementRef, static: true }) container: ElementRef;

    containerRenderer = useElementRenderer();

    constructor() {}

    ngOnInit(): void {
        this.containerRenderer.setElement(this.container.nativeElement);
        // setElement must be called beforehand to set the element
        this.containerRenderer.updateClass(['thy-button', 'thy-button-primary']);
        this.containerRenderer.setStyle('color', '#000');
    }
}
```

## thyStealthView
Retrieves all Nodes in the template; the directive instance provides `rootNodes: Node[]`.

## Import

```ts
import { StealthViewRenderer, useStealthViewRenderer, ThyStealthViewDirective } from "@tethys/cdk/dom";

```

```ts
@Component({
    selector: 'thy-stealth-view',
    template:  `
        <ng-template thyStealthView>
            <span>directive test</span>
            <button thyButton="primary" disabled="disabled">Primary</button>
        </ng-template>
    `
})
export class ThyStealthViewTestComponent implements OnInit {
    @ViewChild(ThyStealthViewDirective) thyStealthView: ThyStealthViewDirective;

    constructor() {}

    ngOnInit(): void {
        this.thyStealthView.rootNodes;
    }
}
```

You can also get the Nodes directly via the useStealthViewRenderer(templateRefInput: Signal<TemplateRef<SafeAny>> | TemplateRef<SafeAny>) method

```ts
@Component({
    selector: 'thy-stealth-view',
    template:  `
        <ng-template #testStealth>
            <span>function test</span>
            <button thyButton="primary" disabled="disabled">Primary</button>
        </ng-template>
    `
})
export class ThyStealthViewTestComponent implements OnInit {
    templateRef = viewChild('testStealth', { read: TemplateRef });

    constructor() {}

    ngOnInit(): void {
         runInInjectionContext(this.injector, () => {
            useStealthViewRenderer(this.templateRef).rootNodes;
        });
    }
}
```
