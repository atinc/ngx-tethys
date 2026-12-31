import { provideHttpClient, withXhr } from '@angular/common/http';
import { Component, DebugElement, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ThyFormControlAppearance, ThyFormControlSize } from 'ngx-tethys/core';
import { ThyInputDirective } from 'ngx-tethys/input';
import { dispatchEvent, dispatchFakeEvent, dispatchMouseEvent, injectDefaultSvgIconSet } from 'ngx-tethys/testing';
import { ThyInputSearch, ThyInputSearchIconPosition, ThyInputSearchShape, ThyInputSearchTheme } from '../input-search.component';

@Component({
    selector: 'thy-input-search-basic-test',
    template: `
        <thy-input-search
            name="search"
            thyPlaceholder="Please type"
            [disabled]="disabled"
            [thyShape]="thyShape"
            [thyTheme]="thyTheme"
            [thyAppearance]="thyAppearance"
            [thySearchFocus]="searchFocus"
            [(ngModel)]="searchText"
            (ngModelChange)="modelChange($event)"
            (thyClear)="onClear()"
            [thySize]="thySize"
            [thyIconPosition]="iconPosition"></thy-input-search>
    `,
    imports: [ThyInputSearch, FormsModule]
})
class TestInputSearchBasicComponent {
    readonly inputSearchComponent = viewChild.required(ThyInputSearch);

    searchFocus = true;
    searchText = '';
    thySize: ThyFormControlSize | undefined = 'sm';
    thyShape: ThyInputSearchShape | undefined;
    thyTheme: ThyInputSearchTheme | '' = '';
    thyAppearance!: ThyFormControlAppearance;
    disabled = false;
    iconPosition!: ThyInputSearchIconPosition;
    onClear() {}

    modelChange($event: string) {}
}

describe('input search', () => {
    let fixture!: ComponentFixture<TestInputSearchBasicComponent>;
    let basicTestComponent!: TestInputSearchBasicComponent;
    let debugInputElement!: DebugElement;
    let debugSearchElement!: DebugElement;
    let searchElement!: HTMLElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });
        TestBed.compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(TestInputSearchBasicComponent);
        basicTestComponent = fixture.debugElement.componentInstance;
        debugInputElement = fixture.debugElement.query(By.directive(ThyInputDirective));
        debugSearchElement = fixture.debugElement.query(By.directive(ThyInputSearch));
        searchElement = debugSearchElement.nativeElement;
        injectDefaultSvgIconSet();
    });

    it('should create thy-input-search', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugSearchElement.componentInstance).toBeTruthy();
        expect(debugInputElement.componentInstance).toBeTruthy();
        expect(searchElement.classList.contains('thy-input')).toBeTruthy();
        expect(searchElement.classList.contains('form-control')).toBeTruthy();
        expect(searchElement.classList.contains('thy-input-search')).toBeTruthy();
        expect(debugInputElement.nativeElement.classList.contains('input-search-control')).toBeTruthy();
        expect(debugInputElement.nativeElement.placeholder).toBe('Please type');
        const prependIcon: HTMLElement | null = searchElement.querySelector('.input-prepend');
        expect(prependIcon).toBeTruthy();
        expect(prependIcon!.classList.contains('thy-icon-search')).toBeTruthy();
    });

    it('should set after icon', fakeAsync(() => {
        basicTestComponent.iconPosition = 'after';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.querySelector('.input-prepend')).toBeFalsy();
        const appendElement = searchElement.querySelector('.input-append');
        expect(appendElement).toBeTruthy();
        expect(appendElement?.classList.contains(`input-append-divider`)).toBeTruthy();
        expect(appendElement?.querySelector('.thy-icon-search')).toBeTruthy();

        basicTestComponent.searchText = 'New Text';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(appendElement?.querySelector('.thy-icon-search')).toBeFalsy();
        expect(appendElement?.querySelector('.thy-icon-close')).toBeTruthy();
        expect(appendElement?.querySelector('.close')).toBeTruthy();
    }));

    it('should trigger ngModel change', fakeAsync(() => {
        const modelChangeSpy = vi.spyOn(basicTestComponent, 'modelChange').mockReturnValue(undefined);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(modelChangeSpy).not.toHaveBeenCalled();
        debugInputElement.nativeElement.value = 'new value';
        dispatchEvent(debugInputElement.nativeElement, new Event('input'));
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        expect(modelChangeSpy).toHaveBeenCalled();
    }));

    it('should set shape', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('thy-input-search-ellipse')).toBe(false);

        basicTestComponent.thyShape = 'ellipse';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('thy-input-search-ellipse')).toBe(true);

        basicTestComponent.thyShape = 'rectangle';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('thy-input-search-ellipse')).toBe(false);
    });

    it('should map deprecated thyTheme ellipse to shape and fill', () => {
        basicTestComponent.thyTheme = 'ellipse';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('thy-input-search-ellipse')).toBe(true);
        expect(searchElement.classList.contains('form-control-fill')).toBe(true);
    });

    it('should map deprecated thyTheme transparent to ghost', () => {
        basicTestComponent.thyTheme = 'transparent';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('form-control-ghost')).toBe(true);
        expect(searchElement.classList.contains('thy-input-search-ellipse')).toBe(false);
    });

    it('should use outline appearance by default', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('form-control-subtle')).toBe(false);
        expect(searchElement.classList.contains('form-control-ghost')).toBe(false);
        expect(searchElement.classList.contains('form-control-fill')).toBe(false);
    });

    it('should add form-control-subtle when thyAppearance is subtle', () => {
        basicTestComponent.thyAppearance = 'subtle';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('form-control-subtle')).toBe(true);
        expect(searchElement.classList.contains('form-control-ghost')).toBe(false);
        expect(debugInputElement.nativeElement.classList.contains('form-control-subtle')).toBe(true);
    });

    it('should add form-control-fill when thyAppearance is fill', () => {
        basicTestComponent.thyAppearance = 'fill';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('form-control-fill')).toBe(true);
        expect(searchElement.classList.contains('form-control-subtle')).toBe(false);
        expect(searchElement.classList.contains('form-control-ghost')).toBe(false);
        expect(debugInputElement.nativeElement.classList.contains('form-control-fill')).toBe(true);
    });

    it('should add ghost classes when thyAppearance is ghost', () => {
        basicTestComponent.thyAppearance = 'ghost';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('form-control-ghost')).toBe(true);
        expect(searchElement.classList.contains('form-control-subtle')).toBe(false);
        expect(debugInputElement.nativeElement.classList.contains('form-control-ghost')).toBe(true);
    });

    it('should prefer thyAppearance over deprecated thyTheme transparent', () => {
        basicTestComponent.thyTheme = 'transparent';
        basicTestComponent.thyAppearance = 'subtle';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('form-control-subtle')).toBe(true);
        expect(searchElement.classList.contains('form-control-ghost')).toBe(false);
    });

    it('should prefer thyShape over deprecated thyTheme ellipse', () => {
        basicTestComponent.thyTheme = 'ellipse';
        basicTestComponent.thyShape = 'rectangle';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('thy-input-search-ellipse')).toBe(false);
        expect(searchElement.classList.contains('form-control-fill')).toBe(true);
    });

    it('thyClear EventEmitter', fakeAsync(() => {
        basicTestComponent.searchText = 'New Text';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const closeIcon = debugSearchElement.nativeElement.querySelector('.input-append');
        expect(closeIcon).toBeTruthy();

        const afterClearSpy = vi.fn().mockName('after clear spy');
        debugSearchElement.componentInstance.thyClear.subscribe(() => {
            afterClearSpy();
        });

        closeIcon.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(afterClearSpy).toHaveBeenCalled();
    }));

    it('after clear input should focus', fakeAsync(() => {
        basicTestComponent.searchText = 'New Text';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const closeIcon = debugSearchElement.nativeElement.querySelector('.input-append');
        closeIcon.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const inputEle = debugSearchElement.nativeElement.querySelector('input');
        expect(inputEle === document.activeElement).toBeTruthy();
    }));

    it('focus and blur', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('form-control-active')).toBe(true);

        const debugInputInstance = fixture.debugElement.query(By.directive(ThyInputSearch)).componentInstance;
        debugInputInstance.focused.set(false);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.classList.contains('form-control-active')).toBe(false);
    }));

    it('disabled and dont support clear when disabled', fakeAsync(() => {
        basicTestComponent.disabled = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugSearchElement.componentInstance.disabled()).toBe(true);
        expect(searchElement.classList.contains('disabled')).toBe(true);

        basicTestComponent.searchText = 'New Text';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(searchElement.querySelector('.close')).toBeFalsy();
        expect(searchElement.classList.contains('thy-input-search-before-with-clear')).toBe(false);

        const afterClearSpy = vi.fn().mockName('after clear spy');
        debugSearchElement.componentInstance.thyClear.subscribe(() => {
            afterClearSpy();
        });
        const prependIcon = searchElement.querySelector('.input-prepend')!;
        dispatchMouseEvent(prependIcon, 'click');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(afterClearSpy).not.toHaveBeenCalled();
    }));

    it('thySize', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugSearchElement.nativeElement.children[1].classList.contains('form-control-sm')).toBe(true);
        basicTestComponent.thySize = 'lg';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugSearchElement.nativeElement.children[1].classList.contains('form-control-lg')).toBe(true);
        basicTestComponent.thySize = undefined;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugSearchElement.nativeElement.children[1].classList.contains('form-control-md')).toBe(true);
    });

    it('should call blur methods when blur', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const touchSpy = vi.spyOn(fixture.componentInstance.inputSearchComponent() as any, 'onTouchedFn').mockReturnValue(undefined);
        const trigger = fixture.debugElement.query(By.css('.input-search-control')).nativeElement;
        dispatchFakeEvent(trigger, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(touchSpy).toHaveBeenCalled();
    }));

    it('should be focused when focus', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        dispatchFakeEvent(searchElement, 'focus');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.componentInstance.inputSearchComponent().focused()).toBe(true);
    }));

    it('should call blur and call __onBlurValidation when input blur', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const onBlurValidationSpy = vi
            .spyOn(
                fixture.componentInstance.inputSearchComponent() as any,
                '__onBlurValidation'
            )
            .mockReturnValue(undefined);

        dispatchFakeEvent(fixture.componentInstance.inputSearchComponent().inputElement()?.nativeElement, 'focus');

        dispatchFakeEvent(fixture.componentInstance.inputSearchComponent().inputElement()?.nativeElement, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(onBlurValidationSpy).toHaveBeenCalledTimes(1);
    }));

    it('should call blur and not call __onBlurValidation when input-search blur and auto focus input', fakeAsync(() => {
        fixture.componentInstance.searchFocus = false;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const onBlurValidationSpy = vi
            .spyOn(
                fixture.componentInstance.inputSearchComponent() as unknown as {
                    __onBlurValidation: Function;
                } as any,
                '__onBlurValidation'
            )
            .mockReturnValue(undefined);

        const inputAutoFocusSpy = vi.spyOn(fixture.componentInstance.inputSearchComponent().inputElement()?.nativeElement, 'focus');

        const inputSearchTrigger = fixture.debugElement.query(By.css('.thy-input-search')).nativeElement;
        dispatchFakeEvent(inputSearchTrigger, 'focus');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputAutoFocusSpy).toHaveBeenCalled();

        const inputTrigger = fixture.debugElement.query(By.css('.input-search-control')).nativeElement;
        dispatchFakeEvent(inputTrigger, 'focus');
        expect(onBlurValidationSpy).not.toHaveBeenCalled();
    }));
});
