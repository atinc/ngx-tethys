import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ThySwitch, ThySwitchModule } from 'ngx-tethys/switch';
import { SafeAny } from 'ngx-tethys/types';

@Component({
    selector: 'thy-switch-test',
    template: `<thy-switch
            [thySize]="size"
            [thyColor]="color"
            [thyDisabled]="isDisabled"
            [(ngModel)]="isChecked"
            [thyLoading]="isLoading"></thy-switch>
        <thy-switch disabled [(ngModel)]="isChecked"></thy-switch>
        <thy-switch [thyType]="type" [(ngModel)]="isChecked"></thy-switch>`,
    imports: [ThySwitchModule, FormsModule]
})
class SwitchTestComponent {
    size = ``;
    color = ``;
    type = ``;
    isDisabled!: boolean;
    isChecked!: boolean;
    isLoading!: boolean;
}

describe('switch component', () => {
    let fixture!: ComponentFixture<SwitchTestComponent>;
    let testComponent!: SwitchTestComponent;
    let switchDebugComponent!: DebugElement;
    let switchElement!: HTMLElement;
    let labelNode!: SafeAny;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        TestBed.compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(SwitchTestComponent);
        testComponent = fixture.debugElement.componentInstance;
        switchDebugComponent = fixture.debugElement.query(By.directive(ThySwitch));
        switchElement = switchDebugComponent.nativeElement;
        labelNode = switchElement.children[0];
    });

    it('should creat', () => {
        expect(fixture).toBeTruthy();
        expect(switchDebugComponent).toBeTruthy();
        expect(switchElement).toBeTruthy();
    });

    it('should create correct DOM structure', () => {
        expect(switchElement.children.length).toEqual(1);
        expect(labelNode.nodeName).toEqual('LABEL');
        expect(labelNode.nodeType).toEqual(1);
        expect(labelNode.className).toEqual('thy-switch');
        expect(labelNode.childElementCount).toEqual(3);

        const inputNode = labelNode.childNodes[0];
        expect(inputNode.nodeName).toEqual('INPUT');
        expect(inputNode.nodeType).toEqual(1);
        expect(inputNode.classList.contains('thy-switch-input')).toBe(true);

        const typeNode = inputNode.attributes['type'];
        expect(typeNode.nodeName).toEqual('type');
        expect(typeNode.nodeType).toEqual(2);
        expect(typeNode.nodeValue).toEqual('checkbox');

        const spanNode1 = labelNode.childNodes[1];
        expect(spanNode1.nodeName).toEqual('SPAN');
        expect(spanNode1.nodeType).toEqual(1);
        expect(spanNode1.classList.contains('thy-switch-label')).toBe(true);

        const spanNode2 = labelNode.childNodes[2];
        expect(spanNode2.nodeName).toEqual('SPAN');
        expect(spanNode2.nodeType).toEqual(1);
        expect(spanNode2.classList.contains('thy-switch-handle')).toBe(true);
    });

    it('should have correct class when it has size', () => {
        const sizes: string[] = ['xs', 'sm'];
        sizes.forEach((size: string) => {
            testComponent.size = size;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(labelNode.classList.contains(`thy-switch-${size}`)).toBe(true);
        });
    });

    it('should have correct class when it has color', () => {
        const colors: string[] = ['primary', 'info', 'warning', 'danger'];
        colors.forEach((color: string) => {
            testComponent.color = color;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(labelNode.classList.contains(`thy-switch-${color}`)).toBe(true);
        });
    });

    it('should fallback to primary when color is unsupported', () => {
        testComponent.color = 'unknown';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(labelNode.classList.contains('thy-switch-primary')).toBe(true);
    });

    it('should still work with deprecated thyType', () => {
        const types: string[] = ['primary', 'info', 'warning', 'danger'];
        const deprecatedSwitch = fixture.debugElement.queryAll(By.directive(ThySwitch))[2];
        const deprecatedLabel = deprecatedSwitch.nativeElement.children[0];
        types.forEach((type: string) => {
            testComponent.type = type;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(deprecatedLabel.classList.contains(`thy-switch-${type}`)).toBe(true);
        });
    });

    it('should have correct class when it‘s isDisabled has changed', () => {
        const disables: boolean[] = [false, true];
        disables.forEach((disable: boolean) => {
            testComponent.isDisabled = disable;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(labelNode.classList.contains('thy-switch-disabled')).toBe(disable);
        });
        testComponent.isDisabled = true;
        const label = labelNode.querySelector('.thy-switch-label');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(label.getAttribute('tabindex')).toBe('-1');
        testComponent.isDisabled = false;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(label.getAttribute('tabindex')).toBe('0');
    });

    it('should have correct class when set disabled attribute', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const disabledSwitch = fixture.debugElement.queryAll(By.directive(ThySwitch))[1];
        const disabledSwitchElement = disabledSwitch.nativeElement;
        labelNode = disabledSwitchElement.children[0];
        expect(labelNode.classList.contains('thy-switch-disabled')).toBeTruthy();
    }));

    it('should loading work', () => {
        expect(switchDebugComponent.query(By.css('.thy-switch-loading'))).toBeFalsy();

        testComponent.isLoading = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(switchDebugComponent.query(By.css('.thy-switch-loading'))).toBeTruthy();
        expect(labelNode.classList.contains('thy-switch-disabled')).toBeTruthy();

        testComponent.isLoading = false;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(switchDebugComponent.query(By.css('.thy-switch-loading'))).toBeFalsy();
        expect(labelNode.classList.contains('thy-switch-disabled')).toBeFalsy();
    });
});
