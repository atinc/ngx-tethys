import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
    COMPONENT_CLASS_NAME,
    DEFAULT_COLOR_NAME,
    DEFAULT_SHAPE_NAME,
    DEFAULT_SIZE_NAME,
    DEFAULT_THEME_NAME,
    ThyDot,
    ThyDotAppearance,
    ThyDotColor,
    ThyDotShape,
    ThyDotSize,
    ThyThemeType
} from 'ngx-tethys/dot';

describe('ThyDot', () => {
    let fixture!: ComponentFixture<ThyDemoDotComponent>;
    let basicTestComponent!: ThyDemoDotComponent;
    let dotComponent!: DebugElement;

    const colors = ['primary', 'info', 'danger', 'warning', 'success'];
    const sizes = ['xs', 'sm', 'md', 'lg', 'xlg'];
    const shapes = ['square', 'circle'];
    const themes = ['outline', 'fill'];

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({});

        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyDemoDotComponent);
        basicTestComponent = fixture.debugElement.componentInstance;
        dotComponent = fixture.debugElement.query(By.directive(ThyDot));
    });

    const getRandomAttributes = <T extends string>(list: string[]): T => {
        const index = Math.floor(Math.random() * list.length);
        return list[index] as T;
    };

    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    it('should have default class when all attribute is none', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(dotComponent.nativeElement.classList.contains(COMPONENT_CLASS_NAME)).toBe(true);
        expect(dotComponent.nativeElement.classList.contains(`dot-color-${DEFAULT_COLOR_NAME}`)).toBe(true);
        expect(dotComponent.nativeElement.classList.contains(`dot-size-${DEFAULT_SIZE_NAME}`)).toBe(true);
        expect(dotComponent.nativeElement.classList.contains(`dot-shape-${DEFAULT_SHAPE_NAME}`)).toBe(true);
        expect(dotComponent.nativeElement.classList.contains(`dot-theme-${DEFAULT_THEME_NAME}`)).toBe(true);
    });

    it('should have correct class', () => {
        const randomColor = getRandomAttributes<ThyDotColor>(colors);
        const randomSize = getRandomAttributes<ThyDotSize>(sizes);
        const randomShape = getRandomAttributes<ThyDotShape>(shapes);
        const randomAppearance = getRandomAttributes<ThyDotAppearance>(themes);
        basicTestComponent.thyColor = randomColor;
        basicTestComponent.thyShape = randomShape;
        basicTestComponent.thySize = randomSize;
        basicTestComponent.thyAppearance = randomAppearance;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(dotComponent.nativeElement.classList.contains(COMPONENT_CLASS_NAME)).toBe(true);
        expect(dotComponent.nativeElement.classList.contains(`dot-color-${randomColor}`)).toBe(true);
        expect(dotComponent.nativeElement.classList.contains(`dot-size-${randomSize}`)).toBe(true);
        expect(dotComponent.nativeElement.classList.contains(`dot-shape-${randomShape}`)).toBe(true);
        expect(dotComponent.nativeElement.classList.contains(`dot-theme-${randomAppearance}`)).toBe(true);
    });

    it('should have correct class when deprecated thyTheme is set', () => {
        basicTestComponent.thyTheme = 'outline';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(dotComponent.nativeElement.classList.contains('dot-theme-outline')).toBe(true);
    });

    it('should prefer thyAppearance over deprecated thyTheme', () => {
        basicTestComponent.thyAppearance = 'fill';
        basicTestComponent.thyTheme = 'outline';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(dotComponent.nativeElement.classList.contains('dot-theme-fill')).toBe(true);
        expect(dotComponent.nativeElement.classList.contains('dot-theme-outline')).toBe(false);
    });
    it('should have color style when use custom color', () => {
        const randomColor = getRandomColor();
        basicTestComponent.thyColor = randomColor;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(dotComponent.nativeElement.classList.contains(COMPONENT_CLASS_NAME)).toBe(true);
        expect(dotComponent.nativeElement.style.borderColor).toBeDefined();
    });

    it('should remove inline border color when switch from custom color to theme color', () => {
        const randomColor = getRandomColor();
        basicTestComponent.thyColor = randomColor;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(dotComponent.nativeElement.style.borderColor).toBeTruthy();

        basicTestComponent.thyColor = 'primary';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(dotComponent.nativeElement.style.borderColor).toBe('');
        expect(dotComponent.nativeElement.classList.contains('dot-color-primary')).toBe(true);
    });
});

@Component({
    selector: 'thy-demo-dot-basic',
    template: `
        <span
            thy-dot
            [thyColor]="thyColor"
            [thySize]="thySize"
            [thyAppearance]="thyAppearance"
            [thyTheme]="thyTheme"
            [thyShape]="thyShape"></span>
    `,
    imports: [ThyDot]
})
class ThyDemoDotComponent {
    thyColor!: ThyDotColor;
    thySize!: ThyDotSize;
    thyAppearance!: ThyDotAppearance;

    thyTheme!: ThyThemeType;
    thyShape!: ThyDotShape;
    remove() {
        console.log('remove success');
    }
}
