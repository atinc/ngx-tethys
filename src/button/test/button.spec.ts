import { bypassSanitizeProvider, injectDefaultSvgIconSet } from 'ngx-tethys/testing';
import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
    ThyButtonGroupAppearance,
    ThyButtonGroup,
    ThyButtonIcon,
    ThyButton,
    ThyButtonAppearance,
    ThyButtonModule,
    ThyButtonSize
} from 'ngx-tethys/button';
import { provideHttpClient, withXhr } from '@angular/common/http';

function assertButtonIcon(iconElement: Element, icon: string) {
    expect(iconElement).toBeTruthy();
    expect(iconElement.tagName).toBe('THY-ICON');
    expect(iconElement.classList.contains('thy-icon')).toBeTruthy();
    expect(iconElement.classList.contains(`thy-icon-${icon}`)).toBeTruthy();
}
@Component({
    selector: 'thy-test-button-basic',
    template: `
        <button [thyButton]="type" [thyAppearance]="appearance" [thyLoading]="loading" [thyLoadingText]="loadingText" [thySize]="size">
            Basic Button
        </button>
        <thy-button id="btn-with-icon" [thyIcon]="icon" [thyColor]="type" [thyAppearance]="appearance">Icon Button</thy-button>
        <thy-button id="btn-only-icon" [thyIcon]="icon" [thyColor]="type" [thyAppearance]="appearance"></thy-button>
        <thy-button id="btn-default">Default Button</thy-button>
        <thy-button id="btn-thy-disabled" [thyColor]="type" [thyAppearance]="appearance" [thyDisabled]="disabled" (click)="onClick()"
            >Thy Disabled</thy-button
        >
        <button id="btn-native-disabled" [thyButton]="type" [thyAppearance]="appearance" [disabled]="disabled" (click)="onClick()">
            Native Disabled
        </button>
        <button id="btn-attr-disabled" thyButton="primary" disabled (click)="onClick()">Attr Disabled</button>
        <button id="btn-attr-disabled-true" thyButton="primary" disabled="true" (click)="onClick()">Attr Disabled True</button>
        <thy-button id="btn-thy-loading" [thyColor]="type" [thyAppearance]="appearance" [thyLoading]="loading" (click)="onClick()"
            >Loading Button</thy-button
        >
        <button id="btn-native-loading" [thyButton]="type" [thyAppearance]="appearance" [thyLoading]="loading" (click)="onClick()">
            Native Loading
        </button>
        <a id="btn-anchor" thyButton="primary" [thyDisabled]="disabled" (click)="onClick()">Anchor Button</a>
    `,
    imports: [ThyButtonModule]
})
class ThyTestButtonBasicComponent {
    type = `primary`;
    appearance: ThyButtonAppearance = 'fill';
    size: ThyButtonSize | undefined = 'md';
    loading = false;
    loadingText = 'Loading...';
    icon = 'inbox';
    disabled = false;
    clickCount = 0;
    onClick() {
        this.clickCount++;
    }
}

describe('ThyButton', () => {
    const sizes: ThyButtonSize[] = ['lg', 'md', 'sm', 'xs'];

    describe('Basic', () => {
        let fixture!: ComponentFixture<ThyTestButtonBasicComponent>;
        let basicTestComponent!: ThyTestButtonBasicComponent;
        let buttonComponent!: DebugElement;

        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [bypassSanitizeProvider, provideHttpClient(withXhr())]
            });

            TestBed.compileComponents();
            injectDefaultSvgIconSet();
        });

        beforeEach(() => {
            fixture = TestBed.createComponent(ThyTestButtonBasicComponent);
            basicTestComponent = fixture.componentInstance;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            buttonComponent = fixture.debugElement.query(By.directive(ThyButton));
        });

        it('should get correct classes', () => {
            const btnElement: HTMLElement = buttonComponent.nativeElement;
            expect(btnElement.classList.contains('btn')).toBeTruthy();
            expect(btnElement.classList.contains('btn-primary')).toBeTruthy();
            expect(btnElement.classList.contains('btn-md')).toBeTruthy();
            expect(btnElement.textContent).toBe(' Basic Button ');
        });

        it('should use default type by default', () => {
            const defaultButton = fixture.debugElement.query(By.css('#btn-default'));
            const btnElement: HTMLElement = defaultButton.nativeElement;

            expect(btnElement.classList.contains('btn-default')).toBeTruthy();
        });

        it('should set size success', () => {
            sizes.forEach(size => {
                basicTestComponent.size = size;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const btnElement: HTMLElement = buttonComponent.nativeElement;
                expect(btnElement.classList.contains(`btn-${size}`)).toBeTruthy();
            });
        });

        it('should use md size when thySize is undefined', () => {
            basicTestComponent.size = undefined;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const btnElement: HTMLElement = buttonComponent.nativeElement;
            expect(btnElement.classList.contains('btn-md')).toBeTruthy();
        });

        it('should set type success', () => {
            ['primary', 'default', 'info', 'warning', 'danger', 'success'].forEach(type => {
                basicTestComponent.type = type;
                basicTestComponent.appearance = 'fill';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const btnElement: HTMLElement = buttonComponent.nativeElement;
                expect(btnElement.classList.contains(`btn-${type}`)).toBeTruthy();
            });
        });

        it('should set appearance and type class success', () => {
            const cases: Array<{
                appearance: 'fill' | 'outline' | 'link';
                type: string;
                className: string;
            }> = [
                { appearance: 'fill', type: 'primary', className: 'btn-primary' },
                { appearance: 'fill', type: 'default', className: 'btn-default' },
                { appearance: 'outline', type: 'primary', className: 'btn-outline-primary' },
                { appearance: 'outline', type: 'default', className: 'btn-outline-default' },
                { appearance: 'outline', type: 'danger', className: 'btn-outline-danger' },
                { appearance: 'link', type: 'primary', className: 'btn-link-primary' },
                { appearance: 'link', type: 'default', className: 'btn-link-default' },
                { appearance: 'link', type: 'danger', className: 'btn-link-danger' },
                { appearance: 'link', type: 'success', className: 'btn-link-success' },
                { appearance: 'link', type: 'info', className: 'btn-link-info' },
                { appearance: 'link', type: 'warning', className: 'btn-link-warning' }
            ];
            cases.forEach(({ appearance, type, className }) => {
                basicTestComponent.appearance = appearance;
                basicTestComponent.type = type;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const btnElement: HTMLElement = buttonComponent.nativeElement;
                expect(btnElement.classList.contains(className)).toBeTruthy();
                if (appearance === 'link') {
                    expect(btnElement.classList.contains('btn-link')).toBeFalsy();
                }
            });
        });

        it('should set loading success', () => {
            basicTestComponent.loading = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const btnElement: HTMLElement = buttonComponent.nativeElement;
            expect(btnElement.classList.contains(`loading`)).toBeTruthy();
            expect(btnElement.textContent).toBe('Loading...');
            basicTestComponent.loading = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(btnElement.classList.contains(`loading`)).toBeFalsy();
            expect(btnElement.textContent).toBe('Basic Button');
        });

        it('should set loading text success', () => {
            basicTestComponent.loading = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            basicTestComponent.loadingText = 'New Loading Text';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const btnElement: HTMLElement = buttonComponent.nativeElement;
            expect(btnElement.textContent).toBe('New Loading Text');
        });

        it('should get correct class with icon', () => {
            const btnWithIcon = fixture.debugElement.query(By.css('#btn-with-icon'));
            const btnElement: HTMLElement = btnWithIcon.nativeElement;

            expect(btnElement.textContent).toEqual('Icon Button');
            expect(btnElement.classList.contains('btn')).toBeTruthy();
            assertButtonIcon(btnElement.children[0], 'inbox');
        });

        it('should set icon success', () => {
            basicTestComponent.icon = 'calendar';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const btnWithIcon = fixture.debugElement.query(By.css('#btn-with-icon'));
            const btnElement: HTMLElement = btnWithIcon.nativeElement;
            expect(btnElement.textContent).toEqual('Icon Button');
            expect(btnElement.classList.contains('btn')).toBeTruthy();
            assertButtonIcon(btnElement.children[0], 'calendar');
        });

        it('should set wtf icon success', () => {
            basicTestComponent.icon = 'wtf-inbox';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const btnWithIcon = fixture.debugElement.query(By.css('#btn-with-icon'));
            const btnElement: HTMLElement = btnWithIcon.nativeElement;
            expect(btnElement.classList.contains('btn')).toBeTruthy();
            expect(btnElement.children[0].tagName).toEqual('I');
            expect(btnElement.children[0].classList.contains('wtf')).toBeTruthy();
            expect(btnElement.children[0].classList.contains('wtf-inbox')).toBeTruthy();
        });

        it('should clear icon success', () => {
            const btnWithIcon = fixture.debugElement.query(By.css('#btn-with-icon'));
            const btnElement: HTMLElement = btnWithIcon.nativeElement;
            expect(btnElement.querySelector('thy-icon')).toBeTruthy();
            basicTestComponent.icon = null;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(btnElement.querySelector('thy-icon')).toBeFalsy();
        });

        it('should get correct result when only has icon', () => {
            const btnOnlyIcon = fixture.debugElement.query(By.css('#btn-only-icon'));
            const btnElement: HTMLElement = btnOnlyIcon.nativeElement;
            expect(btnElement.querySelector('thy-icon')).toBeTruthy();
            expect(btnElement.children.length).toEqual(1);
        });

        it('should add disabled class and prevent click when thyDisabled is true on thy-button', () => {
            basicTestComponent.disabled = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const btnElement: HTMLElement = fixture.debugElement.query(By.css('#btn-thy-disabled')).nativeElement;
            expect(btnElement.classList.contains('disabled')).toBeTruthy();
            expect(btnElement.hasAttribute('disabled')).toBeFalsy();
            expect(btnElement.getAttribute('aria-disabled')).toBe('true');
            btnElement.click();
            expect(basicTestComponent.clickCount).toBe(0);
        });

        it('should emit click and remove disabled state when thyDisabled is set back to false', () => {
            const btnElement: HTMLElement = fixture.debugElement.query(By.css('#btn-thy-disabled')).nativeElement;
            basicTestComponent.disabled = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            btnElement.click();
            expect(basicTestComponent.clickCount).toBe(0);

            basicTestComponent.disabled = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(btnElement.classList.contains('disabled')).toBeFalsy();
            expect(btnElement.getAttribute('aria-disabled')).toBeNull();
            btnElement.click();
            expect(basicTestComponent.clickCount).toBe(1);
        });

        it('should set native disabled and prevent click when disabled is true on button', () => {
            basicTestComponent.disabled = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const btnElement: HTMLElement = fixture.debugElement.query(By.css('#btn-native-disabled')).nativeElement;
            expect(btnElement.hasAttribute('disabled')).toBeTruthy();
            expect(btnElement.classList.contains('disabled')).toBeFalsy();
            expect(btnElement.getAttribute('aria-disabled')).toBeNull();
            btnElement.click();
            expect(basicTestComponent.clickCount).toBe(0);
        });

        it('should prevent click when native disabled attribute is set on button', () => {
            const attrDisabled: HTMLElement = fixture.debugElement.query(By.css('#btn-attr-disabled')).nativeElement;
            const attrDisabledTrue: HTMLElement = fixture.debugElement.query(By.css('#btn-attr-disabled-true')).nativeElement;
            expect(attrDisabled.hasAttribute('disabled')).toBeTruthy();
            expect(attrDisabledTrue.hasAttribute('disabled')).toBeTruthy();
            expect(attrDisabled.classList.contains('disabled')).toBeFalsy();
            expect(attrDisabledTrue.classList.contains('disabled')).toBeFalsy();
            attrDisabled.click();
            attrDisabledTrue.click();
            expect(basicTestComponent.clickCount).toBe(0);
        });

        it('should emit click when thy-button is not disabled', () => {
            const btnElement: HTMLElement = fixture.debugElement.query(By.css('#btn-thy-disabled')).nativeElement;
            expect(btnElement.classList.contains('disabled')).toBeFalsy();
            expect(btnElement.getAttribute('aria-disabled')).toBeNull();
            btnElement.click();
            expect(basicTestComponent.clickCount).toBe(1);
        });

        it('should prevent click when thyLoading is true on thy-button', () => {
            const btnElement: HTMLElement = fixture.debugElement.query(By.css('#btn-thy-loading')).nativeElement;
            basicTestComponent.loading = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(btnElement.classList.contains('loading')).toBeTruthy();
            btnElement.click();
            expect(basicTestComponent.clickCount).toBe(0);

            basicTestComponent.loading = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(btnElement.classList.contains('loading')).toBeFalsy();
            btnElement.click();
            expect(basicTestComponent.clickCount).toBe(1);
        });

        it('should prevent click when thyLoading is true on native button', () => {
            const btnElement: HTMLElement = fixture.debugElement.query(By.css('#btn-native-loading')).nativeElement;
            expect(btnElement.tagName).toBe('BUTTON');
            basicTestComponent.loading = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(btnElement.classList.contains('loading')).toBeTruthy();
            btnElement.click();
            expect(basicTestComponent.clickCount).toBe(0);

            basicTestComponent.loading = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(btnElement.classList.contains('loading')).toBeFalsy();
            btnElement.click();
            expect(basicTestComponent.clickCount).toBe(1);
        });

        it('should add disabled class and prevent click when thyDisabled is true on anchor', () => {
            const btnElement: HTMLElement = fixture.debugElement.query(By.css('#btn-anchor')).nativeElement;
            expect(btnElement.tagName).toBe('A');
            btnElement.click();
            expect(basicTestComponent.clickCount).toBe(1);

            basicTestComponent.disabled = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(btnElement.classList.contains('disabled')).toBeTruthy();
            expect(btnElement.hasAttribute('disabled')).toBeFalsy();
            expect(btnElement.getAttribute('aria-disabled')).toBe('true');
            btnElement.click();
            expect(basicTestComponent.clickCount).toBe(1);
        });
    });

    describe('thyColor', () => {
        let fixture!: ComponentFixture<ThyTestButtonColorComponent>;
        let btnElement!: HTMLElement;

        beforeEach(() => {
            fixture = TestBed.createComponent(ThyTestButtonColorComponent);
            btnElement = fixture.debugElement.query(By.directive(ThyButton)).nativeElement;
        });

        it('should set color with thyColor', () => {
            fixture.componentInstance.color = 'danger';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(btnElement.classList.contains('btn-danger')).toBeTruthy();
        });
    });

    describe('deprecated thyType', () => {
        let fixture!: ComponentFixture<ThyTestButtonDeprecatedComponent>;
        let btnElement!: HTMLElement;

        beforeEach(() => {
            fixture = TestBed.createComponent(ThyTestButtonDeprecatedComponent);
            btnElement = fixture.debugElement.query(By.directive(ThyButton)).nativeElement;
        });

        it('should still work with thyType', () => {
            fixture.componentInstance.type = 'success';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(btnElement.classList.contains('btn-success')).toBeTruthy();
        });
    });
});

@Component({
    selector: 'thy-test-button-color',
    template: `<thy-button [thyColor]="color" [thyAppearance]="appearance">Button</thy-button>`,
    imports: [ThyButtonModule]
})
class ThyTestButtonColorComponent {
    color = 'primary';
    appearance: ThyButtonAppearance = 'fill';
}

@Component({
    selector: 'thy-test-button-deprecated',
    template: `<thy-button [thyType]="type" [thyAppearance]="appearance">Button</thy-button>`,
    imports: [ThyButtonModule]
})
class ThyTestButtonDeprecatedComponent {
    type = 'primary';
    appearance: ThyButtonAppearance = 'fill';
}

@Component({
    selector: 'thy-test-button-icon-basic',
    template: `
        <button
            [thyButtonIcon]="icon"
            [thyShape]="shape"
            [thyLight]="isLight"
            [thyActive]="isActive"
            [thyTheme]="theme"
            [thySize]="size"></button>
        <thy-button-icon id="button-icon-component" thyIcon="inbox"></thy-button-icon>
    `,
    imports: [ThyButtonModule]
})
class ThyTestButtonIconBasicComponent {
    icon = 'inbox';
    size: ThyButtonSize | undefined = 'md';
    shape = '';
    theme = '';
    isLight = false;
    isActive = false;
}

describe('ThyIconButton', () => {
    let fixture!: ComponentFixture<ThyTestButtonIconBasicComponent>;
    let basicTestComponent!: ThyTestButtonIconBasicComponent;
    let buttonIconComponent!: DebugElement;

    const sizes: ThyButtonSize[] = ['lg', 'md', 'sm', 'xs'];

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [bypassSanitizeProvider, provideHttpClient(withXhr())]
        });

        TestBed.compileComponents();
        injectDefaultSvgIconSet();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyTestButtonIconBasicComponent);
        basicTestComponent = fixture.componentInstance;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        buttonIconComponent = fixture.debugElement.query(By.directive(ThyButtonIcon));
    });

    it('should get correct classes', () => {
        const btnIconElement: HTMLElement = buttonIconComponent.nativeElement;
        expect(btnIconElement.classList.contains('btn')).toBeTruthy();
        expect(btnIconElement.classList.contains('btn-icon')).toBeTruthy();
        assertButtonIcon(btnIconElement.children[0], 'inbox');
    });

    it('should get correct classes', () => {
        const btnIconElement: HTMLElement = buttonIconComponent.nativeElement;
        expect(btnIconElement.classList.contains('btn')).toBeTruthy();
        expect(btnIconElement.classList.contains('btn-icon')).toBeTruthy();
        assertButtonIcon(btnIconElement.children[0], 'inbox');
    });

    it('should set icon success', () => {
        basicTestComponent.icon = 'calendar';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const btnIconElement: HTMLElement = buttonIconComponent.nativeElement;
        assertButtonIcon(btnIconElement.children[0], 'calendar');
    });

    it('should clear icon success', () => {
        basicTestComponent.icon = '';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const btnIconElement: HTMLElement = buttonIconComponent.nativeElement;
        expect(btnIconElement.children.length).toEqual(0);
    });

    it('should set size classes', () => {
        sizes.forEach(size => {
            basicTestComponent.size = size;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const btnIconElement: HTMLElement = buttonIconComponent.nativeElement;
            expect(btnIconElement.classList.contains(`btn-icon-${size}`)).toBeTruthy();
        });
    });

    it('should use md size when thySize is undefined', () => {
        basicTestComponent.size = undefined;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const btnIconElement: HTMLElement = buttonIconComponent.nativeElement;
        expect(btnIconElement.classList.contains('btn-icon-md')).toBeTruthy();
    });

    it('should set shape classes', () => {
        ['circle-dashed', 'circle-solid'].forEach(shape => {
            basicTestComponent.shape = shape;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const btnIconElement: HTMLElement = buttonIconComponent.nativeElement;
            expect(btnIconElement.classList.contains(`btn-icon-circle`)).toBeTruthy();
            expect(btnIconElement.classList.contains(`${shape}`)).toBeTruthy();
        });

        ['dashed', 'solid'].forEach(shape => {
            basicTestComponent.shape = `circle-thick-${shape}`;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const btnIconElement: HTMLElement = buttonIconComponent.nativeElement;
            expect(btnIconElement.classList.contains(`btn-icon-circle`)).toBeTruthy();
            expect(btnIconElement.classList.contains(`circle-${shape}`)).toBeTruthy();
            expect(btnIconElement.classList.contains(`border-thick`)).toBeTruthy();
        });
    });

    it('should set theme classes', () => {
        basicTestComponent.theme = 'danger-weak';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const btnIconElement: HTMLElement = buttonIconComponent.nativeElement;
        expect(btnIconElement.classList.contains(`btn-icon-danger-weak`)).toBeTruthy();
    });

    it('should set wtf icon success', () => {
        basicTestComponent.icon = 'wtf-inbox';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const btnIconElement: HTMLElement = buttonIconComponent.nativeElement;
        expect(btnIconElement.children[0].tagName).toEqual('I');
        expect(btnIconElement.children[0].classList.contains('wtf')).toBeTruthy();
        expect(btnIconElement.children[0].classList.contains('wtf-inbox')).toBeTruthy();
    });

    it('should get correct classes for component thy-button-icon', () => {
        const buttonIconComponent = fixture.debugElement.query(By.css('#button-icon-component'));
        const btnIconElement: HTMLElement = buttonIconComponent.nativeElement;
        expect(btnIconElement.classList.contains('btn')).toBeTruthy();
        expect(btnIconElement.classList.contains('btn-icon')).toBeTruthy();
        assertButtonIcon(btnIconElement.children[0], 'inbox');
    });
});

@Component({
    selector: 'thy-demo-button-group',
    template: `
        <thy-button-group [thySize]="size" [thyAppearance]="appearance" [thyClearMinWidth]="clearMinWidth">
            <button thyButton>Left</button>
            <button thyButton="primary">Middle</button>
            <button thyButton>Right</button>
        </thy-button-group>
    `,
    imports: [ThyButtonGroup, ThyButton]
})
class ThyDemoButtonGroupComponent {
    size: ThyButtonSize | '' | undefined = ``;
    appearance: ThyButtonGroupAppearance = 'outline';
    clearMinWidth = false;
}

describe('ThyButtonGroup', () => {
    let fixture!: ComponentFixture<ThyDemoButtonGroupComponent>;
    let basicTestComponent!: ThyDemoButtonGroupComponent;
    let buttonGroupComponent!: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [bypassSanitizeProvider, provideHttpClient(withXhr())]
        });

        TestBed.compileComponents();
        injectDefaultSvgIconSet();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyDemoButtonGroupComponent);
        basicTestComponent = fixture.debugElement.componentInstance;
        buttonGroupComponent = fixture.debugElement.query(By.directive(ThyButtonGroup));
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    });

    it('should have btn-group class by default', () => {
        expect(buttonGroupComponent.nativeElement.classList.contains('btn-group')).toBe(true);
        expect(buttonGroupComponent.nativeElement.classList.contains('btn-group-fill')).toBe(false);
    });

    it('should sync size to child buttons when thySize is lg', () => {
        basicTestComponent.size = `lg`;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(buttonGroupComponent.nativeElement.classList.contains('btn-group-lg')).toBe(false);
        const buttons = buttonGroupComponent.queryAll(By.directive(ThyButton));
        buttons.forEach(button => {
            expect(button.nativeElement.classList.contains('btn-lg')).toBe(true);
        });
    });

    it('should sync size to child buttons when thySize is sm', () => {
        basicTestComponent.size = `sm`;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(buttonGroupComponent.nativeElement.classList.contains('btn-group-sm')).toBe(false);
        const buttons = buttonGroupComponent.queryAll(By.directive(ThyButton));
        buttons.forEach(button => {
            expect(button.nativeElement.classList.contains('btn-sm')).toBe(true);
        });
    });

    it('should sync size to child buttons when thySize is xs', () => {
        basicTestComponent.size = `xs`;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(buttonGroupComponent.nativeElement.classList.contains('btn-group-xs')).toBe(false);
        const buttons = buttonGroupComponent.queryAll(By.directive(ThyButton));
        buttons.forEach(button => {
            expect(button.nativeElement.classList.contains('btn-xs')).toBe(true);
        });
    });

    it('should sync md size to child buttons when thySize is undefined', () => {
        basicTestComponent.size = undefined;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(buttonGroupComponent.nativeElement.classList.contains('btn-group-md')).toBe(false);
        const buttons = buttonGroupComponent.queryAll(By.directive(ThyButton));
        buttons.forEach(button => {
            expect(button.nativeElement.classList.contains('btn-md')).toBe(true);
        });
    });

    it('should override child button size with group thySize', () => {
        basicTestComponent.size = 'sm';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const buttons = buttonGroupComponent.queryAll(By.directive(ThyButton));
        expect(buttons[0].nativeElement.classList.contains('btn-sm')).toBe(true);
        expect(buttons[0].nativeElement.classList.contains('btn-md')).toBe(false);
    });

    it('should have correct class when clearMinWidth is true', () => {
        basicTestComponent.clearMinWidth = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(buttonGroupComponent.nativeElement.classList.contains('btn-group-clear-min-width')).toBe(true);
    });

    it('should add btn-group-fill class when thyAppearance is fill', () => {
        basicTestComponent.appearance = 'fill';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(buttonGroupComponent.nativeElement.classList.contains('btn-group-fill')).toBe(true);
    });

    it('should remove btn-group-fill class when thyAppearance is outline', () => {
        basicTestComponent.appearance = 'fill';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(buttonGroupComponent.nativeElement.classList.contains('btn-group-fill')).toBe(true);

        basicTestComponent.appearance = 'outline';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(buttonGroupComponent.nativeElement.classList.contains('btn-group-fill')).toBe(false);
    });

    it('should sync outline appearance to child buttons', () => {
        const buttons = buttonGroupComponent.queryAll(By.directive(ThyButton));
        expect(buttons[0].nativeElement.classList.contains('btn-outline-default')).toBe(true);
        expect(buttons[1].nativeElement.classList.contains('btn-outline-primary')).toBe(true);
        expect(buttons[2].nativeElement.classList.contains('btn-outline-default')).toBe(true);
    });

    it('should sync fill appearance to child buttons', () => {
        basicTestComponent.appearance = 'fill';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const buttons = buttonGroupComponent.queryAll(By.directive(ThyButton));
        expect(buttons[0].nativeElement.classList.contains('btn-default')).toBe(true);
        expect(buttons[1].nativeElement.classList.contains('btn-primary')).toBe(true);
        expect(buttons[2].nativeElement.classList.contains('btn-default')).toBe(true);
        expect(buttons[0].nativeElement.classList.contains('btn-outline-default')).toBe(false);
        expect(buttons[1].nativeElement.classList.contains('btn-outline-primary')).toBe(false);
    });
});
