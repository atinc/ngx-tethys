import { OverlayContainer } from '@angular/cdk/overlay';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, flush, inject, TestBed, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ThyLocaleType } from 'ngx-tethys/i18n';
import { dispatchMouseEvent } from 'ngx-tethys/testing';
import { TinyDate } from 'ngx-tethys/util';
import { ThyDatePickerModule } from 'ngx-tethys/date-picker';
import { provideAnimations } from '@angular/platform-browser/animations';

describe('ThyQuarterPickerComponent', () => {
    let fixture!: ComponentFixture<TestQuarterPickerComponent>;
    let fixtureInstance!: TestQuarterPickerComponent;
    let debugElement!: DebugElement;
    let overlayContainer!: OverlayContainer;
    let overlayContainerElement!: HTMLElement;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr()), provideAnimations()]
        });

        TestBed.compileComponents();
    }));

    beforeEach(() => {
        TinyDate.setDefaultLocale(ThyLocaleType.enUs);
        fixture = TestBed.createComponent(TestQuarterPickerComponent);
        fixtureInstance = fixture.componentInstance;
        debugElement = fixture.debugElement;
    });

    beforeEach(inject([OverlayContainer], (oc: OverlayContainer) => {
        overlayContainer = oc;
        overlayContainerElement = oc.getContainerElement();
    }));

    const defaultLocale = TinyDate.getDefaultLocale().locale;

    afterEach(() => {
        overlayContainer.ngOnDestroy();
        TinyDate.setDefaultLocale(defaultLocale);
    });

    describe('general api testing', () => {
        it('should open by click and close by at outside', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            expect(getPickerContainer()).not.toBeNull();

            dispatchMouseEvent(queryFromOverlay('.cdk-overlay-backdrop'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerContainer()).toBeNull();
        }));

        it('should support thyAllowClear and work properly', fakeAsync(() => {
            const clearBtnSelector = By.css('thy-picker .thy-calendar-picker-clear .thy-icon');
            const date = new Date();
            fixtureInstance.thyValue = date;
            fixtureInstance.thyAllowClear = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(debugElement.query(clearBtnSelector)).toBeFalsy();

            fixtureInstance.thyAllowClear = true;
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(fixtureInstance.thyValue).toBe(date);
            expect(debugElement.query(clearBtnSelector)).toBeDefined();

            const thyOnChange = vi.spyOn(fixtureInstance, 'modelValueChange').mockReturnValue(undefined);
            debugElement.query(clearBtnSelector).nativeElement.click();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(fixtureInstance.thyValue).toBeNull();
            expect(thyOnChange).toHaveBeenCalledWith(null);
            expect(debugElement.query(clearBtnSelector)).toBeFalsy();
            flush();
        }));

        it('should support thyDisabled', fakeAsync(() => {
            // Make sure picker clear button shown up
            fixtureInstance.thyValue = new Date();

            fixtureInstance.thyDisabled = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(debugElement.query(By.css('thy-picker .thy-input-disabled'))).toBeDefined();

            fixtureInstance.thyDisabled = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(debugElement.query(By.css('.thy-picker .thy-input-disabled'))).toBeNull();
        }));

        it('should support thyDisabledDate', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixtureInstance.thyValue = new Date('2023-2-11'); // Q1
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixtureInstance.thyDisabledDate = (date: Date) => {
                return date > new Date('2023-3-1');
            };
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const allDisabledCells = queryFromOverlay('.thy-calendar-quarter-panel-cell-disabled');
            expect(allDisabledCells.textContent).toContain('Q2');
            flush();
        }));

        it('should make a quarter with some enabled days selectable (not fully disabled)', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2023-2-11'); // Q1
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            // 2023-03-01 之后禁用，Q1 内（如 2023-01-01）仍有可选日，因此 Q1 可选；Q2 起整季禁用
            fixtureInstance.thyDisabledDate = (date: Date) => {
                return date > new Date('2023-3-1');
            };
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            const q1Cell = getQuarterCell('Q1');
            expect(q1Cell.classList.contains('thy-calendar-quarter-panel-cell-disabled')).toBe(false);
            const q2Cell = getQuarterCell('Q2');
            expect(q2Cell.classList.contains('thy-calendar-quarter-panel-cell-disabled')).toBe(true);
            flush();
        }));

        it('should clamp value into enabled days when choosing a partially disabled quarter', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2023-8-11'); // Q3
            // 2023-07-10 之后禁用，Q3（2023-07-01 ~ 2023-09-30）内 07-01~07-10 可选
            fixtureInstance.thyDisabledDate = (date: Date) => {
                return date > new Date('2023-7-10');
            };
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const thyOnChange = vi.spyOn(fixtureInstance, 'modelValueChange').mockReturnValue(undefined);
            openPickerByClickTrigger();
            dispatchMouseEvent(getQuarterCell('Q3'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(thyOnChange).toHaveBeenCalled();
            // 期望收敛到季内首个可选日 2023-07-10
            const result = new Date(((vi.mocked(thyOnChange).mock.lastCall as any[])[0] as number) * 1000);
            expect(result.getFullYear()).toBe(2023);
            expect(new TinyDate(result).getQuarter()).toBe(3);
            expect(result.getDate()).toBe(10);
            flush();
        }));

        it('should support thyPlaceholder', () => {
            const featureKey = (fixtureInstance.thyPlaceholder = 'TEST_PLACEHOLDER');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().getAttribute('placeholder')).toBe(featureKey);
        });

        it('should support modelValueChange', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixtureInstance.thyValue = new Date('2018-11-1');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const thyOnChange = vi.spyOn(fixtureInstance, 'modelValueChange').mockReturnValue(undefined);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();

            const cell = getFirstQuarterCell(); // Use the first cell
            const cellText = 1;
            dispatchMouseEvent(cell, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(thyOnChange).toHaveBeenCalled();
            const result = (vi.mocked(thyOnChange).mock.calls[0] as Date[])[0];
            expect(new TinyDate(result).getQuarter()).toBe(cellText);
        }));

        it('should support thyDateChange', fakeAsync(() => {
            const thyDateChange = vi.spyOn(fixtureInstance, 'thyDateChange').mockReturnValue(undefined);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            const cell = getFirstQuarterCell();
            dispatchMouseEvent(cell, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(thyDateChange).toHaveBeenCalled();
        }));
    });

    describe('panel switch and move forward/afterward', () => {
        it('should support year panel changes', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2023-11');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            // Click year select to show year panel
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-month-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-year')).toBeDefined();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent).toContain('2020');
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent).toContain('2029');
            // Goto previous year
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-prev-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent).toContain('2010');
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent).toContain('2019');
            // Goto next year * 2
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent).toContain('2030');
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent).toContain('2039');
        }));

        it('should support decade panel changes', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixtureInstance.thyValue = new Date('2023-12-11');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            // Click to show decade panel
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-month-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(queryFromOverlay('.thy-calendar-decade')).toBeDefined();
            // Goto previous decade
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-prev-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-decade-btn').textContent).toContain('1900');
            expect(queryFromOverlay('.thy-calendar-decade-btn').textContent).toContain('1999');
            // Goto next decade * 2
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-decade-btn').textContent).toContain('2100');
            expect(queryFromOverlay('.thy-calendar-decade-btn').textContent).toContain('2199');
        }));

        it('should set correct cell selected', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2023-12-12');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            expect(getSelectedQuarterCell().textContent.trim()).toBe('Q4');
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSelectedQuarterCell()).toBeNull();
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-prev-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSelectedQuarterCell().textContent.trim()).toBe('Q4');
        }));
    });

    ///////////////

    function getPickerContainer(): HTMLElement {
        return queryFromOverlay('.thy-calendar-picker-container') as HTMLElement;
    }

    function queryFromOverlay(selector: string): HTMLElement {
        return overlayContainerElement.querySelector(selector) as HTMLElement;
    }

    function getFirstQuarterCell(): HTMLElement {
        return queryFromOverlay('.thy-calendar-quarter td.thy-calendar-quarter-panel-cell') as HTMLElement;
    }

    function getQuarterCell(label: string): HTMLElement {
        const cells = Array.from(
            overlayContainerElement.querySelectorAll('.thy-calendar-quarter td.thy-calendar-quarter-panel-cell')
        ) as HTMLElement[];
        return cells.find(cell => (cell.textContent || '').trim() === label) as HTMLElement;
    }

    function openPickerByClickTrigger(): void {
        dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    }

    function getPickerTriggerWrapper(): HTMLInputElement {
        return debugElement.query(By.css('thy-picker .thy-calendar-picker')).nativeElement as HTMLInputElement;
    }

    function getPickerTrigger(): HTMLInputElement {
        return debugElement.query(By.css('thy-picker input.thy-calendar-picker-input')).nativeElement as HTMLInputElement;
    }

    function getSelectedQuarterCell(): HTMLElement {
        return queryFromOverlay('tbody.thy-calendar-quarter-panel-tbody td.thy-calendar-quarter-panel-selected-cell') as HTMLElement;
    }
});

@Component({
    template: `
        <thy-quarter-picker
            #thyQuarterPicker
            class="d-block w-50 mb-3"
            [(ngModel)]="thyValue"
            (ngModelChange)="modelValueChange($event)"
            [thyAllowClear]="thyAllowClear"
            [thyDisabled]="thyDisabled"
            [thyDisabledDate]="thyDisabledDate"
            (thyDateChange)="thyDateChange($event)"
            [thyPlaceholder]="thyPlaceholder">
        </thy-quarter-picker>
    `,
    imports: [ThyDatePickerModule, FormsModule]
})
class TestQuarterPickerComponent {
    thyAllowClear!: boolean;
    thyDisabled!: boolean;
    thyDisabledDate!: (d: Date) => boolean;
    thyPlaceholder: string = '请选择季度';
    thyPanelClassName!: string;
    thyValue!: Date;
    thyOpen!: boolean;
    modelValueChange(_event?: unknown): void {}
    thyDateChange(_event?: unknown): void {}
}
