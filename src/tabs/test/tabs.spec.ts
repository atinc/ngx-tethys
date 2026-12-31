import { ComponentType } from '@angular/cdk/portal';
import { Component, DebugElement, ElementRef, ViewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ThyNav } from 'ngx-tethys/nav';
import {
    ThyActiveTabValue,
    ThyTabActiveEvent,
    ThyTabs,
    ThyTabsModule,
    ThyTabsPosition,
    ThyTabsSize,
    ThyTabsType,
    ThyTabsVariant
} from 'ngx-tethys/tabs';
import { createFakeEvent, dispatchFakeEvent } from 'ngx-tethys/testing';
import { SafeAny } from 'ngx-tethys/types';

@Component({
    selector: 'test-tabs-basic',
    template: `
        <thy-tabs (thyActiveTabChange)="activeTabChange($event)">
            <thy-tab id="tab1" thyTitle="Tab1">Tab1 Content</thy-tab>
            <thy-tab id="tab2" thyTitle="Tab2">Tab2 Content</thy-tab>
            <thy-tab id="tab3" thyTitle="Tab3">Tab3 Content</thy-tab>
        </thy-tabs>
    `,
    imports: [ThyTabsModule]
})
class TestTabsBasicComponent {
    activeTabChange(event: ThyTabActiveEvent) {}
}

@Component({
    selector: 'test-tabs-variant',
    template: `
        <thy-tabs [thyVariant]="variant">
            <thy-tab thyTitle="Tab1">Tab1 Content</thy-tab>
            <thy-tab thyTitle="Tab2">Tab2 Content</thy-tab>
            <thy-tab thyTitle="Tab3">Tab3 Content</thy-tab>
        </thy-tabs>
    `,
    imports: [ThyTabsModule]
})
class TestTabsVariantComponent {
    variant!: ThyTabsVariant;
}

@Component({
    selector: 'test-tabs-type',
    template: `
        <thy-tabs [thyType]="type">
            <thy-tab thyTitle="Tab1">Tab1 Content</thy-tab>
            <thy-tab thyTitle="Tab2">Tab2 Content</thy-tab>
            <thy-tab thyTitle="Tab3">Tab3 Content</thy-tab>
        </thy-tabs>
    `,
    imports: [ThyTabsModule]
})
class TestTabsTypeComponent {
    type!: ThyTabsType;
}

@Component({
    selector: 'test-tabs-size',
    template: `
        <thy-tabs [thySize]="size">
            <thy-tab thyTitle="Tab1">Tab1 Content</thy-tab>
            <thy-tab thyTitle="Tab2">Tab2 Content</thy-tab>
            <thy-tab thyTitle="Tab3">Tab3 Content</thy-tab>
        </thy-tabs>
    `,
    imports: [ThyTabsModule]
})
class TestTabsSizeComponent {
    size!: ThyTabsSize;
}

@Component({
    selector: 'test-tabs-custom-title',
    template: `
        <thy-tabs>
            <thy-tab> <ng-template #title>小龙虾🦞</ng-template>Tab1 Content </thy-tab>
            <thy-tab> <ng-template #title>烤全羊🐑</ng-template>Tab2 Content</thy-tab>
            <thy-tab> <ng-template #title>烤乳鸽🐦</ng-template>Tab3 Content</thy-tab>
            <thy-tab> <ng-template #title>烤乳猪🐷</ng-template>Tab4 Content</thy-tab>
        </thy-tabs>
    `,
    imports: [ThyTabsModule]
})
class TestTabsCustomTitleComponent {}

@Component({
    selector: 'test-tabs-extra',
    template: `
        <thy-tabs [thyExtra]="extraTemplate">
            <thy-tab id="tab1" thyTitle="Tab1"> Tab1 Content </thy-tab>
            <thy-tab id="tab2" thyTitle="Tab2">Tab2 Content</thy-tab>
            <thy-tab id="tab3" thyTitle="Tab3">Tab3 Content</thy-tab>
        </thy-tabs>

        <ng-template #extraTemplate>
            <button thyButton="default" thyAppearance="outline" thySize="md">Extra Action</button>
        </ng-template>
    `,
    imports: [ThyTabsModule]
})
class TestTabsExtraComponent {}

@Component({
    selector: 'test-tabs-position',
    template: `
        <thy-tabs [thyPosition]="position">
            <thy-tab thyTitle="Tab1">Tab1 Content</thy-tab>
            <thy-tab thyTitle="Tab2">Tab2 Content</thy-tab>
            <thy-tab thyTitle="Tab3">Tab3 Content</thy-tab>
        </thy-tabs>
    `,
    imports: [ThyTabsModule]
})
class TestTabsPositionComponent {
    position!: ThyTabsPosition;
}

@Component({
    selector: 'test-tabs-active',
    template: `
        <thy-tabs [thyActiveTab]="activeTab" [thyAnimated]="thyAnimated">
            <thy-tab id="tab1" thyTitle="Tab1"> Tab1 Content </thy-tab>
            <thy-tab id="tab2" thyTitle="Tab2">Tab2 Content</thy-tab>
            <thy-tab id="tab3" thyTitle="Tab3">Tab3 Content</thy-tab>
        </thy-tabs>
    `,
    imports: [ThyTabsModule]
})
class TestTabsActiveComponent {
    activeTab: ThyActiveTabValue = 'tab2';
    thyAnimated = false;
}

@Component({
    selector: 'test-tabs-dynamic-add',
    template: `
        <button class="mb-2" thyButton="default" thyAppearance="outline" (click)="addTab()">添加</button>

        <thy-tabs [thyActiveTab]="activeTab" [thyAnimated]="thyAnimated">
            @for (tab of tabs; track trackByFn(i, tab); let i = $index) {
                <thy-tab [id]="tab.id" [thyTitle]="tab.title">Tab{{ i + 1 }} Content</thy-tab>
            }
        </thy-tabs>
    `,
    imports: [ThyTabsModule]
})
class TestTabsDynamicAddComponent {
    tabs = [
        { id: 'tab1', title: 'Tab1' },
        { id: 'tab2', title: 'Tab2' },
        { id: 'tab3', title: 'Tab3' }
    ];

    activeTab = 'tab1';
    thyAnimated = false;

    addTab(activateLast = false) {
        this.tabs.push({ id: `tab${this.tabs.length + 1}`, title: `Tab${this.tabs.length + 1}` });
        if (activateLast) {
            this.activeTab = this.tabs[this.tabs.length - 1].id;
        }
    }

    trackByFn(index: number, item: { id: string; title: string }) {
        return item.id;
    }
}

@Component({
    selector: 'test-tabs-disabled',
    template: `
        <thy-tabs (thyActiveTabChange)="activeTabChange($event)">
            <thy-tab thyTitle="Tab1">Tab1 Content</thy-tab>
            <thy-tab thyTitle="Tab2" thyDisabled="true">Tab2 Content</thy-tab>
            <thy-tab thyTitle="Tab3">Tab3 Content</thy-tab>
        </thy-tabs>
    `,
    imports: [ThyTabsModule]
})
class TestTabsDisabledComponent {
    activeTabChange(event: ThyTabActiveEvent) {}
}

@Component({
    selector: 'test-tabs-animated',
    template: `
        <thy-tabs #tabs [thyAnimated]="true">
            <thy-tab thyTitle="Tab1">Tab1 Content</thy-tab>
            <thy-tab thyTitle="Tab2">Tab2 Content</thy-tab>
            <thy-tab thyTitle="Tab3">Tab3 Content</thy-tab>
        </thy-tabs>
    `,
    imports: [ThyTabsModule]
})
class TestTabsAnimatedComponent {
    @ViewChild('tabs', { static: true })
    tabComponent!: ElementRef<ThyTabs>;
}

describe('tabs', () => {
    describe('basic', () => {
        let fixture!: ComponentFixture<TestTabsBasicComponent>;
        let tabsDebugElement!: DebugElement;
        let tabsElement!: HTMLElement;
        let tabsInstance!: ThyTabs;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestTabsBasicComponent);
            tabsDebugElement = getDebugElement(fixture, ThyTabs);
            tabsElement = tabsDebugElement.nativeElement;
            tabsInstance = tabsDebugElement.componentInstance;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should create tabs successfully', () => {
            expect(tabsElement).toBeTruthy();

            expect(tabsElement.classList.contains('thy-tabs')).toBeTruthy();
            expect(tabsInstance.tabs().length).toBe(3);
        });

        it('should activate first tab by default when tabs have id and thyActiveTab is not set', () => {
            expect(tabsInstance.activeTabIndex()).toBe(0);

            const navItems = fixture.debugElement.queryAll(By.css('.thy-nav-item'));
            expect(navItems[0].nativeElement.classList.contains('active')).toBe(true);
            expect(navItems[1].nativeElement.classList.contains('active')).toBe(false);
            expect(navItems[2].nativeElement.classList.contains('active')).toBe(false);

            const tabContents = fixture.debugElement.queryAll(By.css('.thy-tab-content'));
            expect(tabContents[0].nativeElement.getAttribute('tabindex')).toEqual('0');
            expect(tabContents[0].styles.display).not.toBe('none');
            expect(tabContents[1].styles.display).toBe('none');
            expect(tabContents[2].styles.display).toBe('none');
            expect(tabContents[0].nativeElement.textContent).toContain('Tab1 Content');
        });

        it('should emit correct data when change active tab', () => {
            const activeTabChangeSpy = vi.spyOn(fixture.debugElement.componentInstance, 'activeTabChange').mockReturnValue(undefined);
            const tabElement = document.querySelectorAll('.thy-nav-item')[1];
            dispatchFakeEvent(tabElement, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(activeTabChangeSpy).toHaveBeenCalledWith('tab2');
        });
    });

    describe('thyVariant', () => {
        let fixture!: ComponentFixture<TestTabsVariantComponent>;
        let navElement!: HTMLElement;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestTabsVariantComponent);
            navElement = getDebugElement(fixture, ThyNav).nativeElement;
        });

        it('should set thyVariant successfully', fakeAsync(() => {
            (['pulled', 'tabs', 'pills', 'lite', 'card'] as ThyTabsVariant[]).forEach(variant => {
                fixture.componentInstance.variant = variant;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(navElement.classList.contains(`thy-nav-${variant}`)).toBeTruthy();
            });
        }));
    });

    describe('deprecated thyType', () => {
        let fixture!: ComponentFixture<TestTabsTypeComponent>;
        let navElement!: HTMLElement;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestTabsTypeComponent);
            navElement = getDebugElement(fixture, ThyNav).nativeElement;
        });

        it('should still work with thyType', fakeAsync(() => {
            (['pulled', 'tabs', 'pills', 'lite', 'card'] as ThyTabsType[]).forEach(type => {
                fixture.componentInstance.type = type;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(navElement.classList.contains(`thy-nav-${type}`)).toBeTruthy();
            });
        }));
    });

    describe('thySize', () => {
        let fixture!: ComponentFixture<TestTabsSizeComponent>;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestTabsSizeComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should set thySize successfully', fakeAsync(() => {
            ['lg', 'md', 'sm'].forEach(size => {
                fixture.debugElement.componentInstance.size = size;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const tabsElement = getDebugElement(fixture, ThyNav).nativeElement;
                expect(tabsElement.classList.contains(`thy-nav-${size}`)).toBeTruthy();
            });
        }));
    });

    describe('custom title template', () => {
        let fixture!: ComponentFixture<TestTabsCustomTitleComponent>;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestTabsCustomTitleComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should support set custom title', () => {
            const tabElement = getDebugElement(fixture, '.thy-nav-item').nativeElement;
            expect(tabElement.innerText).toEqual('小龙虾🦞');
        });
    });

    describe('thyExtra', () => {
        let fixture!: ComponentFixture<TestTabsExtraComponent>;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestTabsExtraComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should set thyExtra successfully', () => {
            const extraDebugElement = getDebugElement(fixture, '.thy-nav-extra');
            expect(extraDebugElement).toBeTruthy();
            const extraElement = extraDebugElement.nativeElement;
            expect(extraElement.querySelector('button')).toBeTruthy();
        });
    });

    describe('thyPosition', () => {
        let fixture!: ComponentFixture<TestTabsPositionComponent>;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestTabsPositionComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should set thyPosition successfully', fakeAsync(() => {
            fixture.debugElement.componentInstance.position = 'top';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getTabsClassList().contains(`thy-tabs-top`)).toBeTruthy();

            fixture.debugElement.componentInstance.position = 'left';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getTabsClassList().contains(`thy-tabs-left`)).toBeTruthy();
        }));

        function getTabsClassList() {
            return fixture.debugElement.query(By.directive(ThyTabs)).nativeElement.classList;
        }
    });

    describe('thyActiveTab', () => {
        let fixture!: ComponentFixture<TestTabsActiveComponent>;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestTabsActiveComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should show right active tab when use activeTabId identifier', () => {
            const tabsInstance = getDebugElement(fixture, ThyTabs).componentInstance as ThyTabs;
            expect(tabsInstance.activeTabIndex()).toBe(1);

            const activeTab = fixture.debugElement.queryAll(By.css('.thy-nav-item.active'));
            const activeTabContents = fixture.debugElement.queryAll(By.css('.thy-tab-content'));
            expect(activeTab.length).toBe(1);

            const activeContent = activeTabContents.filter(item => item.styles.display !== 'none');
            expect(activeContent.length).toBe(1);
        });

        it('should set thyActiveTab successfully when reset activeTab', () => {
            const tabContent = fixture.debugElement.nativeNode.querySelector('.thy-tabs-content');
            const tabElement = tabContent.querySelectorAll('.thy-tab-content')[1];
            expect(tabElement.getAttribute('tabindex')).toEqual('0');
        });

        it('should set thyActiveTab successfully when thyActiveTab type is number', () => {
            fixture.debugElement.componentInstance.activeTab = 1;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const tabsInstance = getDebugElement(fixture, ThyTabs).componentInstance;
            expect(tabsInstance.activeTabIndex()).toEqual(1);
        });

        it('should set thyActiveTab successfully when thyAnimated', () => {
            fixture.debugElement.componentInstance.thyAnimated = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const tabContent = fixture.debugElement.nativeNode.querySelector('.thy-tabs-content');
            const tabElement = tabContent.querySelectorAll('.thy-tab-content')[1];
            expect(tabElement.getAttribute('tabindex')).toEqual('0');
        });
    });

    describe('add tab dynamically', () => {
        let fixture!: ComponentFixture<TestTabsDynamicAddComponent>;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestTabsDynamicAddComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should support add tab dynamically', fakeAsync(() => {
            const tabsInstance = getDebugElement(fixture, ThyTabs).componentInstance;
            expect(tabsInstance.tabs().length).toBe(3);

            fixture.debugElement.componentInstance.addTab();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(tabsInstance.tabs().length).toBe(4);
        }));

        it('should keep current thyActiveTab when add tab without setting active tab', fakeAsync(() => {
            const tabsInstance = getDebugElement(fixture, ThyTabs).componentInstance as ThyTabs;
            expect(tabsInstance.tabs().length).toBe(3);
            expect(tabsInstance.activeTabIndex()).toBe(0);

            fixture.debugElement.componentInstance.addTab();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            expect(tabsInstance.tabs().length).toBe(4);
            expect(tabsInstance.thyActiveTab()).toBe('tab1');
            expect(tabsInstance.activeTabIndex()).toBe(0);

            const tabContent = fixture.debugElement.nativeNode.querySelector('.thy-tabs-content');
            const tabElements = tabContent.querySelectorAll('.thy-tab-content');
            expect(tabElements[0].getAttribute('tabindex')).toEqual('0');
            expect(tabElements[3].getAttribute('tabindex')).not.toEqual('0');
        }));

        it('should set thyActiveTab successfully when add tab', fakeAsync(() => {
            const tabsInstance = getDebugElement(fixture, ThyTabs).componentInstance;
            expect(tabsInstance.tabs().length).toBe(3);

            fixture.debugElement.componentInstance.addTab(true);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            expect(tabsInstance.tabs().length).toBe(4);

            const tabContent = fixture.debugElement.nativeNode.querySelector('.thy-tabs-content');
            expect(!tabContent.style.marginLeft).toBeTruthy();

            const tabElement = tabContent.querySelectorAll('.thy-tab-content')[3];
            expect(tabElement.getAttribute('tabindex')).toEqual('0');
        }));

        it('should set thyActiveTab successfully when add tab and thyAnimated', fakeAsync(() => {
            const tabsInstance = getDebugElement(fixture, ThyTabs).componentInstance;
            expect(tabsInstance.tabs().length).toBe(3);

            fixture.debugElement.componentInstance.addTab(true);
            fixture.debugElement.componentInstance.thyAnimated = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            expect(tabsInstance.tabs().length).toBe(4);

            const tabContent = fixture.debugElement.nativeNode.querySelector('.thy-tabs-content');
            expect(tabContent.style.marginLeft === '-300%').toBeTruthy();

            const tabElement = tabContent.querySelectorAll('.thy-tab-content')[3];
            expect(tabElement.getAttribute('tabindex')).toEqual('0');
        }));
    });

    describe('thyDisabled', () => {
        let fixture!: ComponentFixture<TestTabsDisabledComponent>;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();

            fixture = TestBed.createComponent(TestTabsDisabledComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should set thyDisabled successfully', fakeAsync(() => {
            const spy = vi.fn().mockName('spy on tab click');
            const tabsInstance: ThyTabs = getDebugElement(fixture, ThyTabs).componentInstance;
            tabsInstance.thyActiveTab.subscribe((event: ThyTabActiveEvent) => {
                spy();
            });
            const tabElement = fixture.debugElement.queryAll(By.css('.thy-nav-item'))[1].nativeElement;
            dispatchFakeEvent(tabElement, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(spy).not.toHaveBeenCalled();
        }));
    });

    describe('thyAnimated', () => {
        let fixture!: ComponentFixture<TestTabsAnimatedComponent>;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            TestBed.compileComponents();
            fixture = TestBed.createComponent(TestTabsAnimatedComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should set animated successfully when thyAnimated was true', fakeAsync(() => {
            expect(document.querySelector('.thy-tabs-content-animated')).toBeTruthy();
            const tabContent = fixture.debugElement.nativeNode.querySelector('.thy-tabs-content');
            expect(tabContent.style.marginLeft === '0%').toBeTruthy();
            const tabElement = document.querySelectorAll('.thy-nav-item')[1];
            dispatchFakeEvent(tabElement, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(tabContent.style.marginLeft === '-100%').toBeTruthy();
        }));

        it('should emit index when tab has no id', () => {
            const tabsInstance: ThyTabs = getDebugElement(fixture, ThyTabs).componentInstance;
            const spy = vi.fn().mockName('active tab change');
            tabsInstance.thyActiveTab.subscribe(spy);
            const tabElement = fixture.debugElement.queryAll(By.css('.thy-nav-item'))[1].nativeElement;
            dispatchFakeEvent(tabElement, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(spy).toHaveBeenCalledWith(1);
        });

        it('should remove overflow:hidden when transitioning', fakeAsync(() => {
            const header = fixture.debugElement.nativeNode.querySelector('thy-tabs');
            const content = header.querySelector('.thy-tabs-content');
            const tabElement = document.querySelectorAll('.thy-nav-item')[1];
            dispatchFakeEvent(tabElement, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(header.style.overflow === 'hidden').toBeTruthy();

            content.dispatchEvent(createFakeEvent('transitionend'));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(header.style.overflow === '').toBeTruthy();
        }));
    });

    function getDebugElement(fixture: ComponentFixture<SafeAny>, selector: string | ComponentType<SafeAny>): DebugElement {
        if (typeof selector === 'string') {
            return fixture.debugElement.query(By.css(selector));
        } else {
            return fixture.debugElement.query(By.directive(selector));
        }
    }
});
