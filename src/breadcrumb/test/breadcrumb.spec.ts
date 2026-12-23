import { fakeAsync, TestBed, ComponentFixture } from '@angular/core/testing';
import { ThyBreadcrumbItem, ThyBreadcrumb } from 'ngx-tethys/breadcrumb';
import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { By } from '@angular/platform-browser';
import { ThyIcon } from 'ngx-tethys/icon';
import { provideHttpClient, withXhr } from '@angular/common/http';

@Component({
    selector: 'thy-demo-breadcrumb-basic',
    template: `
        <thy-breadcrumb [thyIcon]="thyName" [thySeparator]="thySeparator">
            <thy-breadcrumb-item><span>首页</span></thy-breadcrumb-item>
            <thy-breadcrumb-item>
                <a href="javascript:;">产品研发部</a>
            </thy-breadcrumb-item>
            <thy-breadcrumb-item>
                <a href="javascript:;">架构</a>
            </thy-breadcrumb-item>
            <thy-breadcrumb-item>
                <a href="javascript:;">基础 <thy-icon thyName="angle-down"></thy-icon></a>
            </thy-breadcrumb-item>
        </thy-breadcrumb>
    `,
    imports: [ThyBreadcrumb, ThyBreadcrumbItem, ThyIcon]
})
class ThyDemoBreadcrumbBasicComponent {
    thyName = `folder-fill`;
    thySeparator = ``;
}

describe('ThyBreadcrumb', () => {
    let fixture!: ComponentFixture<ThyDemoBreadcrumbBasicComponent>;
    let basicTestComponent!: ThyDemoBreadcrumbBasicComponent;
    let breadcrumbComponent!: DebugElement;
    let breadcrumbItems!: DebugElement[];

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });

        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyDemoBreadcrumbBasicComponent);
        basicTestComponent = fixture.debugElement.componentInstance;
        breadcrumbItems = fixture.debugElement.queryAll(By.directive(ThyBreadcrumbItem));
        breadcrumbComponent = fixture.debugElement.query(By.directive(ThyBreadcrumb));
    });

    function assertBreadcrumbComponentAndItemsClass() {
        expect(breadcrumbComponent.nativeElement.classList.contains('thy-breadcrumb')).toBe(true);
        expect(breadcrumbItems.every(item => item.nativeElement.classList.contains('thy-breadcrumb-item'))).toBe(true);
    }

    function assertBreadcrumbIconClass(expectedIconClass?: string) {
        const breadcrumbIcon = breadcrumbComponent.nativeElement.children[0];
        expect(breadcrumbIcon).toBeTruthy();
        expect(breadcrumbIcon.classList.contains(`thy-breadcrumb-icon`)).toBe(true);
        const iconElement = breadcrumbIcon.children[0];
        expect(iconElement).toBeTruthy();
        if (expectedIconClass.includes('wtf')) {
            expect(iconElement.classList.contains(`wtf`)).toBe(true);
            expect(iconElement.classList.contains(expectedIconClass)).toBe(
                true,
                `expectedIconClass is ${expectedIconClass}, but actual is ${iconElement.classList}`
            );
        } else {
            expect(iconElement.classList.contains(`thy-icon`)).toBe(true);
            expect(iconElement.classList.contains(`thy-icon-${expectedIconClass}`)).toBe(
                true,
                `expectedIconClass is thy-icon-${expectedIconClass}, but actual is ${iconElement.classList}`
            );
        }
    }

    it('should have correct class', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        assertBreadcrumbComponentAndItemsClass();
        assertBreadcrumbIconClass(`folder-fill`);
        expect(breadcrumbComponent.nativeElement.classList.contains('thy-breadcrumb-separator')).toBe(false);
    });

    it('should have correct class when change icon name', () => {
        basicTestComponent.thyName = `folder-open-fill`;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        assertBreadcrumbComponentAndItemsClass();
        assertBreadcrumbIconClass(`folder-open-fill`);
    });

    it('should have correct class when icon with wtf', () => {
        basicTestComponent.thyName = `wtf wtf-folder1`;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        assertBreadcrumbComponentAndItemsClass();
        assertBreadcrumbIconClass(`wtf-folder1`);
    });

    it('should have not icon element when icon is null', () => {
        basicTestComponent.thyName = ``;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const breadcrumbIcon = breadcrumbComponent.nativeElement.querySelector(`thy-breadcrumb-icon`);
        expect(breadcrumbIcon).toBeNull();
    });

    it('should have correct class when separator is backslash or backslash or vertical-line', () => {
        ['backslash', 'backslash', 'vertical-line'].forEach(separator => {
            basicTestComponent.thySeparator = separator;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(breadcrumbComponent.nativeElement.classList.contains('thy-breadcrumb-separator')).toBe(true);
            expect(breadcrumbComponent.nativeElement.classList.contains(`thy-breadcrumb-separator-${separator}`)).toBe(true);
        });
    });

    it('should have correct class when separator is null', () => {
        basicTestComponent.thySeparator = ``;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        assertBreadcrumbComponentAndItemsClass();
    });
});
