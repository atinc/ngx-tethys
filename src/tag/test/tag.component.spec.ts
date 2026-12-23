import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { TestBed, waitForAsync, ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ThyTagAppearance, ThyTagColor, ThyTagShape, ThyTagModule } from 'ngx-tethys/tag';
import { ThyIconModule } from 'ngx-tethys/icon';
import { provideHttpClient, withXhr } from '@angular/common/http';

@Component({
    selector: 'thy-tag-basic-test',
    template: `
        <thy-tag id="default">Default Tag</thy-tag>
        <thy-tag id="color" [thyColor]="color">Tag 1</thy-tag>
        <thy-tag id="appearance" [thyColor]="color" [thyAppearance]="appearance">Tag 8</thy-tag>
        <thy-tag id="shape" [thyShape]="shape">Tag 3</thy-tag>
        <thy-tag id="icon"> <thy-icon class="text-primary" thyName="smile"></thy-icon>Tag 4 </thy-tag>
        <thy-tag id="size" [thySize]="size">Tag 5</thy-tag>
        <thy-tag id="custom" thyColor="#56abfb">Tag 6</thy-tag>
        <thy-tag id="hoverable" [thyHoverable]="hoverable">Tag 7</thy-tag>
    `,
    imports: [ThyTagModule, ThyIconModule]
})
export class ThyTagBasicTestComponent implements OnInit {
    size: string = 'md';
    color: ThyTagColor = 'default';
    appearance: ThyTagAppearance = 'fill';
    shape: ThyTagShape = 'rectangle';
    hoverable!: boolean;

    constructor() {}

    ngOnInit(): void {}
}

describe('thy-tag', () => {
    let fixture!: ComponentFixture<ThyTagBasicTestComponent>;
    beforeEach(waitForAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        }).compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyTagBasicTestComponent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    });

    it('should create default tag', () => {
        const tagDebugElement = fixture.debugElement.query(By.css('#default'));
        expect(tagDebugElement).toBeTruthy();
        const tagElement: HTMLElement = tagDebugElement.nativeElement;
        expect(tagElement.classList.contains('thy-tag')).toBeTruthy();
        expect(tagElement.classList.contains('thy-tag-default')).toBeTruthy();
        expect(tagElement.classList.contains('thy-tag-md')).toBeTruthy();
        expect(tagElement.textContent).toContain('Default Tag');
    });

    it('should create tag with theme colors', () => {
        const tagDebugElement = fixture.debugElement.query(By.css('#color'));
        const tagElement: HTMLElement = tagDebugElement.nativeElement;
        ['default', 'primary', 'success', 'warning', 'danger', 'info'].forEach(color => {
            fixture.componentInstance.color = color;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(tagElement.classList.contains(`thy-tag-${color}`)).toBeTruthy();
        });
    });

    it('should create tag with thyAppearance', () => {
        const tagDebugElement = fixture.debugElement.query(By.css('#appearance'));
        const tagElement: HTMLElement = tagDebugElement.nativeElement;
        fixture.componentInstance.color = 'primary';

        fixture.componentInstance.appearance = 'fill';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tagElement.classList.contains('thy-tag-primary')).toBe(true);
        expect(tagElement.classList.contains('thy-tag-outline')).toBe(false);

        fixture.componentInstance.appearance = 'outline';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tagElement.classList.contains('thy-tag-outline-primary')).toBe(true);
        expect(tagElement.classList.contains('thy-tag-outline')).toBe(true);

        fixture.componentInstance.appearance = 'subtle';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tagElement.classList.contains('thy-tag-subtle-primary')).toBe(true);
        expect(tagElement.classList.contains('thy-tag-outline')).toBe(false);

        fixture.componentInstance.color = '#56abfb';
        fixture.componentInstance.appearance = 'outline';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tagElement.style.borderColor === 'rgb(86, 171, 251)').toBe(true);

        fixture.componentInstance.appearance = 'subtle';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tagElement.style.backgroundColor === 'rgba(86, 171, 251, 0.1)').toBe(true);
    });

    it('should show icon with thy-icon', () => {
        const tagDebugElement = fixture.debugElement.query(By.css('#icon'));
        const tagElement: HTMLElement = tagDebugElement.nativeElement;
        const iconElement = tagElement.children[0];
        expect(iconElement).toBeTruthy();
        expect(iconElement.classList.contains('thy-icon-smile')).toBe(true);
    });

    it('should set size with thySize', () => {
        const tagDebugElement = fixture.debugElement.query(By.css('#size'));
        const tagElement: HTMLElement = tagDebugElement.nativeElement;
        ['sm', 'md', 'lg'].forEach(size => {
            fixture.componentInstance.size = size;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(tagElement.classList.contains(`thy-tag-${size}`)).toBe(true);
        });
    });

    it('should set shape with thyShape', () => {
        const tagDebugElement = fixture.debugElement.query(By.css('#shape'));
        const tagElement: HTMLElement = tagDebugElement.nativeElement;
        fixture.componentInstance.shape = 'ellipse';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tagElement.classList.contains(`thy-tag-ellipse`)).toBe(true);
    });

    it('should set shape with deprecated pill value', () => {
        const tagDebugElement = fixture.debugElement.query(By.css('#shape'));
        const tagElement: HTMLElement = tagDebugElement.nativeElement;
        fixture.componentInstance.shape = 'pill';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tagElement.classList.contains(`thy-tag-ellipse`)).toBe(true);
    });

    it('should set color with custom color value', () => {
        const tagDebugElement = fixture.debugElement.query(By.css('#custom'));
        const tagElement: HTMLElement = tagDebugElement.nativeElement;
        expect(tagElement.style.backgroundColor === 'rgb(86, 171, 251)').toBe(true);
    });

    it('should set hover with thyHoverable', () => {
        const tagDebugElement = fixture.debugElement.query(By.css('#hoverable'));
        const tagElement: HTMLElement = tagDebugElement.nativeElement;
        fixture.componentInstance.hoverable = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tagElement.classList.contains(`thy-tag-hover`)).toBe(true);
    });

    it('should work when thyColor switch between custom color and theme color', () => {
        const tagElement: HTMLElement = fixture.debugElement.query(By.css('#color')).nativeElement;

        fixture.componentInstance.color = 'primary';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tagElement.classList.contains(`thy-tag-primary`)).toBe(true);

        fixture.componentInstance.color = 'rgb(86, 171, 251)';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tagElement.classList.contains(`thy-tag-primary`)).toBe(false);
        expect(tagElement.style.backgroundColor).toBe('rgb(86, 171, 251)');

        fixture.componentInstance.color = 'primary';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tagElement.classList.contains(`thy-tag-primary`)).toBe(true);
        expect(tagElement.style.backgroundColor === 'rgb(86, 171, 251)').toBe(false);
    });
});
