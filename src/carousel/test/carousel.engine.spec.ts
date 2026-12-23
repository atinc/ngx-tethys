import { Component, DebugElement, OnInit, viewChild, ChangeDetectorRef } from '@angular/core';
import { ThyCarousel, ThyCarouselEffect, ThyCarouselItemDirective, ThyCarouselModule } from 'ngx-tethys/carousel';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { mouseSwipe, windowResize } from './carousel-events';
import { provideHttpClient, withXhr } from '@angular/common/http';

@Component({
    selector: 'thy-carousel-engine',
    template: `
        <div>
            <thy-carousel [thyEffect]="effect">
                @for (index of array; track index) {
                    <div thyCarouselItem class="custom-class">
                        <h3>{{ index }}</h3>
                    </div>
                }
            </thy-carousel>
        </div>
    `,
    imports: [ThyCarouselModule]
})
class ThyTestCarouselEngineComponent implements OnInit {
    readonly thyCarouselComponent = viewChild.required(ThyCarousel);
    constructor() {}

    array: string[] = [];

    effect: ThyCarouselEffect = 'slide';

    ngOnInit(): void {
        for (let i = 0; i < 8; i++) {
            this.array.push(`Slide ${i}`);
        }
    }
}

describe(`carousel`, () => {
    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });
        TestBed.compileComponents();
    }));
    describe(`engine`, () => {
        let fixture!: ComponentFixture<ThyTestCarouselEngineComponent>;
        let basicTestComponent!: ThyTestCarouselEngineComponent;
        let carouselWrapper!: DebugElement;
        let carouselContents!: DebugElement[];
        const drag = () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const thyCarouselComponent = basicTestComponent.thyCarouselComponent();
            mouseSwipe(thyCarouselComponent, 500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(1000);
            expect(carouselContents[1].nativeElement.classList).toContain('thy-carousel-item-active');
            mouseSwipe(thyCarouselComponent, 100, 1000, fixture);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(2000);
            expect(carouselContents[1].nativeElement.classList).toContain('thy-carousel-item-active');
        };
        const horizontalStructure = () => {
            const thyCarouselComponent = basicTestComponent.thyCarouselComponent();
            mouseSwipe(thyCarouselComponent, 500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(1000);
            expect(carouselContents[1].nativeElement.classList).toContain('thy-carousel-item-active');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const wrapperEl = carouselWrapper.nativeElement.querySelector('.thy-carousel-wrapper') as HTMLElement;
            const { width } = wrapperEl.getBoundingClientRect();
            expect(wrapperEl.style.transform).toBe(`translate3d(${-width}px, 0px, 0px)`);
            mouseSwipe(thyCarouselComponent, 500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(1000);
            expect(carouselContents[2].nativeElement.classList).toContain('thy-carousel-item-active');
            expect(wrapperEl.style.transform).toBe(`translate3d(${-width * 2}px, 0px, 0px)`);
            windowResize();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(1000);
            const newWidth = wrapperEl.getBoundingClientRect().width;
            expect(wrapperEl.style.transform).toBe(`translate3d(${-newWidth * 2}px, 0px, 0px)`);
        };
        const centralizedStructure = () => {
            mouseSwipe(basicTestComponent.thyCarouselComponent(), 500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(1000);
            expect(carouselContents[1].nativeElement.classList).toContain('thy-carousel-item-active');
            const wrapperEl = carouselWrapper.nativeElement.querySelector('.thy-carousel-wrapper') as HTMLElement;
            expect(wrapperEl.style.transform).toBe(`translate3d(0px, 0px, 0px)`);
            windowResize();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(1000);
            expect(wrapperEl.style.transform).toBe(`translate3d(0px, 0px, 0px)`);
        };
        beforeEach(() => {
            fixture = TestBed.createComponent(ThyTestCarouselEngineComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            basicTestComponent = fixture.debugElement.componentInstance;
            carouselWrapper = fixture.debugElement.query(By.directive(ThyCarousel));
            carouselContents = fixture.debugElement.queryAll(By.directive(ThyCarouselItemDirective));
        });

        describe(`slide`, () => {
            it(`should drag work`, fakeAsync(() => {
                drag();
            }));

            it('should trigger slide when window is resized', fakeAsync(() => {
                horizontalStructure();
            }));
        });
        describe(`noop`, () => {
            beforeEach(() => {
                basicTestComponent.effect = 'noop';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
            });

            it(`should drag work`, fakeAsync(() => {
                drag();
            }));

            it('should trigger slide when window is resized', fakeAsync(() => {
                horizontalStructure();
            }));
        });
        describe(`fade`, () => {
            beforeEach(() => {
                basicTestComponent.effect = 'fade';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
            });

            it(`should drag work`, fakeAsync(() => {
                drag();
            }));

            it(`should trigger slide when window is resized`, fakeAsync(() => {
                centralizedStructure();
            }));
        });
    });
});
