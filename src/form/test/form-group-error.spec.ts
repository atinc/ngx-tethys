import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { ThyFormDirective, ThyFormGroupError, ThyFormLayout, ThyFormModule } from 'ngx-tethys/form';
import { provideHttpClient, withXhr } from '@angular/common/http';

@Component({
    selector: 'thy-test-form-group-error-basic',
    template: ` <thy-form-group-error [thyErrors]="errors" [thyShowFirst]="showFirst"> </thy-form-group-error> `,
    imports: [ThyFormModule, FormsModule]
})
export class TestFormGroupErrorBasicComponent {
    align = '';

    errors: string[] | null = ['first error', 'second error'];

    showFirst = true;
}

describe('form-group-error', () => {
    let fixture!: ComponentFixture<TestFormGroupErrorBasicComponent>;
    let formGroupFooterComponent!: TestFormGroupErrorBasicComponent;
    let debugElement!: DebugElement;
    let thyFormDirective: {
        isHorizontal: boolean;
    };

    describe('isHorizontal', () => {
        beforeEach(fakeAsync(() => {
            TestBed.configureTestingModule({
                providers: [
                    provideHttpClient(withXhr()),
                    {
                        provide: ThyFormDirective,
                        useValue: {
                            isHorizontal: true,
                            validator: {
                                errors: ['parent error message']
                            }
                        }
                    }
                ]
            });

            TestBed.compileComponents();
        }));

        beforeEach(() => {
            fixture = TestBed.createComponent(TestFormGroupErrorBasicComponent);
            formGroupFooterComponent = fixture.debugElement.componentInstance;
            debugElement = fixture.debugElement.query(By.directive(ThyFormGroupError));
            thyFormDirective = TestBed.inject(ThyFormDirective);
        });

        it('should create form group error success', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const formGroupErrorElement: HTMLElement = debugElement.nativeElement;
            expect(formGroupErrorElement.classList.contains('row')).toBeTruthy();
            expect(formGroupErrorElement.classList.contains('form-group')).toBeTruthy();
            expect(formGroupErrorElement.children[0].classList.contains('col-sm-10')).toBe(true);
            expect(formGroupErrorElement.children[0].classList.contains('offset-sm-2')).toBe(true);
            expect(formGroupErrorElement.children[0].classList.contains('col-form-control')).toBe(true);
            expect(formGroupErrorElement.textContent).toEqual(`first error`);
        });

        it('should show parent errors', () => {
            fixture.componentInstance.errors = null;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const formGroupErrorElement: HTMLElement = debugElement.nativeElement;
            expect(formGroupErrorElement.textContent).toEqual(`parent error message`);
        });

        it('should show all errors', () => {
            fixture.componentInstance.showFirst = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const formGroupErrorElement: HTMLElement = debugElement.nativeElement;
            expect(formGroupErrorElement.textContent).toContain(`first error`);
            expect(formGroupErrorElement.textContent).toContain(`second error`);
        });
    });

    describe('vertical', () => {
        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [
                    provideHttpClient(withXhr()),
                    {
                        provide: ThyFormDirective,
                        useValue: {
                            isHorizontal: false
                        }
                    }
                ]
            });

            TestBed.compileComponents();
        });

        beforeEach(() => {
            fixture = TestBed.createComponent(TestFormGroupErrorBasicComponent);
            formGroupFooterComponent = fixture.debugElement.componentInstance;
            debugElement = fixture.debugElement.query(By.directive(ThyFormGroupError));
            thyFormDirective = TestBed.inject(ThyFormDirective);
        });

        it('should create form error success', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const formGroupErrorElement: HTMLElement = debugElement.nativeElement;
            expect(formGroupErrorElement.classList.contains('form-group')).toBeTruthy();
            expect(formGroupErrorElement.classList.contains('row')).toBeFalsy();
            expect(formGroupErrorElement.children[0].classList.contains('col-sm-10')).toBe(false);
            expect(formGroupErrorElement.children[0].classList.contains('offset-sm-2')).toBe(false);
            expect(formGroupErrorElement.children[0].classList.contains('col-form-control')).toBe(false);
            expect(formGroupErrorElement.textContent).toEqual(`first error`);
        });
    });
});


@Component({
    selector: 'thy-test-form-group-error-layout-sync',
    template: `
        <form thyForm name="formErrorLayoutForm" [thyLayout]="layout">
            <thy-form-group-error></thy-form-group-error>
        </form>
    `,
    imports: [ThyFormModule, FormsModule]
})
export class FormGroupErrorLayoutSyncComponent {
    layout: ThyFormLayout = 'horizontal';
}

describe('form-group-error layout and validator sync', () => {
    let fixture!: ComponentFixture<FormGroupErrorLayoutSyncComponent>;
    let errorElement!: HTMLElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [ThyFormModule],
            providers: [provideHttpClient(withXhr())]
        }).compileComponents();

        fixture = TestBed.createComponent(FormGroupErrorLayoutSyncComponent);
        fixture.detectChanges();
        errorElement = fixture.debugElement.query(By.directive(ThyFormGroupError)).nativeElement as HTMLElement;
    });

    it('should update row and column classes when parent form layout changes', () => {
        expect(errorElement.classList.contains('row')).toBe(true);
        expect(errorElement.children[0].classList.contains('col-sm-10')).toBe(true);

        fixture.componentInstance.layout = 'vertical';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(errorElement.classList.contains('row')).toBe(false);
        expect(errorElement.children[0].classList.contains('col-sm-10')).toBe(false);
    });

    it('should render errors added to parent validator', () => {
        const formDirective = fixture.debugElement.query(By.directive(ThyFormDirective)).injector.get(ThyFormDirective);

        formDirective.validator.addError('this is new error message');
        fixture.detectChanges();

        expect(errorElement.textContent).toContain('this is new error message');
        expect(errorElement.classList.contains('form-group')).toBe(true);
    });
});
