import { Component, DebugElement, OnInit, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ThyBadge, ThyBadgeModule } from 'ngx-tethys/badge';

@Component({
    selector: 'thy-badge-basic',
    template: `
        <thy-badge [thyCount]="count" [thyKeepShow]="isValueKeepShow" [thyColor]="color" [thyMaxCount]="maxCount" [thySize]="size">
            <div>WORKTILE</div>
        </thy-badge>
    `,
    imports: [ThyBadgeModule]
})
class BadgeBasicComponent implements OnInit {
    isValueKeepShow = false;

    count = 5;

    maxCount!: number;

    color!: string;

    size!: string;

    constructor() {}

    ngOnInit(): void {}
}

@Component({
    selector: 'thy-badge-content',
    template: `
        <thy-badge [thyContent]="content">
            <div>WORKTILE</div>
        </thy-badge>
    `,
    imports: [ThyBadgeModule]
})
class BadgeContentTestComponent implements OnInit {
    constructor() {}

    content = 'Worktile';

    ngOnInit(): void {}
}

@Component({
    selector: 'thy-badge-custom-color',
    template: ` <span thyBadge [thyCount]="5" [thyTextColor]="textColor" [thyBackgroundColor]="backgroundColor"></span> `,
    imports: [ThyBadgeModule]
})
class BadgeBasicCustomColorComponent implements OnInit {
    textColor = '#00ff00';

    backgroundColor = '#ff00ff';

    constructor() {}

    ngOnInit(): void {}
}

@Component({
    selector: 'thy-badge-deprecated-type',
    template: `
        <thy-badge [thyCount]="5" [thyType]="type">
            <div>WORKTILE</div>
        </thy-badge>
    `,
    imports: [ThyBadgeModule]
})
class BadgeDeprecatedTypeComponent {
    type = 'danger';
}

describe('thy-badge', () => {
    let testComponent!: any;
    let badgeElement!: HTMLElement;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        TestBed.compileComponents();
    });

    describe('basic', () => {
        let fixture!: ComponentFixture<BadgeBasicComponent>;
        let badgeComponent!: DebugElement;

        beforeEach(() => {
            fixture = TestBed.createComponent(BadgeBasicComponent);
            testComponent = fixture.debugElement.componentInstance;
            badgeComponent = fixture.debugElement.query(By.directive(ThyBadge));
            badgeElement = badgeComponent.nativeElement;
        });

        it('should create', () => {
            expect(fixture).toBeTruthy();
            expect(badgeComponent).toBeTruthy();
            expect(badgeElement).toBeTruthy();
        });

        it('should get correct thy-badge-container class', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(badgeElement.classList.contains('thy-badge-container')).toBe(true);
        });

        it('should span get basic correct class', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const badgeSpanElement = badgeComponent.nativeElement.children[0];
            expect(badgeSpanElement).toBeTruthy();
            expect(badgeSpanElement.classList.contains('thy-badge')).toBe(true);
            expect(badgeSpanElement.classList.contains('thy-badge-count')).toBe(true);
            expect(badgeSpanElement.classList.contains('thy-badge-md')).toBe(true);
            expect(badgeSpanElement.classList.contains('thy-badge-danger')).toBe(true);
            expect(badgeElement.classList.contains('thy-badge-wrapper')).toBe(true);
        });

        it('thyCount, should show set count success', () => {
            testComponent.count = 1;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const badgeSpanElement = badgeComponent.nativeElement.querySelector('.thy-badge');
            expect(badgeSpanElement.textContent).toBe(`1`);
            testComponent.count = 2;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(badgeSpanElement.textContent).toBe(`2`);
        });

        it('thyMaxCount, should set max count success', () => {
            testComponent.count = 100;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const badgeSpanElement = badgeComponent.nativeElement.querySelector('.thy-badge');
            expect(badgeSpanElement.textContent).toBe(`100`);
            testComponent.maxCount = 99;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(badgeSpanElement.textContent).toBe(`99+`);
        });

        it('thyKeepShow, should keep show badge when count is 0 and thyKeepShow is true', () => {
            testComponent.count = 0;
            testComponent.isValueKeepShow = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(badgeComponent.nativeElement.querySelector('.thy-badge')).toBeFalsy();
            testComponent.isValueKeepShow = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(badgeComponent.nativeElement.querySelector('.thy-badge')).toBeTruthy();
        });

        it('thyColor, should set color success', () => {
            ['primary', 'warning', 'default', 'danger', 'success'].forEach(color => {
                testComponent.color = color;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const badgeSpanElement = badgeComponent.nativeElement.querySelector('.thy-badge');
                expect(badgeSpanElement).toBeTruthy();
                expect(badgeSpanElement.classList.contains(`thy-badge-${color}`)).toBe(true);
            });
        });

        it('thySize, should set size success', () => {
            ['sm', 'lg'].forEach(size => {
                testComponent.size = size;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const badgeSpanElement = badgeComponent.nativeElement.querySelector('.thy-badge');
                expect(badgeSpanElement).toBeTruthy();
                expect(badgeSpanElement.classList.contains(`thy-badge-${size}`)).toBe(true);
            });
        });
    });

    describe('content', () => {
        let fixture!: ComponentFixture<BadgeContentTestComponent>;
        let badgeComponent!: DebugElement;

        beforeEach(() => {
            fixture = TestBed.createComponent(BadgeContentTestComponent);
            testComponent = fixture.debugElement.componentInstance;
            badgeComponent = fixture.debugElement.query(By.directive(ThyBadge));
            badgeElement = badgeComponent.nativeElement;
        });

        it('should create', () => {
            expect(fixture).toBeTruthy();
            expect(badgeComponent).toBeTruthy();
            expect(badgeElement).toBeTruthy();
        });

        it('thyContent, should set content success', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const badgeSpanElement = badgeElement.querySelector('.thy-badge')!;
            expect(badgeSpanElement.textContent).toBe(`Worktile`);
            testComponent.content = 'PingCode';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(badgeSpanElement.textContent).toBe(`PingCode`);
        });
    });

    describe('custom-color', () => {
        let fixture!: ComponentFixture<BadgeBasicCustomColorComponent>;
        let badgeComponent!: DebugElement;

        beforeEach(() => {
            fixture = TestBed.createComponent(BadgeBasicCustomColorComponent);
            testComponent = fixture.debugElement.componentInstance;
            badgeComponent = fixture.debugElement.query(By.directive(ThyBadge));
            badgeElement = badgeComponent.nativeElement;
        });

        it('should create', () => {
            expect(fixture).toBeTruthy();
            expect(badgeComponent).toBeTruthy();
            expect(badgeElement).toBeTruthy();
        });

        it('should set text color, backgroundColor success', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const badgeSpanElement = badgeComponent.nativeElement.children[0];
            expect(badgeSpanElement.style.color).toBe('rgb(0, 255, 0)');
            expect(badgeSpanElement.style.backgroundColor).toBe('rgb(255, 0, 255)');
        });

        it('should set built-in text color', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const badgeSpanElement = badgeComponent.nativeElement.children[0];
            ['primary', 'warning', 'default', 'secondary', 'danger', 'success', 'light', 'muted', 'secondary', 'desc'].forEach(color => {
                fixture.componentInstance.textColor = color;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(badgeSpanElement.style.color).toBe('');
                expect(badgeSpanElement.classList.contains(`text-${color}`)).toBeTruthy();
            });
        });

        it('should set built-in background color', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const badgeSpanElement = badgeComponent.nativeElement.children[0];
            ['primary', 'warning', 'default', 'secondary', 'danger', 'success', 'light'].forEach(color => {
                fixture.componentInstance.backgroundColor = color;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(badgeSpanElement.style.backgroundColor).toBe('');
                expect(badgeSpanElement.classList.contains(`bg-${color}`)).toBeTruthy();
            });
        });
    });

    describe('deprecated api', () => {
        let fixture!: ComponentFixture<BadgeDeprecatedTypeComponent>;
        let badgeComponent!: DebugElement;

        beforeEach(() => {
            fixture = TestBed.createComponent(BadgeDeprecatedTypeComponent);
            badgeComponent = fixture.debugElement.query(By.directive(ThyBadge));
        });

        it('should still work with thyType', () => {
            ['primary', 'warning', 'default', 'danger', 'success'].forEach(type => {
                fixture.componentInstance.type = type;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const badgeSpanElement = badgeComponent.nativeElement.querySelector('.thy-badge');
                expect(badgeSpanElement).toBeTruthy();
                expect(badgeSpanElement.classList.contains(`thy-badge-${type}`)).toBe(true);
            });
        });
    });
});
