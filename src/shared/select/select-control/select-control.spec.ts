import { provideHttpClient, withXhr } from '@angular/common/http';
import { Component, DebugElement, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, flush, flushMicrotasks, TestBed, tick, waitForAsync } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SelectOptionBase, ThySelectControl } from 'ngx-tethys/shared';
import { ThyFormControlSize } from 'ngx-tethys/core';
import { THY_TOOLTIP_DEFAULT_CONFIG_PROVIDER } from 'ngx-tethys/tooltip';

@Component({
    selector: 'thy-basic-select-control',
    template: `
        <thy-select-control
            [thyPlaceholder]="placeholder"
            [thyDisabled]="thyDisabled"
            [thyShowSearch]="thyShowSearch"
            [thySearchable]="thySearchable"
            [thySelectedOptions]="selectedOptions"
            [thyAllowClear]="thyAllowClear"
            [thyClearable]="thyClearable"
            [thySize]="thySize"
            [thyMultiple]="multiple"
            [thyPanelOpened]="thyPanelOpened"
            [thyBorderless]="borderless"
            [thyMaxTagCount]="thyMaxTagCount"
            (thyInputChange)="search($event)"></thy-select-control>
    `,
    imports: [ThySelectControl]
})
class BasicSelectControlComponent {
    placeholder = '选择你的值';

    thyDisabled = false;

    thyShowSearch = false;

    thySearchable = false;

    selectedOptions: SelectOptionBase | SelectOptionBase[] = null;

    thyAllowClear = true;

    thyClearable = false;

    thySize: ThyFormControlSize = 'md';

    multiple = false;

    thyPanelOpened = false;

    thyMaxTagCount = 0;

    borderless = false;

    readonly selectControlComponent = viewChild(ThySelectControl);

    search(value: string) {}
}

describe('ThySelectControl', () => {
    function configureThySelectControlTestingModule() {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr()), THY_TOOLTIP_DEFAULT_CONFIG_PROVIDER]
        }).compileComponents();
    }
    describe('core', () => {
        const testBaseOption: SelectOptionBase = { thyLabelText: '', thyRawValue: {}, thyValue: '' };

        beforeEach(waitForAsync(() => {
            configureThySelectControlTestingModule();
        }));

        describe('basic class', () => {
            let fixture!: ComponentFixture<BasicSelectControlComponent>;
            let selectElement!: HTMLElement;

            beforeEach(waitForAsync(() => {
                fixture = TestBed.createComponent(BasicSelectControlComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                selectElement = fixture.debugElement.query(By.css('.form-control')).nativeElement;
            }));

            it('should get correct class', () => {
                expect(selectElement).toBeTruthy();
                expect(selectElement.classList.contains('select-control')).toBeTruthy();
            });

            it('should get disable class when set thyDisabled', () => {
                fixture.componentInstance.thyDisabled = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(selectElement.classList.contains('disabled')).toBeTruthy();
            });

            it('should get search class when set showSearch', () => {
                fixture.componentInstance.thyShowSearch = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(selectElement.classList.contains('select-control-show-search')).toBeTruthy();
            });

            it('should get default size class and update it when set thySize', () => {
                expect(selectElement.classList.contains('form-control-md')).toBeTruthy();
                const size: ThyFormControlSize = 'lg';
                fixture.componentInstance.thySize = size;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                selectElement = fixture.debugElement.query(By.css('.form-control')).nativeElement;
                expect(selectElement.classList.contains('form-control-md')).not.toBeTruthy();
                expect(selectElement.classList.contains(`form-control-${size}`)).toBeTruthy();
            });

            it('should has borderless class name', fakeAsync(() => {
                fixture.componentInstance.borderless = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(selectElement.classList.contains('form-control-ghost')).toBeTruthy();
            }));
        });

        describe('placeholder', () => {
            let fixture!: ComponentFixture<BasicSelectControlComponent>;
            let selectElement!: HTMLElement;

            beforeEach(waitForAsync(() => {
                fixture = TestBed.createComponent(BasicSelectControlComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                selectElement = fixture.debugElement.query(By.css('.form-control')).nativeElement;
            }));

            it('should display custom placeholder value', () => {
                const textPlaceholderElement: HTMLElement = fixture.debugElement.query(By.css('.text-placeholder')).nativeElement;
                expect(textPlaceholderElement.innerText).toEqual(fixture.componentInstance.placeholder);
                expect(fixture.componentInstance.selectControlComponent().placeholderStyle().display).toEqual('block');
            });

            it('should hidden placeholder element when assign thySelectedOptions', () => {
                fixture.componentInstance.selectedOptions = [testBaseOption];
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(fixture.componentInstance.selectControlComponent().placeholderStyle().display).toEqual('none');
            });
        });

        describe('allowClear', () => {
            let fixture!: ComponentFixture<BasicSelectControlComponent>;
            let selectElement!: HTMLElement;

            beforeEach(waitForAsync(() => {
                fixture = TestBed.createComponent(BasicSelectControlComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                selectElement = fixture.debugElement.query(By.css('.form-control')).nativeElement;
            }));

            it('should render clear element when assign thyAllowClear to true', () => {
                let clearElement = fixture.debugElement.query(By.css('.select-control-clear'));
                expect(clearElement).not.toBeTruthy();

                fixture.componentInstance.thyAllowClear = true;
                fixture.componentInstance.selectedOptions = [testBaseOption];
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                clearElement = fixture.debugElement.query(By.css('.select-control-clear')).nativeElement;
                expect(clearElement).toBeTruthy();
            });

            it('should render clear element when assign thyClearable to true', () => {
                fixture.componentInstance.thyAllowClear = false;
                fixture.componentInstance.thyClearable = true;
                fixture.componentInstance.selectedOptions = [testBaseOption];
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const clearElement = fixture.debugElement.query(By.css('.select-control-clear'));
                expect(clearElement).toBeTruthy();
                expect(fixture.componentInstance.selectControlComponent()!.clearable()).toBe(true);
            });
        });

        describe('selected options', () => {
            let fixture!: ComponentFixture<BasicSelectControlComponent>;
            let selectElement!: HTMLElement;
            let component!: ThySelectControl;

            function setTagsContainer(offsetWidth: number, tagWidths: number[]) {
                vi.spyOn(component, 'tagsContainer').mockReturnValue({
                    nativeElement: {
                        offsetWidth,
                        querySelectorAll: () => tagWidths.map(w => ({ offsetWidth: w }))
                    }
                } as any);
            }

            beforeEach(waitForAsync(() => {
                fixture = TestBed.createComponent(BasicSelectControlComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                component = fixture.componentInstance.selectControlComponent();
                selectElement = fixture.debugElement.query(By.css('.form-control')).nativeElement;
            }));

            it('should clear input value when selected change', fakeAsync(() => {
                fixture.componentInstance.thyShowSearch = true;
                fixture.componentInstance.thyPanelOpened = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const typeValue = 'test';
                fixture.componentInstance.selectControlComponent().inputValue.set(typeValue);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const selectedOption1: SelectOptionBase = { thyLabelText: '', thyRawValue: {}, thyValue: '1' };
                const search = vi.spyOn(fixture.componentInstance, 'search').mockReturnValue(undefined);
                fixture.componentInstance.selectedOptions = selectedOption1;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                expect(fixture.componentInstance.selectControlComponent().inputValue()).toEqual('');
                expect(search).not.toHaveBeenCalled();
            }));

            it('should not clear input value when selected reset', fakeAsync(() => {
                fixture.componentInstance.thyShowSearch = true;
                fixture.componentInstance.thyPanelOpened = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const selectedOption1: SelectOptionBase = { thyLabelText: '', thyRawValue: {}, thyValue: '1' };
                fixture.componentInstance.selectedOptions = selectedOption1;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                const typeValue = 'test';
                fixture.componentInstance.selectControlComponent().inputValue.set(typeValue);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                fixture.componentInstance.selectedOptions = { ...selectedOption1 };
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                expect(fixture.componentInstance.selectControlComponent().inputValue()).toEqual(typeValue);
            }));

            it('should return correct selectedTags when isMultiple is false', () => {
                fixture.componentInstance.multiple = false;
                fixture.componentInstance.selectedOptions = testBaseOption;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(fixture.componentInstance.selectControlComponent().selectedTags()).toEqual([]);
            });

            it('should return correct selectedTags when isMultiple is true and selectedOptions is empty', () => {
                fixture.componentInstance.multiple = true;
                fixture.componentInstance.selectedOptions = [];
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(fixture.componentInstance.selectControlComponent().selectedTags()).toEqual([]);
            });

            it('should set visibleTagCount to selectedOptions.length if maxTagCount <= 0', () => {
                setTagsContainer(200, [60, 60]);
                vi.spyOn(component, 'thySelectedOptions').mockReturnValue([{ thyValue: 1 }, { thyValue: 2 }] as any);
                vi.spyOn(component, 'thyMaxTagCount').mockReturnValue(0);
                component['calculateVisibleTags']();
                expect(component.visibleTagCount()).toBe(2);
            });

            it('should set visibleTagCount to maxTagCount - 1 if maxTagCount > 0', () => {
                setTagsContainer(200, [60, 60, 60]);
                vi.spyOn(component, 'thySelectedOptions').mockReturnValue([{ thyValue: 1 }, { thyValue: 2 }, { thyValue: 3 }] as any);
                vi.spyOn(component, 'thyMaxTagCount').mockReturnValue(3);
                component['calculateVisibleTags']();
                expect(component.visibleTagCount()).toBe(2);
            });

            it('should calculate visibleTagCount based on available width when maxTagCount is auto', fakeAsync(() => {
                setTagsContainer(200, [60, 60, 60]);
                vi.spyOn(component, 'thySelectedOptions').mockReturnValue([{ thyValue: 1 }, { thyValue: 2 }, { thyValue: 3 }] as any);
                vi.spyOn(component, 'thyMaxTagCount').mockReturnValue('auto');
                component['calculateVisibleTags']();
                flushMicrotasks();
                // 200 - 46 - 3 = 151, each tag 64, can show 2 tags
                expect(component.visibleTagCount()).toBe(2);
            }));

            it('should always show at least one tag', fakeAsync(() => {
                setTagsContainer(50, [60, 60]);
                vi.spyOn(component, 'thySelectedOptions').mockReturnValue([{ thyValue: 1 }, { thyValue: 2 }] as any);
                vi.spyOn(component, 'thyMaxTagCount').mockReturnValue('auto');
                component['calculateVisibleTags']();
                flushMicrotasks();
                expect(component.visibleTagCount()).toBe(1);
            }));

            it('should not change visibleTagCount if container width is 0 (keep previous value)', () => {
                component.visibleTagCount.set(5);
                setTagsContainer(0, [60]);
                vi.spyOn(component, 'thySelectedOptions').mockReturnValue([{ thyValue: 1 }] as any);
                vi.spyOn(component, 'thyMaxTagCount').mockReturnValue('auto');
                component['calculateVisibleTags']();
                expect(component.visibleTagCount()).toBe(5);
            });
        });

        describe('search', () => {
            let fixture!: ComponentFixture<BasicSelectControlComponent>;
            let searchElement!: DebugElement;

            beforeEach(waitForAsync(() => {
                fixture = TestBed.createComponent(BasicSelectControlComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                searchElement = fixture.debugElement.query(By.css('.form-control.search-input-field'));
            }));

            it('should get disable class when set thyDisabled', () => {
                fixture.componentInstance.thyDisabled = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(searchElement.nativeElement.classList.contains('disabled')).toBeTruthy();
            });

            it('should call search methods when thyPanelOpened is false', fakeAsync(() => {
                fixture.componentInstance.thyShowSearch = true;
                fixture.componentInstance.thyPanelOpened = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const typeValue = 'test';
                fixture.componentInstance.selectControlComponent().inputValue.set(typeValue);
                const search = vi.spyOn(fixture.componentInstance, 'search').mockReturnValue(undefined);
                fixture.componentInstance.thyPanelOpened = false;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(100);
                expect(search).toHaveBeenCalledWith('');
            }));

            it('should call search methods when input value change', fakeAsync(() => {
                fixture.componentInstance.thyShowSearch = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const search = vi.spyOn(fixture.componentInstance, 'search').mockReturnValue(undefined);
                searchElement.nativeElement.value = '新值';
                searchElement.nativeElement.dispatchEvent(new Event('input'));
                expect(search).toHaveBeenCalledWith('新值');
            }));

            it('should show search input when thySearchable is true', () => {
                fixture.componentInstance.thySearchable = true;
                fixture.componentInstance.thyPanelOpened = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(fixture.debugElement.query(By.css('.search-input-field'))).toBeTruthy();
                expect(fixture.componentInstance.selectControlComponent()!.searchable()).toBe(true);
            });
        });
    });
});
