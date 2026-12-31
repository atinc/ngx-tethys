import { Component, DebugElement, OnInit, TemplateRef, ViewEncapsulation, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { dispatchFakeEvent } from 'ngx-tethys/testing';
import { ThyScrollService } from 'ngx-tethys/core';
import { getOffset } from 'ngx-tethys/util';
import { ThyAnchorModule, ThyAnchor, ThyAnchorLink } from 'ngx-tethys/anchor';

describe('thy-anchor', () => {
    describe('default', () => {
        let fixture!: ComponentFixture<TestAnchorComponent>;
        let debugElement!: DebugElement;
        let component!: ThyAnchor;
        let scrollService!: ThyScrollService;
        const id = 'components-anchor-demo-basic';

        beforeEach(() => {
            TestBed.configureTestingModule({}).compileComponents();

            fixture = TestBed.createComponent(TestAnchorComponent);
            component = fixture.componentInstance.thyAnchorComponent();
            debugElement = fixture.debugElement;
            scrollService = TestBed.inject(ThyScrollService);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        afterEach(() => {
            window.scrollTo(0, 0);
        });

        it('should create thy-anchor component', fakeAsync(() => {
            expect(component).toBeTruthy();
            expect(debugElement.query(By.css('.thy-anchor'))).toBeTruthy();
            expect(debugElement.query(By.css(`[href="#${id}"]`))).toBeTruthy();
        }));

        it(`should do anything when thy-anchor-link's thyHref element is not found`, fakeAsync(() => {
            const invalidId = 'will-not-found-id';
            const beforeClickScrollTop = scrollService.getScroll();
            const staticLink: HTMLElement = debugElement.query(By.css(`[href="#${invalidId}"]`)).nativeElement;
            dispatchFakeEvent(staticLink, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(2000);
            const currentScrollTop = scrollService.getScroll();
            expect(Math.floor(currentScrollTop)).toEqual(beforeClickScrollTop);
        }));

        it('should scroll to associated anchor when click thy-anchor-link', fakeAsync(() => {
            const staticLink: HTMLElement = debugElement.query(By.css(`[href="#${id}"]`)).nativeElement;
            const targetAnchor: HTMLElement = debugElement.query(By.css(`[id="${id}"]`)).nativeElement;
            const top = Math.floor(getOffset(targetAnchor, window).top - component.thyOffsetTop());
            dispatchFakeEvent(staticLink, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(2000);
            const scrollTop = scrollService.getScroll();
            // Allow 1px difference
            expect(Math.abs(Math.floor(scrollTop) - top)).toBeLessThanOrEqual(1);
        }));

        it('should active associated thy-anchor-link when scrolling to anchor', async () => {
            const targetAnchor: HTMLElement = debugElement.query(By.css(`[id="${id}"]`)).nativeElement;
            targetAnchor.scrollIntoView();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            await new Promise<void>((resolve, reject) => {
                setTimeout(() => {
                    try {
                        const staticLink: HTMLElement = debugElement.query(By.css(`[thyhref="#${id}"]`)).nativeElement;
                        expect(staticLink.classList).toContain('thy-anchor-link-active');
                        resolve();
                    } catch (error) {
                        reject(error);
                    }
                });
            });
        });
    });

    describe('thyContainer', () => {
        let fixture!: ComponentFixture<TestContainerAnchorComponent>;
        let debugElement!: DebugElement;
        const id = 'components-anchor-demo-basic';
        const containerClass = '.demo-card';

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestContainerAnchorComponent);
            debugElement = fixture.debugElement;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should active associated thy-anchor-link when scrolling to anchor', async () => {
            const container: HTMLElement = debugElement.query(By.css(containerClass)).nativeElement;
            const targetAnchor: HTMLElement = container.querySelector(`#${id}`);
            targetAnchor.scrollIntoView();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            await new Promise<void>((resolve, reject) => {
                setTimeout(() => {
                    try {
                        const staticLink: HTMLElement = debugElement.query(By.css(`[thyhref="#${id}"]`)).nativeElement;
                        expect(staticLink.classList).toContain('thy-anchor-link-active');
                        resolve();
                    } catch (error) {
                        reject(error);
                    }
                });
            });
        });
    });

    describe('thyAnchorLink', () => {
        let fixture!: ComponentFixture<TestThyAnchorLinkComponent>;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestThyAnchorLinkComponent);

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should set link title', () => {
            const comp = fixture.componentInstance;
            const anchorLinkComponent = fixture.debugElement.query(By.directive(ThyAnchorLink)).componentInstance;
            // @ts-ignore
            comp.title = 'Basic demo title';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(anchorLinkComponent.title()).toEqual(comp.title);
        });
    });

    describe('horizontal anchor', () => {
        let fixture!: ComponentFixture<TestAnchorComponent>;
        let debugElement!: DebugElement;
        let component!: ThyAnchor;
        let scrollService!: ThyScrollService;
        const id = 'components-anchor-demo-basic';

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestAnchorComponent);
            component = fixture.componentInstance.thyAnchorComponent();
            debugElement = fixture.debugElement;
            scrollService = TestBed.inject(ThyScrollService);
        });

        afterEach(() => {
            window.scrollTo(0, 0);
        });

        it('should warn when thyDirection is horizontal and thy-anchor-link is nested', () => {
            const warnSpy = vi.spyOn(console, 'warn').mockReturnValue(undefined);
            fixture.componentInstance.thyDirection = 'horizontal';
            fixture.componentInstance.showChildren = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(warnSpy).toHaveBeenCalled();
            expect(warnSpy).toHaveBeenCalledWith("Anchor link nesting is not supported when 'Anchor' direction is horizontal.");
        });

        it('should not warn when thyDirection is horizontal and thy-anchor-link is nested', () => {
            const warnSpy = vi.spyOn(console, 'warn').mockReturnValue(undefined);
            fixture.componentInstance.thyDirection = 'horizontal';
            fixture.componentInstance.showChildren = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(warnSpy).not.toHaveBeenCalled();
            expect(warnSpy).not.toHaveBeenCalledWith("Anchor link nesting is not supported when 'Anchor' direction is horizontal.");
        });

        it('should add the correct class', () => {
            fixture.componentInstance.thyDirection = 'horizontal';
            fixture.componentInstance.showChildren = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(
                fixture.elementRef.nativeElement?.querySelector('.thy-anchor-wrapper')?.classList.contains('thy-anchor-wrapper-horizontal')
            ).toBeTruthy();
        });

        it('should scroll to associated anchor when click thy-anchor-link', fakeAsync(() => {
            fixture.componentInstance.thyDirection = 'horizontal';
            fixture.componentInstance.showChildren = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const scrollId = 'components-anchor-demo-static';
            const staticLink: HTMLElement = debugElement.query(By.css(`[href="#${scrollId}"]`)).nativeElement;
            const targetAnchor: HTMLElement = debugElement.query(By.css(`[id="${scrollId}"]`)).nativeElement;
            const top = Math.floor(getOffset(targetAnchor, window).top - component.thyOffsetTop());
            dispatchFakeEvent(staticLink, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(2000);
            const scrollTop = scrollService.getScroll();
            // Allow 1px difference
            expect(Math.abs(Math.floor(scrollTop) - top)).toBeLessThanOrEqual(1);
        }));

        it('should active associated thy-anchor-link when scrolling to anchor', async () => {
            fixture.componentInstance.thyDirection = 'horizontal';
            fixture.componentInstance.showChildren = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const targetAnchor: HTMLElement = debugElement.query(By.css(`[id="${id}"]`)).nativeElement;
            targetAnchor.scrollIntoView();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            await new Promise<void>((resolve, reject) => {
                setTimeout(() => {
                    try {
                        const staticLink: HTMLElement = debugElement.query(By.css(`[thyhref="#${id}"]`)).nativeElement;
                        expect(staticLink.classList).toContain('thy-anchor-link-active');
                        resolve();
                    } catch (error) {
                        reject(error);
                    }
                });
            });
        });
    });

    describe('vertical anchor', () => {
        let fixture: ComponentFixture<TestAnchorComponent>;
        let debugElement: DebugElement;
        let component: ThyAnchor;
        let scrollService: ThyScrollService;
        const id = 'components-anchor-demo-basic';

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestAnchorComponent);
            component = fixture.componentInstance.thyAnchorComponent();
            debugElement = fixture.debugElement;
            scrollService = TestBed.inject(ThyScrollService);
            fixture.componentInstance.thyDirection = 'vertical';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should not scroll container when clicked with thyDisabledContainerScroll is true', fakeAsync(() => {
            fixture.componentInstance.thyDisabledContainerScroll = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const spy = vi.spyOn(scrollService, 'scrollTo').mockReturnValue(undefined);
            const staticLink: HTMLElement = debugElement.query(By.css(`[href="#${id}"]`)).nativeElement;
            dispatchFakeEvent(staticLink, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(2000);
            expect(spy).not.toHaveBeenCalled();
        }));

        it('should scroll wrapper to follow active link', () => {
            const wrapper = debugElement.query(By.css('.thy-anchor-wrapper')).nativeElement;
            wrapper.style.width = '100px';
            wrapper.style.height = '50px';
            wrapper.style.overflow = 'auto';
            const nextWindowLink = component.links.find(k => k.thyHref() === '#components-anchor-demo-static');
            component.handleActive(nextWindowLink);

            expect(wrapper.scrollTop).toBeGreaterThan(50);
        });
    });
});

@Component({
    template: `
        <div class="demo-card">
            <thy-anchor
                #anchor
                [thyDirection]="thyDirection"
                [thyOffsetTop]="thyOffsetTop"
                [thyDisabledContainerScroll]="thyDisabledContainerScroll">
                <thy-anchor-link thyHref="#will-not-found-id" thyTitle="Basic demo"></thy-anchor-link>
                <thy-anchor-link thyHref="#components-anchor-demo-basic" thyTitle="Basic demo"></thy-anchor-link>
                <thy-anchor-link thyHref="#components-anchor-demo-static" thyTitle="Static demo"></thy-anchor-link>
                <thy-anchor-link thyHref="#API" thyTitle="API">
                    @if (showChildren) {
                        <thy-anchor-link thyHref="#anchor-props" thyTitle="thy-anchor"></thy-anchor-link>
                        <thy-anchor-link thyHref="#link-props" thyTitle="thy-anchor-link"></thy-anchor-link>
                    }
                </thy-anchor-link>
            </thy-anchor>
            <div>
                <h1 id="components-anchor-demo-basic">Basic demo</h1>
                @for (item of demos; track $index) {
                    <p>this is a demo</p>
                }
                <h1 id="components-anchor-demo-static">Static demo</h1>
                @for (item of demos; track $index) {
                    <p>this is a static demo</p>
                }
                <h1 id="API">API</h1>
                @for (item of demos; track $index) {
                    <p>this is a api</p>
                }
                <h1 id="anchor-props">API - thy-anchor</h1>
                @for (item of demos; track $index) {
                    <p>this is a api-anchor</p>
                }
                <h1 id="link-props">API - thy-anchor-link</h1>
                @for (item of demos; track $index) {
                    <p>this is a api-link</p>
                }
            </div>
        </div>
    `,
    imports: [ThyAnchorModule],
    styleUrls: ['../style/anchor.scss'],
    encapsulation: ViewEncapsulation.None
})
export class TestAnchorComponent implements OnInit {
    demos: number[] = [];

    readonly thyAnchorComponent = viewChild(ThyAnchor);

    thyOffsetTop = 60;

    thyDirection = 'vertical';

    showChildren = true;

    thyDisabledContainerScroll = false;

    ngOnInit(): void {
        for (let index = 0; index < 20; index++) {
            this.demos.push(index);
        }
    }
}

@Component({
    template: `
        <h1 id="components-anchor-demo-basic" style="position: absolute;top: 1000px;">outside</h1>
        <div class="demo-card">
            <thy-anchor #anchor [thyOffsetTop]="thyOffsetTop" thyContainer=".demo-card">
                <thy-anchor-link thyHref="#components-anchor-demo-basic" thyTitle="Basic demo"></thy-anchor-link>
            </thy-anchor>
            <div>
                <h1 id="components-anchor-demo-basic">Basic demo</h1>
                @for (item of demos; track $index) {
                    <p>this is a demo</p>
                }
            </div>
        </div>
    `,
    imports: [ThyAnchorModule],
    styleUrls: ['../style/anchor.scss'],
    encapsulation: ViewEncapsulation.None
})
class TestContainerAnchorComponent implements OnInit {
    demos: number[] = [];

    readonly thyAnchorComponent = viewChild(ThyAnchor);

    thyOffsetTop = 60;

    ngOnInit(): void {
        for (let index = 0; index < 20; index++) {
            this.demos.push(index);
        }
    }
}

@Component({
    template: `
        <div class="demo-card">
            <thy-anchor #anchor [thyOffsetTop]="thyOffsetTop">
                <thy-anchor-link thyHref="#components-anchor-demo-basic" [thyTitle]="title"></thy-anchor-link>
            </thy-anchor>
            <div>
                <h1 id="components-anchor-demo-basic">Basic demo</h1>
                <p>this is a demo</p>
                <p>this is a demo</p>
                <p>this is a demo</p>
                <p>this is a demo</p>
                <p>this is a demo</p>
            </div>
            <ng-template #titleTemplate>
                <span>Basic Demo Title</span>
            </ng-template>
        </div>
    `,
    imports: [ThyAnchorModule],
    styleUrls: ['../style/anchor.scss'],
    encapsulation: ViewEncapsulation.None
})
class TestThyAnchorLinkComponent implements OnInit {
    readonly thyAnchorComponent = viewChild(ThyAnchor);

    readonly titleTemplate = viewChild<TemplateRef<void>>('titleTemplate');

    thyOffsetTop = 60;

    title: undefined | TemplateRef<void>;

    ngOnInit(): void {
        this.title = this.titleTemplate();
    }
}
