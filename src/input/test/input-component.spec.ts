import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ThyInput, ThyInputDirective } from 'ngx-tethys/input';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { ThyFormControlAppearance, ThyFormControlSize } from 'ngx-tethys/core';

@Component({
    selector: 'test-bed',
    template: `
        <thy-input
            [thyType]="thyType"
            thyLabelText="姓名"
            [thySize]="thySize"
            [thyAppearance]="thyAppearance"
            [thyAutofocus]="true"
            [readonly]="readonly"
            name="username"
            [(ngModel)]="value"
            thyPlaceholder="请输入您的姓名"
            (focus)="onFocus()"
            (blur)="onBlur()"
            [disabled]="disabled">
            <ng-template #prepend>前置模板</ng-template>
        </thy-input>
        <thy-input class="input2">
            <ng-template #prepend>前置模板</ng-template>
            <ng-template #append>后置模板</ng-template>
        </thy-input>
        <thy-input class="password" [(ngModel)]="passwordValue" thyType="password"> </thy-input>
    `,
    imports: [ThyInput, FormsModule]
})
class TestBedComponent {
    thySize: ThyFormControlSize | undefined = 'md';
    thyAppearance: ThyFormControlAppearance | undefined = 'outline';
    thyType: string | null | undefined = 'text';
    readonly = false;
    value = '';
    passwordValue = '12345';
    checkFocus = false;
    checkBlur = false;
    disabled = false;
    onFocus() {
        this.checkFocus = true;
    }

    onBlur() {
        this.checkBlur = true;
    }
}

describe('input component', () => {
    let fixture!: ComponentFixture<TestBedComponent>;
    let basicTestComponent!: TestBedComponent;
    let debugElement!: DebugElement;
    let debugContainerElement!: DebugElement;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });

        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(TestBedComponent);
        basicTestComponent = fixture.debugElement.componentInstance;
        debugElement = fixture.debugElement.query(By.directive(ThyInputDirective));
        debugContainerElement = fixture.debugElement.query(By.directive(ThyInput));
    });

    it('should use md by default', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.classList.contains('form-control-xs')).toBe(false);
        expect(debugElement.nativeElement.classList.contains('form-control-sm')).toBe(false);
        expect(debugElement.nativeElement.classList.contains('form-control-md')).toBe(true);
        expect(debugElement.nativeElement.classList.contains('form-control-lg')).toBe(false);
    });

    it('thySize xs', () => {
        basicTestComponent.thySize = 'xs';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.classList.contains('form-control-xs')).toBe(true);
    });

    it('thySize sm', () => {
        basicTestComponent.thySize = 'sm';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.classList.contains('form-control-sm')).toBe(true);
    });

    it('thySize md', () => {
        basicTestComponent.thySize = 'md';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.classList.contains('form-control-md')).toBe(true);
    });

    it('thySize lg', () => {
        basicTestComponent.thySize = 'lg';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.classList.contains('form-control-lg')).toBe(true);
    });

    it('should use md size when thySize is undefined', () => {
        basicTestComponent.thySize = undefined;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.classList.contains('form-control-md')).toBe(true);
    });

    it('should use outline appearance by default', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugContainerElement.nativeElement.classList.contains('form-control-subtle')).toBe(false);
        expect(debugContainerElement.nativeElement.classList.contains('form-control-ghost')).toBe(false);
        expect(debugElement.nativeElement.classList.contains('form-control-subtle')).toBe(false);
        expect(debugElement.nativeElement.classList.contains('form-control-ghost')).toBe(false);
    });

    it('should add form-control-subtle when thyAppearance is subtle', () => {
        basicTestComponent.thyAppearance = 'subtle';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugContainerElement.nativeElement.classList.contains('form-control-subtle')).toBe(true);
        expect(debugElement.nativeElement.classList.contains('form-control-subtle')).toBe(true);
        expect(debugContainerElement.nativeElement.classList.contains('form-control-ghost')).toBe(false);
    });

    it('should add form-control-fill when thyAppearance is fill', () => {
        basicTestComponent.thyAppearance = 'fill';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugContainerElement.nativeElement.classList.contains('form-control-fill')).toBe(true);
        expect(debugElement.nativeElement.classList.contains('form-control-fill')).toBe(true);
        expect(debugContainerElement.nativeElement.classList.contains('form-control-subtle')).toBe(false);
        expect(debugContainerElement.nativeElement.classList.contains('form-control-ghost')).toBe(false);
    });

    it('should add form-control-ghost when thyAppearance is ghost', () => {
        basicTestComponent.thyAppearance = 'ghost';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugContainerElement.nativeElement.classList.contains('form-control-ghost')).toBe(true);
        expect(debugElement.nativeElement.classList.contains('form-control-ghost')).toBe(true);
        expect(debugContainerElement.nativeElement.classList.contains('form-control-subtle')).toBe(false);
    });

    it('should use outline appearance when thyAppearance is undefined', () => {
        basicTestComponent.thyAppearance = undefined;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugContainerElement.nativeElement.classList.contains('form-control-subtle')).toBe(false);
        expect(debugContainerElement.nativeElement.classList.contains('form-control-ghost')).toBe(false);
    });

    it('placeholder', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.placeholder).toBe('请输入您的姓名');
    });

    it('prepend template', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.debugElement.query(By.css('.input2')).nativeElement.innerText.includes('前置模板')).toBeTruthy();
    });

    it('append template', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.debugElement.query(By.css('.input2')).nativeElement.innerText.includes('后置模板')).toBe(true);
    });

    it('should not set type by default', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const defaultInput = fixture.debugElement.query(By.css('.input2 input'));
        expect(defaultInput.nativeElement.getAttribute('type')).toBeNull();
    });

    it('should not set type when thyType is undefined', () => {
        basicTestComponent.thyType = undefined;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.getAttribute('type')).toBeNull();
    });

    it('should not set type when thyType is null', () => {
        basicTestComponent.thyType = null;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.getAttribute('type')).toBeNull();
    });

    it('thyType', () => {
        basicTestComponent.thyType = 'number';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.type).toBe('number');
        basicTestComponent.thyType = 'text';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.type).toBe('text');
    });

    it('thyLabelText', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugContainerElement.nativeElement.innerText.includes('姓名')).toBeTruthy();
    });

    it('readonly', () => {
        basicTestComponent.readonly = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugElement.nativeElement.readOnly).toBe(true);
    });

    it('disabled', fakeAsync(() => {
        basicTestComponent.disabled = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(debugContainerElement.attributes.class.includes('disabled')).toBe(true);
    }));

    it('password input', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const passwordInput = fixture.debugElement.query(By.css('.password'));
        const passwordAppend = passwordInput.nativeElement.querySelector('.input-password-icon');
        expect(passwordAppend.children[0].classList.contains('thy-icon-eye')).toBeTruthy();

        passwordAppend.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(passwordAppend.children[0].classList.contains('thy-icon-eye-invisible')).toBeTruthy();

        passwordAppend.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(passwordAppend.children[0].classList.contains('thy-icon-eye')).toBeTruthy();
    }));

    it('focus and blur ', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        const debugInputInstance = fixture.debugElement.query(By.directive(ThyInput)).componentInstance;

        debugInputInstance.onInputFocus();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(basicTestComponent.checkFocus).toBe(true);

        debugInputInstance.onInputBlur();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(basicTestComponent.checkBlur).toBe(true);
    }));
});
