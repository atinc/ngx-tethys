import { Component, ViewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ThyStep, ThyStepper } from 'ngx-tethys/stepper';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

@Component({
    selector: 'thy-demo-stepper',
    template: `
        <thy-stepper [thySelectedIndex]="selectedIndex" [thySelected]="selectedStep" [thyShowStepHeader]="showStepHeader">
            <thy-step thyLabel="第一步" [thyIcon]="icon">
                <div class="demo-stepper-body first-step">
                    <button thyButton="primary">下一步</button>
                    <p>This is first description.</p>
                </div>
            </thy-step>
            <thy-step thyLabel="第二步" #step2>
                <div class="demo-stepper-body second-step">
                    <button thyButton="primary">下一步</button>
                    <a thyButton="default" thyAppearance="link">上一步</a>
                    <p>This is second description.</p>
                </div>
            </thy-step>
            <thy-step thyLabel="第三步">
                <div class="demo-stepper-body third-step">
                    <a thyButton="default" thyAppearance="link">上一步</a>
                    <p>This is third description.</p>
                </div>
            </thy-step>
        </thy-stepper>
    `,
    imports: [ThyStepper, ThyStep]
})
class ThyDemoStepperComponent {
    @ViewChild('step2', { static: true }) selectedStepperComponent!: ThyStep;
    showStepHeader = true;
    selectedIndex: number | undefined = 0;
    selectedStep: ThyStep | null = null;
    icon!: string;
    next() {}
    previous() {}
}

describe('ThyStepper', () => {
    let fixture!: ComponentFixture<ThyDemoStepperComponent>;
    let testComponent!: ThyDemoStepperComponent;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr()), provideAnimations()]
        });
        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyDemoStepperComponent);
        testComponent = fixture.componentInstance;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    });

    describe('stepper', () => {
        it('should create stepper component', () => {
            expect(testComponent).toBeTruthy();
        });

        it('should have class thy-stepper', () => {
            const stepper = fixture.debugElement.query(By.directive(ThyStepper));
            expect(stepper.nativeElement.classList.contains('thy-stepper')).toBeTruthy();
        });

        it('should show stepHeader', () => {
            const stepHeader = fixture.debugElement.query(By.css('.thy-stepper-header-container'));
            expect(stepHeader.componentInstance).toBeTruthy();
        });

        it('should hide stepHeader', () => {
            testComponent.showStepHeader = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const stepHeader = fixture.debugElement.query(By.css('.thy-stepper-header-container'));
            expect(stepHeader).toBeFalsy();
        });

        it('toggle step', () => {
            const stepper = fixture.debugElement.query(By.directive(ThyStepper)).componentInstance;
            stepper.next();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const secondStep = fixture.debugElement.query(By.css('.second-step'));
            expect(secondStep.componentInstance).toBeTruthy();
            stepper.previous();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const firstStep = fixture.debugElement.query(By.css('.first-step'));
            expect(firstStep.componentInstance).toBeTruthy();

            stepper.to(2);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(stepper.selectedIndex()).toEqual(2);
        });

        it('should success when select specify stepper', () => {
            testComponent.selectedStepperComponent.select();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(fixture.componentInstance.selectedStepperComponent).toEqual(testComponent.selectedStepperComponent);
        });

        it('should support thySelected', () => {
            const stepper = fixture.debugElement.query(By.directive(ThyStepper)).componentInstance;
            fixture.componentInstance.selectedStep = testComponent.selectedStepperComponent;
            fixture.componentInstance.selectedIndex = undefined;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(stepper.selected()).toEqual(testComponent.selectedStepperComponent);
        });

        it('should step-header support iconName', () => {
            const stepCompletedIcon = fixture.debugElement.query(By.css('.thy-stepper-header .thy-step-icon'));
            expect(stepCompletedIcon.nativeElement.classList.contains('thy-icon-check-circle')).toBeTruthy();

            fixture.componentInstance.icon = 'check-circle-fill';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(stepCompletedIcon.nativeElement.classList.contains('thy-icon-check-circle-fill')).toBeTruthy();
        });

        it('should render thyLabel on step header', () => {
            const labels = fixture.debugElement.queryAll(By.css('.thy-step-label')).map(item => item.nativeElement.textContent.trim());
            expect(labels).toEqual(['第一步', '第二步', '第三步']);
        });
    });

    describe('deprecated label', () => {
        it('should still render deprecated label on step header', () => {
            const deprecatedFixture = TestBed.createComponent(ThyDemoStepperDeprecatedLabelComponent);
            deprecatedFixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            deprecatedFixture.detectChanges();
            const labels = deprecatedFixture.debugElement
                .queryAll(By.css('.thy-step-label'))
                .map(item => item.nativeElement.textContent.trim());
            expect(labels).toEqual(['旧第一步', '旧第二步']);
        });

        it('should prefer thyLabel when both label and thyLabel are set', () => {
            const preferredFixture = TestBed.createComponent(ThyDemoStepperPreferredLabelComponent);
            preferredFixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            preferredFixture.detectChanges();
            const labels = preferredFixture.debugElement
                .queryAll(By.css('.thy-step-label'))
                .map(item => item.nativeElement.textContent.trim());
            expect(labels).toEqual(['新标签']);
        });
    });
});

@Component({
    selector: 'thy-demo-stepper-deprecated-label',
    template: `
        <thy-stepper>
            <thy-step label="旧第一步">
                <div class="demo-stepper-body">旧第一步内容</div>
            </thy-step>
            <thy-step label="旧第二步">
                <div class="demo-stepper-body">旧第二步内容</div>
            </thy-step>
        </thy-stepper>
    `,
    imports: [ThyStepper, ThyStep]
})
class ThyDemoStepperDeprecatedLabelComponent {}

@Component({
    selector: 'thy-demo-stepper-preferred-label',
    template: `
        <thy-stepper>
            <thy-step label="旧标签" thyLabel="新标签">
                <div class="demo-stepper-body">内容</div>
            </thy-step>
        </thy-stepper>
    `,
    imports: [ThyStepper, ThyStep]
})
class ThyDemoStepperPreferredLabelComponent {}
