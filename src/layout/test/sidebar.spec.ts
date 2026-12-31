import { Component, DebugElement, TemplateRef, ViewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, flush, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { dispatchMouseEvent } from '@tethys/cdk/testing';
import { ThyResizableDirective, ThyResizeEvent } from 'ngx-tethys/resizable';
import { bypassSanitizeProvider, createKeyboardEvent, injectDefaultSvgIconSet } from 'ngx-tethys/testing';
import {
    ThyLayout,
    ThyLayoutDirective,
    ThyLayoutModule,
    ThySidebarContent,
    ThySidebarContentDirective,
    ThySidebarFooter,
    ThySidebarFooterDirective,
    ThySidebarHeader,
    ThySidebarHeaderDirective,
    ThySidebar,
    ThySidebarDirection,
    ThySidebarDirective,
    ThySidebarTheme
} from 'ngx-tethys/layout';

import { provideHttpClient, withXhr } from '@angular/common/http';

const SIDEBAR_ISOLATED_CLASS = 'thy-layout-sidebar-isolated';
@Component({
    selector: 'thy-demo-layout-sidebar',
    template: `
        <thy-layout>
            <thy-sidebar
                [thyWidth]="width"
                [thyDefaultWidth]="defaultWidth"
                [thyTheme]="thyTheme"
                [thyIsolated]="isolated"
                [thyDivided]="isDivided"
                [thyDraggable]="draggable"
                [thyDragMaxWidth]="dragMaxWidth"
                [thyDragMinWidth]="dragMinWidth"
                [thyCollapsible]="collapsible"
                [thyCollapsed]="isCollapsed"
                [thyCollapsedWidth]="collapsibleWidth"
                [thyDirection]="sidebarDirection"
                (thyCollapsedChange)="collapsedChange($event)"
                (thyDragWidthChange)="dragWidthChange($event)"
                [thyTrigger]="triggerTpl">
                <thy-sidebar-header [thyDivided]="true" thyTitle="Title"> </thy-sidebar-header>
                <thy-sidebar-content> Content </thy-sidebar-content>
                <thy-sidebar-footer> Footer </thy-sidebar-footer>
            </thy-sidebar>
            <ng-template #customTpl>
                <div class="custom-collapse"></div>
            </ng-template>
            <thy-content> Yeah, I am content </thy-content>
        </thy-layout>
    `,
    imports: [ThyLayoutModule]
})
class ThyDemoLayoutSidebarBasicComponent {
    width: string | number = '';
    defaultWidth: string | number = 260;
    isolated = false;
    isDivided = true;
    draggable = false;
    dragMinWidth!: number;
    dragMaxWidth = 100;
    collapsible = false;
    collapsibleWidth = 0;
    thyTheme!: ThySidebarTheme;
    isCollapsed = false;
    dragWidth!: number;
    sidebarDirection: ThySidebarDirection = 'left';

    @ViewChild('customTpl', { read: TemplateRef, static: true })
    customTpl: TemplateRef<unknown> | undefined;

    triggerTpl!: TemplateRef<any> | undefined | null;

    collapsedChange(isCollapsed: boolean) {
        this.isCollapsed = isCollapsed;
    }

    dragWidthChange(width: number) {
        this.dragWidth = width;
    }
}

@Component({
    selector: 'thy-demo-layout-custom-sidebar',
    template: `
        <thy-layout>
            <thy-sidebar [thyDirection]="sidebarDirection">
                <thy-sidebar-header>
                    <ng-template #headerTitle>My Custom Sidebar Header Title</ng-template>
                    <ng-template #headerOperation>My Custom Sidebar Header Operation</ng-template>
                </thy-sidebar-header>
            </thy-sidebar>
            <thy-content>Yeah, I am content</thy-content>
        </thy-layout>
    `,
    imports: [ThyLayoutModule]
})
class ThyDemoLayoutCustomSidebarComponent {
    sidebarDirection = 'right';
}

@Component({
    selector: 'thy-demo-layout-sidebar-directive',
    template: `
        <div thyLayout>
            <div
                thySidebar
                [thyDirection]="direction"
                [thyTheme]="theme"
                [thyDivided]="isDivided"
                [thyWidth]="width"
                [thyIsolated]="isolated">
                <div thySidebarHeader [thyDivided]="isSidebarHeaderDivided">Title</div>
                <div thySidebarContent>Content</div>
                <div thySidebarFooter>Footer</div>
            </div>
            <div thyContent>Yeah, I am content</div>
        </div>
    `,
    imports: [ThyLayoutModule]
})
class ThyDemoLayoutSidebarDirectiveComponent {
    direction = 'right';
    theme!: ThySidebarTheme;
    isDivided = true;
    width!: number | string;
    isolated = false;
    isSidebarHeaderDivided = true;
}

describe(`sidebar`, () => {
    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [ThyLayoutModule],
            providers: [bypassSanitizeProvider, provideHttpClient(withXhr())]
        });
        TestBed.compileComponents();
        injectDefaultSvgIconSet();
    });

    describe('basic', () => {
        let fixture!: ComponentFixture<ThyDemoLayoutSidebarBasicComponent>;
        let testInstance!: ThyDemoLayoutSidebarBasicComponent;
        let layoutDebugElement!: DebugElement;
        let layoutElement!: HTMLElement;
        let sidebarDebugElement!: DebugElement;
        let sidebarElement!: HTMLElement;
        let sidebarComponent!: ThySidebar;
        let sidebarHeaderDebugElement!: DebugElement;
        let sidebarHeaderElement!: HTMLElement;

        beforeEach(() => {
            fixture = TestBed.createComponent(ThyDemoLayoutSidebarBasicComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            testInstance = fixture.debugElement.componentInstance;

            layoutDebugElement = fixture.debugElement.query(By.directive(ThyLayout));
            layoutElement = layoutDebugElement.nativeElement;

            sidebarDebugElement = fixture.debugElement.query(By.directive(ThySidebar));
            sidebarElement = sidebarDebugElement.nativeElement;
            sidebarComponent = sidebarDebugElement.componentInstance;

            sidebarHeaderDebugElement = fixture.debugElement.query(By.directive(ThySidebarHeader));
            sidebarHeaderElement = sidebarHeaderDebugElement.nativeElement;
        });

        it(`should get correct class`, () => {
            expect(layoutElement.classList.contains(`thy-layout`)).toEqual(true);
            expect(layoutElement.classList.contains(`thy-layout--has-sidebar`)).toEqual(true);
            expect(sidebarElement.classList.contains(`thy-layout-sidebar`)).toEqual(true);
        });

        it(`should get correct 300px width when input lg`, () => {
            expect(sidebarElement.style.width).toEqual('240px');
            fixture.componentInstance.width = 'lg';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.style.width).toEqual('300px');
        });

        it(`should get correct 200px width when input 200`, () => {
            expect(sidebarElement.style.width).toEqual('240px');
            fixture.componentInstance.width = 200;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.style.width).toEqual('200px');
        });

        it(`should get correct class with theme dark`, () => {
            expect(sidebarElement.classList).not.toContain('sidebar-theme-dark');
            testInstance.thyTheme = 'dark';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).toContain('sidebar-theme-dark');
        });

        it(`should get correct class with theme light`, () => {
            expect(sidebarElement.classList).not.toContain('sidebar-theme-light');
            testInstance.thyTheme = 'light';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).toContain('sidebar-theme-light');
        });

        it(`should get correct class with ThySidebarHeaderComponent has divided`, () => {
            expect(sidebarHeaderElement.classList.contains(`sidebar-header-divided`)).toEqual(true);
        });

        it(`should get correct class with thy-sidebar-content`, () => {
            const debugElement = fixture.debugElement.query(By.directive(ThySidebarContent));
            expect(debugElement).toBeTruthy();
            const element: HTMLElement = debugElement.nativeElement;
            expect(element).toBeTruthy();
            expect(element.classList.contains('sidebar-content')).toBeTruthy();
            expect(element.textContent.includes('Content')).toBeTruthy();
        });

        it(`should get correct class with thy-sidebar-footer`, () => {
            const debugElement = fixture.debugElement.query(By.directive(ThySidebarFooter));
            expect(debugElement).toBeTruthy();
            const element: HTMLElement = debugElement.nativeElement;
            expect(element).toBeTruthy();
            expect(element.classList.contains('sidebar-footer')).toBeTruthy();
            expect(element.textContent.includes('Footer')).toBeTruthy();
        });

        it(`should get correct isolated class when isolated`, () => {
            expect(sidebarElement.classList.contains(SIDEBAR_ISOLATED_CLASS)).toEqual(false);
            fixture.componentInstance.isolated = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList.contains(SIDEBAR_ISOLATED_CLASS)).toEqual(true);
        });

        it(`should get correct class according to thyDirection value`, () => {
            expect(sidebarElement.classList).not.toContain('thy-layout-sidebar-right');
            testInstance.sidebarDirection = 'right';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).toContain('thy-layout-sidebar-right');
        });

        it(`should get correct class according to thyDivided value when thyDirection is left`, () => {
            expect(sidebarElement.classList).not.toContain('thy-layout-sidebar--clear-border-right');

            testInstance.isDivided = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).toContain('thy-layout-sidebar--clear-border-right');
        });

        it(`should get correct class according to thyDivided value when thyDirection is right`, () => {
            expect(sidebarElement.classList).not.toContain('thy-layout-sidebar--clear-border-left');

            testInstance.sidebarDirection = 'right';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).not.toContain('thy-layout-sidebar--clear-border-left');

            testInstance.isDivided = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).toContain('thy-layout-sidebar--clear-border-left');
        });

        describe('thyDraggable', () => {
            it('should drag width', fakeAsync(() => {
                testInstance.draggable = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick();
                const dragElement: HTMLElement = fixture.debugElement.query(By.css('.sidebar-drag')).nativeElement;
                const resizeHandleElement: HTMLElement = fixture.debugElement.query(By.css('.sidebar-resize-handle')).nativeElement;
                expect(dragElement).toBeTruthy();
                expect(resizeHandleElement).toBeTruthy();
                dispatchMouseEvent(resizeHandleElement, 'mouseenter');
                dispatchMouseEvent(resizeHandleElement, 'mousedown');
                const dragElementRect = resizeHandleElement.getBoundingClientRect();
                dispatchMouseEvent(resizeHandleElement, 'mousemove', dragElementRect.left + 50, dragElementRect.top);
                dispatchMouseEvent(resizeHandleElement, 'mouseleave');
            }));

            it('should restore drag width to default width', fakeAsync(() => {
                testInstance.draggable = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick();
                const dragElement: HTMLElement = fixture.debugElement.query(By.css('.sidebar-drag')).nativeElement;
                const resizeHandleElement: HTMLElement = fixture.debugElement.query(By.css('.sidebar-resize-handle')).nativeElement;
                expect(dragElement).toBeTruthy();
                expect(resizeHandleElement).toBeTruthy();
                expect(sidebarElement.style.width).toEqual('240px');
                dispatchMouseEvent(resizeHandleElement, 'dblclick');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(sidebarElement.style.width).toEqual('260px');
                flush();
            }));

            it('should collapse sidebar when drag width equal thyCollapsedWidth', fakeAsync(() => {
                testInstance.draggable = true;
                testInstance.collapsibleWidth = 20;
                testInstance.collapsible = true;
                testInstance.isCollapsed = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick();

                sidebarComponent.resizeHandler({ width: sidebarComponent.thyCollapsedWidth() } as unknown as ThyResizeEvent);
                expect(sidebarComponent.collapseVisible()).toEqual(false);
                expect(sidebarComponent.collapsed()).toEqual(true);
                tick(200);
                expect(sidebarComponent.collapseTip()).toContain('展开');

                const dragWidthChangeSpy = vi.spyOn(sidebarComponent.thyDragWidthChange, 'emit').mockReturnValue(undefined);
                sidebarComponent.resizeHandler({
                    width: sidebarComponent.sidebarDirective.sidebarWidth()
                } as unknown as ThyResizeEvent);
                expect(dragWidthChangeSpy).not.toHaveBeenCalled();
            }));
        });

        it('should enable thyCollapsible', fakeAsync(() => {
            testInstance.collapsible = true;
            testInstance.collapsibleWidth = 80;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            expect(sidebarComponent.thyCollapsible()).toEqual(true);
            expect(sidebarComponent.thyCollapsedWidth()).toEqual(80);
        }));

        it('should sidebar expand or collapsed when press mete+/ or control+/', fakeAsync(() => {
            testInstance.collapsible = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const spy = vi.spyOn(fixture.componentInstance, 'collapsedChange').mockReturnValue(undefined);
            const metaEvent = createKeyboardEvent('keydown', undefined, '/', { meta: true });
            const controlEvent = createKeyboardEvent('keydown', undefined, '/', { control: true });
            document.dispatchEvent(metaEvent);
            tick(100);
            expect(spy).toHaveBeenCalledTimes(1);
            document.dispatchEvent(controlEvent);
            tick(100);
            expect(spy).toHaveBeenCalledTimes(2);
            flush();
        }));

        it('should set correctly thyCollapsed and collapsibleWidth when click collapse button', fakeAsync(() => {
            const inputCollapseWidth = 80;
            const originWidth = sidebarDebugElement.nativeElement.style.width;
            testInstance.collapsible = true;
            testInstance.collapsibleWidth = inputCollapseWidth;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            const sidebarCollapseElement = sidebarElement.querySelector('.sidebar-collapse')!;
            dispatchMouseEvent(sidebarCollapseElement, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(testInstance.isCollapsed).toEqual(true);
            expect(sidebarDebugElement.nativeElement.style.width).toEqual(`${inputCollapseWidth}px`);
            dispatchMouseEvent(sidebarCollapseElement, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(testInstance.isCollapsed).toEqual(false);
            expect(sidebarDebugElement.nativeElement.style.width).toEqual(originWidth);
            flush();
        }));

        it(`should be tip text changed when toggle collapse`, fakeAsync(() => {
            testInstance.collapsible = true;
            testInstance.collapsibleWidth = 80;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            expect(sidebarComponent.collapseTip()).toContain('收起');
            const sidebarCollapseElement = sidebarElement.querySelector('.sidebar-collapse')!;
            dispatchMouseEvent(sidebarCollapseElement, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(200);
            expect(sidebarComponent.collapseTip()).toContain('展开');
            flush();
        }));

        it(`should be not found collapse dom when trigger is null`, fakeAsync(() => {
            testInstance.collapsible = true;
            testInstance.triggerTpl = null;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            const sidebarCollapseElement = sidebarElement.querySelector('.sidebar-collapse');
            expect(sidebarCollapseElement).toBeFalsy();
        }));

        it(`should be collapse dom exist when trigger is templateRef`, fakeAsync(() => {
            testInstance.collapsible = true;
            testInstance.triggerTpl = testInstance.customTpl;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            const sidebarCollapseElement = sidebarElement.querySelector('.sidebar-collapse');
            expect(sidebarCollapseElement).toBeTruthy();
            const customCollapseElement = sidebarElement.querySelector('.custom-collapse');
            expect(customCollapseElement).toBeTruthy();
            flush();
        }));

        it(`should visible collapse dom when hover sidebar element`, fakeAsync(() => {
            testInstance.collapsible = true;
            testInstance.triggerTpl = testInstance.customTpl;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            dispatchMouseEvent(sidebarElement, 'mouseenter');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const sidebarCollapseElement = sidebarElement.querySelector('.sidebar-collapse.collapse-visible');
            expect(sidebarCollapseElement).toBeTruthy();
            dispatchMouseEvent(sidebarElement, 'mouseleave');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const customCollapseElement = sidebarElement.querySelector('.sidebar-collapse.collapse-visible');
            expect(customCollapseElement).toBeFalsy();
        }));

        it(`should be collapsed when moving drag width to collapsed`, fakeAsync(() => {
            testInstance.collapsible = true;
            testInstance.draggable = true;
            testInstance.isCollapsed = false;
            testInstance.collapsibleWidth = 80;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();

            dragHandle(-120);
            expect(testInstance.isCollapsed).toEqual(true);
            flush();
        }));

        it(`should be max width is 100px`, fakeAsync(() => {
            const maxWidth = 100;
            testInstance.draggable = true;
            testInstance.dragMaxWidth = maxWidth;
            testInstance.width = 20;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            dragHandle(120);
            expect(sidebarElement.style.width).toEqual(`${maxWidth}px`);
        }));

        it(`should set thyDragMinWidth successfully`, fakeAsync(() => {
            const minWidth = 50;
            testInstance.draggable = true;
            testInstance.dragMinWidth = minWidth;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            dragHandle(-200);
            expect(sidebarElement.style.width).toEqual(`${minWidth}px`);
        }));

        it(`should limit dragMinWidth to be thyCollapsedWidth when not set thyDragMinWidth`, fakeAsync(() => {
            const collapsibleWidth = 20;
            testInstance.draggable = true;
            testInstance.collapsibleWidth = collapsibleWidth;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            dragHandle(-250);
            expect(sidebarElement.style.width).toEqual(`${collapsibleWidth}px`);
        }));

        function dragHandle(distance: number) {
            const resizableEle = fixture.debugElement.query(By.directive(ThyResizableDirective)).nativeElement as HTMLElement;
            const rect = resizableEle.getBoundingClientRect();
            const resizeHandleEl = resizableEle.querySelector('.sidebar-resize-handle') as HTMLElement;
            dispatchMouseEvent(resizeHandleEl, 'mousedown');
            dispatchMouseEvent(window.document, 'mousemove', rect.left + distance, rect.bottom);
            dispatchMouseEvent(window.document, 'mouseup');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        }
    });

    describe('custom-sidebar', () => {
        let fixture!: ComponentFixture<ThyDemoLayoutCustomSidebarComponent>;
        let layoutDebugElement!: DebugElement;
        let layoutElement!: HTMLElement;
        let sidebarDebugElement!: DebugElement;
        let sidebarElement!: HTMLElement;
        let sidebarHeaderDebugElement!: DebugElement;
        let sidebarHeaderElement!: HTMLElement;

        beforeEach(() => {
            fixture = TestBed.createComponent(ThyDemoLayoutCustomSidebarComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            layoutDebugElement = fixture.debugElement.query(By.directive(ThyLayout));
            layoutElement = layoutDebugElement.nativeElement;
            sidebarDebugElement = fixture.debugElement.query(By.directive(ThySidebar));
            sidebarElement = sidebarDebugElement.nativeElement;
            sidebarHeaderDebugElement = fixture.debugElement.query(By.directive(ThySidebarHeader));
            sidebarHeaderElement = sidebarHeaderDebugElement.nativeElement;
        });

        it(`should get correct class`, () => {
            expect(layoutElement.classList.contains(`thy-layout`)).toEqual(true);
            expect(layoutElement.classList.contains(`thy-layout--has-sidebar`)).toEqual(true);
            expect(layoutElement.classList.contains(`thy-layout--is-sidebar-right`)).toEqual(true);
            expect(sidebarElement.classList.contains(`thy-layout-sidebar`)).toEqual(true);
        });

        it(`should get correct custom sidebar template`, () => {
            const sidebarHeaderTitle = sidebarHeaderElement.querySelector(`.title`)!;
            const sidebarHeaderOperation = sidebarHeaderElement.querySelector('.operation')!;

            expect(sidebarHeaderTitle).toBeTruthy();
            expect(sidebarHeaderOperation).toBeTruthy();

            expect(sidebarHeaderTitle.innerHTML).toContain('My Custom Sidebar Header Title');
            expect(sidebarHeaderOperation.innerHTML).toContain('My Custom Sidebar Header Operation');
        });
    });

    describe('directive', () => {
        let fixture!: ComponentFixture<ThyDemoLayoutSidebarDirectiveComponent>;
        let testInstance!: ThyDemoLayoutSidebarDirectiveComponent;
        let layoutElement!: HTMLElement;
        let sidebarElement!: HTMLElement;
        let sidebarHeaderElement!: HTMLElement;

        beforeEach(() => {
            fixture = TestBed.createComponent(ThyDemoLayoutSidebarDirectiveComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            testInstance = fixture.debugElement.componentInstance;
            layoutElement = fixture.debugElement.query(By.directive(ThyLayoutDirective)).nativeElement;
            sidebarElement = fixture.debugElement.query(By.directive(ThySidebarDirective)).nativeElement;
            sidebarHeaderElement = fixture.debugElement.query(By.directive(ThySidebarHeaderDirective)).nativeElement;
        });

        it(`should get correct class`, () => {
            expect(layoutElement.classList.contains(`thy-layout`)).toEqual(true);
            expect(layoutElement.classList.contains(`thy-layout--has-sidebar`)).toEqual(true);
            expect(sidebarElement.classList.contains(`thy-layout-sidebar`)).toEqual(true);
        });

        it(`should get correct 300px width when input lg`, () => {
            expect(sidebarElement.style.width).toEqual('240px');
            fixture.componentInstance.width = 'lg';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.style.width).toEqual('300px');
        });

        it(`should get correct 200px width when input 200`, () => {
            expect(sidebarElement.style.width).toEqual('240px');
            fixture.componentInstance.width = 200;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.style.width).toEqual('200px');
        });

        it(`should get correct class with theme dark`, () => {
            expect(sidebarElement.classList).not.toContain('sidebar-theme-dark');
            testInstance.theme = 'dark';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).toContain('sidebar-theme-dark');
        });

        it(`should get correct class with theme light`, () => {
            expect(sidebarElement.classList).not.toContain('sidebar-theme-light');
            testInstance.theme = 'light';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).toContain('sidebar-theme-light');
        });

        it(`should get correct class with ThySidebarHeaderComponent has divided`, () => {
            expect(sidebarHeaderElement.classList).toContain(`sidebar-header-divided`);
            testInstance.isSidebarHeaderDivided = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarHeaderElement.classList).not.toContain(`sidebar-header-divided`);
        });

        it(`should get correct class with thy-sidebar-content`, () => {
            const debugElement = fixture.debugElement.query(By.directive(ThySidebarContentDirective));
            expect(debugElement).toBeTruthy();
            const element: HTMLElement = debugElement.nativeElement;
            expect(element).toBeTruthy();
            expect(element.classList.contains('sidebar-content')).toBeTruthy();
            expect(element.textContent.includes('Content')).toBeTruthy();
        });

        it(`should get correct class with thy-sidebar-footer`, () => {
            const debugElement = fixture.debugElement.query(By.directive(ThySidebarFooterDirective));
            expect(debugElement).toBeTruthy();
            const element: HTMLElement = debugElement.nativeElement;
            expect(element).toBeTruthy();
            expect(element.classList.contains('sidebar-footer')).toBeTruthy();
            expect(element.textContent.includes('Footer')).toBeTruthy();
        });

        it(`should get correct isolated class when isolated`, () => {
            expect(sidebarElement.classList.contains(SIDEBAR_ISOLATED_CLASS)).toEqual(false);
            fixture.componentInstance.isolated = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList.contains(SIDEBAR_ISOLATED_CLASS)).toEqual(true);
        });

        it(`should get correct class according to thyDirection value`, () => {
            expect(sidebarElement.classList).toContain('thy-layout-sidebar-right');
            expect(layoutElement.classList).toContain('thy-layout--is-sidebar-right');

            testInstance.direction = 'left';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).not.toContain('thy-layout-sidebar-right');
        });

        it(`should get correct class according to thyDivided value when thyDirection is right`, () => {
            expect(sidebarElement.classList).not.toContain('thy-layout-sidebar--clear-border-left');

            testInstance.isDivided = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).toContain('thy-layout-sidebar--clear-border-left');
        });

        it(`should get correct class according to thyDivided value when thyDirection is left`, () => {
            expect(sidebarElement.classList).not.toContain('thy-layout-sidebar--clear-border-right');

            testInstance.direction = 'left';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).not.toContain('thy-layout-sidebar--clear-border-right');

            testInstance.isDivided = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(sidebarElement.classList).toContain('thy-layout-sidebar--clear-border-right');
        });
    });
});
