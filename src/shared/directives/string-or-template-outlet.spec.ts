import { Component, DebugElement, TemplateRef, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ThyStringOrTemplateOutletDirective } from 'ngx-tethys/shared';

@Component({
    template: `
        TargetText
        <ng-container *thyStringOrTemplateOutlet="stringTemplateOutlet; context: context"></ng-container>
        <ng-template #stringTpl let-data>The data is {{ data }}</ng-template>
        <ng-template #emptyTpl>Empty Template</ng-template>
        <ng-template #dataTimeTpl let-data let-time="time">The data is {{ data }}, The time is {{ time }}</ng-template>
    `,
    imports: [ThyStringOrTemplateOutletDirective]
})
class ThyStringOrTemplateOutletTestComponent {
    readonly stringTpl = viewChild.required<TemplateRef<any>>('stringTpl');
    readonly emptyTpl = viewChild.required<TemplateRef<any>>('emptyTpl');
    readonly dataTimeTpl = viewChild.required<TemplateRef<any>>('dataTimeTpl');
    readonly thyStringOrTemplateOutletDirective = viewChild.required(ThyStringOrTemplateOutletDirective);
    stringTemplateOutlet: TemplateRef<any> | string | null = null;
    context: any = { $implicit: '' };
}

describe('string or template outlet directive', () => {
    let fixture!: ComponentFixture<ThyStringOrTemplateOutletTestComponent>;
    let component!: ThyStringOrTemplateOutletTestComponent;
    let debugElement!: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        TestBed.compileComponents();

        fixture = TestBed.createComponent(ThyStringOrTemplateOutletTestComponent);
        component = fixture.debugElement.componentInstance;
        debugElement = fixture.debugElement.query(By.directive(ThyStringOrTemplateOutletDirective));
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    });

    it(`should created`, () => {
        expect(fixture).toBeTruthy();
        expect(fixture.nativeElement.innerText).toBeTruthy();
    });
    it('should work when switch between null and string', () => {
        component.stringTemplateOutlet = 'String Testing';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText String Testing');
        component.stringTemplateOutlet = null;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText');
    });
    it('should work when switch between null and template', () => {
        component.stringTemplateOutlet = component.stringTpl();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText The data is');
        component.stringTemplateOutlet = null;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText');
    });
    it('should work when switch between string', () => {
        component.stringTemplateOutlet = 'String Testing';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText String Testing');
        component.stringTemplateOutlet = 'String String';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText String String');
    });
    it('should work when switch between string and template', () => {
        component.stringTemplateOutlet = 'String Testing';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText String Testing');
        component.stringTemplateOutlet = component.stringTpl();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText The data is');
        component.stringTemplateOutlet = 'String Testing';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText String Testing');
    });
    it('should work when switch between template', () => {
        component.stringTemplateOutlet = component.stringTpl();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText The data is');
        component.stringTemplateOutlet = component.emptyTpl();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText Empty Template');
    });

    it('should work when context shape change', () => {
        component.stringTemplateOutlet = component.dataTimeTpl();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText The data is , The time is');
        component.context = { $implicit: 'data', time: 'time' };
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText The data is data, The time is time');
    });
    it('should work when context implicit change', () => {
        component.stringTemplateOutlet = component.stringTpl();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText The data is');
        component.context = { $implicit: 'data' };
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.innerText).toBe('TargetText The data is data');
    });
});
