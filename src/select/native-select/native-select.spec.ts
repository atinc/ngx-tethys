import { ThyNativeSelect, ThySelectModule } from 'ngx-tethys/select';
import { Component, DebugElement, Sanitizer, SecurityContext, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { dispatchFakeEvent } from 'ngx-tethys/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { ThyFormControlAppearance } from 'ngx-tethys/core';

@Component({
    selector: 'app-basic-select-demo',
    template: `
        <thy-native-select
            [thySize]="size"
            [thyAppearance]="appearance"
            [disabled]="disabled"
            [(ngModel)]="value"
            (ngModelChange)="change($event)"
            [thyAllowClear]="allowClear">
            <option value="">请选择</option>
            <option value="option1">选项1</option>
            <option value="option2">选项2</option>
        </thy-native-select>
    `,
    imports: [ThySelectModule, FormsModule]
})
class BasicNativeSelectComponent {
    readonly selectComponent = viewChild<ThyNativeSelect>(ThyNativeSelect);

    value = '';
    allowClear = false;
    size = 'md';
    appearance: ThyFormControlAppearance = 'outline';
    disabled = true;
    change(_event?: unknown): void {}
}

describe(`select`, () => {
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(withXhr()),
                {
                    provide: Sanitizer,
                    useValue: {
                        sanitize: (context: SecurityContext, html: string) => html
                    }
                }
            ]
        }).compileComponents();

        // inject([ThyIconRegistry], (iconRegistry: ThyIconRegistry) => {
        //     iconRegistry.addSvgIconLiteral(
        //         'angle-down',
        //         `<svg viewBox="0 0 16 16" id="angle-down" xmlns="http://www.w3.org/2000/svg">
        //             <path d="M7.978 11.997l-.005.006L2.3 6.33l.83-.831 4.848 4.848L12.826 5.5l.83.83-5.673 5.673-.005-.006z"/>
        //         </svg>`
        //     );
        // })();
    });

    describe(`basic`, () => {
        let fixture!: ComponentFixture<BasicNativeSelectComponent>;
        let testComponent!: BasicNativeSelectComponent;
        let debugComponent!: DebugElement;
        let selectElement!: any;
        let selectElementChildren!: any[];

        beforeEach(() => {
            fixture = TestBed.createComponent(BasicNativeSelectComponent);
            testComponent = fixture.debugElement.componentInstance;
            debugComponent = fixture.debugElement.query(By.directive(ThyNativeSelect));
            selectElement = debugComponent.nativeElement;
            selectElementChildren = selectElement.children;
        });

        it('should create', () => {
            expect(fixture).toBeTruthy();
            expect(debugComponent).toBeTruthy();
            expect(selectElement).toBeTruthy();
        });

        it('should create correct DOM structure', fakeAsync(() => {
            expect(debugComponent.name).toEqual('thy-native-select');
            expect(selectElementChildren.length).toEqual(2);
            expect(selectElementChildren[0].nodeName).toEqual('SELECT');
            expect(selectElementChildren[0].nodeType).toEqual(1);
            expect(selectElementChildren[0].parentNode.nodeName).toEqual('THY-NATIVE-SELECT');
            expect(selectElementChildren[0].nextElementSibling.nodeName).toEqual('THY-ICON');
            expect(selectElementChildren[0].attributes[0].nodeName).toEqual('thyinput');
            expect(selectElementChildren[0].attributes[0].nodeType).toEqual(2);
            expect(selectElementChildren[1].nodeName).toEqual('THY-ICON');
            expect(selectElementChildren[1].nodeType).toEqual(1);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(selectElementChildren[1].classList.value.includes('thy-icon-angle-down')).toBe(true);
        }));

        it('should use outline appearance by default', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const select = selectElementChildren[0] as HTMLElement;
            expect(select.classList.contains('form-control-subtle')).toBe(false);
            expect(select.classList.contains('form-control-ghost')).toBe(false);
        });

        it('should add form-control-subtle when thyAppearance is subtle', () => {
            testComponent.appearance = 'subtle';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const select = selectElementChildren[0] as HTMLElement;
            expect(select.classList.contains('form-control-subtle')).toBe(true);
            expect(select.classList.contains('form-control-ghost')).toBe(false);
        });

        it('should add form-control-ghost when thyAppearance is ghost', () => {
            testComponent.appearance = 'ghost';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const select = selectElementChildren[0] as HTMLElement;
            expect(select.classList.contains('form-control-ghost')).toBe(true);
            expect(select.classList.contains('form-control-subtle')).toBe(false);
        });

        it('should has correct size', () => {
            const sizes = ['xs', 'sm', 'md', 'lg'];
            testComponent.size = 'md';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            sizes.forEach(size => {
                expect(selectElementChildren[0].classList.value.includes(`form-control-${size}`)).toBe(size === 'md');
            });
            sizes.forEach(size => {
                testComponent.size = size;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(selectElementChildren[0].classList.value.includes(`form-control-${size}`)).toBe(true);
            });
        });

        it('thyAllowClear', () => {
            testComponent.allowClear = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(selectElementChildren[0].classList.value.includes('thy-select-selection-allow-clear')).toBe(true);
            testComponent.allowClear = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(selectElementChildren[0].classList.value.includes('thy-select-selection-allow-clear')).toBe(false);
        });

        it('should exist remove btn when allowClear is true and value is not null', fakeAsync(() => {
            fixture.componentInstance.allowClear = true;
            fixture.componentInstance.value = '有值了';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const removeBtn = debugComponent.nativeElement.querySelector('.thy-select-remove');
            const removeIcon = debugComponent.nativeElement.querySelector('.remove-link-icon');
            expect(removeBtn).toBeTruthy();
            expect(removeIcon).toBeTruthy();

            expect(removeBtn.nodeName).toEqual('A');
            expect(removeIcon.nodeName).toEqual('THY-ICON');
            expect(removeIcon.attributes['thyname'].nodeType).toEqual(2);
            expect(removeIcon.attributes['thyname'].nodeValue).toEqual('close-circle-bold-fill');
            expect(removeIcon.attributes['class'].nodeType).toEqual(2);
            expect(removeIcon.attributes['class'].nodeValue).toContain('thy-icon remove-link-icon thy-icon-close-circle-bold-fill');
        }));

        it('show clear value when click remove btn', fakeAsync(() => {
            const spy = vi.spyOn(fixture.componentInstance, 'change').mockReturnValue(undefined);
            fixture.componentInstance.allowClear = true;
            fixture.componentInstance.value = '有值了';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(debugComponent.componentInstance.innerValue()).toBe('有值了');
            const removeBtn = debugComponent.nativeElement.querySelector('.thy-select-remove');
            expect(removeBtn).toBeTruthy();

            removeBtn.click();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(debugComponent.componentInstance.innerValue()).toBe('');
            expect(spy).toHaveBeenCalled();
        }));

        it('should work when disabled is changed', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const selectNativeElement = fixture.debugElement.query(By.css('select')).nativeElement;
            const component = debugComponent.componentInstance;
            const changeSpy = vi.spyOn(testComponent, 'change').mockReturnValue(undefined);

            expect(component.disabled()).toBe(false);
            expect(selectNativeElement.disabled).toBe(false);
            selectNativeElement.value = 'option1';
            dispatchFakeEvent(selectNativeElement, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            expect(testComponent.value).toBe('option1');
            expect(changeSpy).toHaveBeenCalled();

            component.setDisabledState(true);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            expect(selectNativeElement.disabled).toBe(true);
            changeSpy.mockClear();
            const previousValue = testComponent.value;
            selectNativeElement.click();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            expect(testComponent.value).toBe(previousValue);
            expect(changeSpy).not.toHaveBeenCalled();
        }));

        it('should call blur methods when blur', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const touchSpy = vi.spyOn(fixture.componentInstance.selectComponent() as any, 'onTouchedFn').mockReturnValue(undefined);
            const blurSpy = vi.spyOn(fixture.componentInstance.selectComponent(), 'onBlur');
            const trigger = fixture.debugElement.query(By.css('select')).nativeElement;
            dispatchFakeEvent(trigger, 'blur');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(touchSpy).toHaveBeenCalled();
            expect(blurSpy).toHaveBeenCalled();
        }));

        it('should call blur and not call onTouchFn when blur', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const blurSpy = vi.spyOn(fixture.componentInstance.selectComponent() as any, 'onTouchedFn').mockReturnValue(undefined);
            const trigger = fixture.debugElement.query(By.css('select')).nativeElement;
            fixture.componentInstance.selectComponent().onBlur({ relatedTarget: trigger } as FocusEvent);

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(blurSpy).not.toHaveBeenCalled();
        }));

        it('should call onFocus methods when focus', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const focusSpy = vi.spyOn(fixture.componentInstance.selectComponent(), 'onFocus');

            dispatchFakeEvent(selectElement, 'focus');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(focusSpy).toHaveBeenCalled();
        }));
    });
});
