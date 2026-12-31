import { ThyInputSearch, ThyInputModule } from 'ngx-tethys/input';
import {
    bypassSanitizeProvider,
    dispatchFakeEvent,
    dispatchKeyboardEvent,
    injectDefaultSvgIconSet,
    typeInElement
} from 'ngx-tethys/testing';
import { keycodes } from 'ngx-tethys/util';
import { OverlayContainer } from '@angular/cdk/overlay';
import { Platform } from '@angular/cdk/platform';

import { Component, DebugElement, viewChild, viewChildren, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, flush, inject, TestBed, tick, waitForAsync } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ThyOptionModule, ThyOption } from 'ngx-tethys/shared';
import { ThyAutocomplete, ThyAutocompleteTriggerDirective, ThyAutocompleteModule } from 'ngx-tethys/autocomplete';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { ThyFormControlAppearance } from 'ngx-tethys/core';

@Component({
    selector: 'thy-basic-autocomplete',
    template: `
        <div>
            <input
                class="autocomplete-trigger"
                thyInput
                thyAutocompleteTrigger
                [(ngModel)]="value"
                [placeholder]="placeholder"
                [thyAutocomplete]="auto"
                [thyAutocompleteWidth]="500"
                (ngModelChange)="valueChange($event)" />
            <thy-autocomplete
                #auto
                [thyEmptyText]="'没有搜索到任何数据'"
                [thyAutoActiveFirstOption]="autoActiveFirstOption"
                (thyOpened)="opened()">
                @for (item of foods; track $index) {
                    <thy-option [thyLabelText]="item.viewValue" [thyValue]="item.value"></thy-option>
                }
            </thy-autocomplete>
        </div>
    `,
    imports: [FormsModule, ThyOptionModule, ThyInputModule, ThyAutocompleteModule]
})
class BasicSelectComponent {
    openedSpy = vi.fn().mockName('opened event spy callback');

    value = '';

    placeholder = '';

    autoActiveFirstOption!: boolean;

    foods: any[] = [
        { value: 'steak-0', viewValue: 'Steak' },
        { value: 'pizza-1', viewValue: 'Pizza' },
        { value: 'tacos-2', viewValue: 'Tacos', disabled: true },
        { value: 'sandwich-3', viewValue: 'Sandwich' },
        { value: 'chips-4', viewValue: 'Chips' },
        { value: 'eggs-5', viewValue: 'Eggs' },
        { value: 'pasta-6', viewValue: 'Pasta' },
        { value: null, viewValue: 'Sushi' }
    ];

    readonly autocomplete = viewChild.required(ThyAutocomplete);
    readonly autocompleteDirective = viewChild.required(ThyAutocompleteTriggerDirective);
    readonly options = viewChildren(ThyOption);

    opened() {
        this.openedSpy();
    }

    valueChange(event: string) {}
}

@Component({
    selector: 'thy-appearance-autocomplete',
    template: `
        <div>
            <input class="form-control" [thyAutocomplete]="auto" [thyAppearance]="appearance" />
            <thy-autocomplete #auto>
                @for (item of foods; track $index) {
                    <thy-option [thyLabelText]="item.viewValue" [thyValue]="item.value"></thy-option>
                }
            </thy-autocomplete>
        </div>
    `,
    imports: [ThyOptionModule, ThyAutocompleteModule]
})
class AppearanceAutocompleteComponent {
    appearance: ThyFormControlAppearance | undefined = 'outline';

    foods: {
        value: string;
        viewValue: string;
    }[] = [
        { value: 'steak-0', viewValue: 'Steak' },
        { value: 'pizza-1', viewValue: 'Pizza' }
    ];
}

@Component({
    selector: 'thy-input-search-autocomplete',
    template: `
        <div>
            <thy-input-search
                [(ngModel)]="value"
                [thyAutocomplete]="auto"
                [thyIsFocusOpen]="isFocusOpen"
                (ngModelChange)="valueChange($event)"></thy-input-search>
            <thy-autocomplete #auto>
                @for (item of foods; track $index) {
                    <thy-option [thyLabelText]="item.viewValue" [thyValue]="item.value"></thy-option>
                }
            </thy-autocomplete>
        </div>
    `,
    imports: [FormsModule, ThyInputModule, ThyOptionModule, ThyAutocompleteModule]
})
class InputSearchSelectComponent {
    value = '';

    isFocusOpen = true;

    foods: {
        value: string;
        viewValue: string;
    }[] = [
        { value: 'steak-0', viewValue: 'Steak' },
        { value: 'pizza-1', viewValue: 'Pizza' }
    ];

    readonly autocomplete = viewChild.required(ThyAutocomplete);
    readonly options = viewChildren(ThyOption);

    valueChange(event: string) {}
}

describe('ThyAutocomplete', () => {
    let overlayContainer: OverlayContainer;
    let overlayContainerElement: HTMLElement;

    function configureThyCustomSelectTestingModule(declarations: any[]) {
        TestBed.configureTestingModule({
            providers: [bypassSanitizeProvider, provideHttpClient(withXhr()), provideAnimations()]
        }).compileComponents();

        inject([OverlayContainer, Platform], (oc: OverlayContainer, p: Platform) => {
            overlayContainer = oc;
            overlayContainerElement = oc.getContainerElement();
        })();

        injectDefaultSvgIconSet();
    }

    afterEach(() => {
        overlayContainer.ngOnDestroy();
    });

    describe('core', () => {
        beforeEach(waitForAsync(() => {
            configureThyCustomSelectTestingModule([BasicSelectComponent, InputSearchSelectComponent, AppearanceAutocompleteComponent]);
        }));

        describe('panel', () => {
            let fixture!: ComponentFixture<BasicSelectComponent>;
            let trigger!: HTMLElement;

            beforeEach(fakeAsync(() => {
                fixture = TestBed.createComponent(BasicSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(100);
                trigger = fixture.debugElement.query(By.css('input')).nativeElement;
            }));

            it('should component be created', fakeAsync(() => {
                expect(fixture.componentInstance).toBeTruthy();
                expect(fixture.componentInstance.autocomplete().dropDownClass).toEqual({
                    'thy-select-dropdown': true,
                    'thy-select-dropdown-single': true
                });
            }));

            it('should open the panel when trigger focused', fakeAsync(() => {
                expect(fixture.componentInstance.autocomplete().isOpened).toBe(false);
                dispatchFakeEvent(trigger, 'focusin');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                expect(fixture.componentInstance.autocomplete().isOpened).toBe(true);
                expect(overlayContainerElement.textContent).toContain('Steak');
                expect(overlayContainerElement.textContent).toContain('Pizza');
                expect(overlayContainerElement.textContent).toContain('Tacos');
            }));

            it('should open the panel when type char in trigger input', fakeAsync(() => {
                expect(fixture.componentInstance.autocomplete().isOpened).toBe(false);
                typeInElement('aa', trigger as HTMLInputElement);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                expect(fixture.componentInstance.autocomplete().isOpened).toBe(true);
                expect(overlayContainerElement.textContent).toContain('Steak');
                expect(overlayContainerElement.textContent).toContain('Pizza');
                expect(overlayContainerElement.textContent).toContain('Tacos');
            }));

            it('should emit opened event when the panel opened', fakeAsync(() => {
                dispatchFakeEvent(trigger, 'focusin');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                expect(fixture.componentInstance.openedSpy).toHaveBeenCalled();
            }));

            it('should onKeydown be called when focusin and keydown', fakeAsync(() => {
                dispatchFakeEvent(trigger, 'focusin');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);

                const keydownSpy = vi.spyOn(fixture.componentInstance.autocompleteDirective(), 'onKeydown').mockReturnValue(undefined);
                dispatchKeyboardEvent(trigger, 'keydown', keycodes.DOWN_ARROW);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                expect(keydownSpy).toHaveBeenCalled();

                const clickOutsideSpy = vi
                    .spyOn(fixture.componentInstance.autocompleteDirective() as any, 'setValueAndClose')
                    .mockReturnValue(undefined);
                dispatchFakeEvent(document, 'click', false);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                expect(clickOutsideSpy).toHaveBeenCalled();
            }));

            it('should get correct activeItem  when keydown DOWN_ARROW and ENTER', fakeAsync(() => {
                dispatchFakeEvent(trigger, 'focusin');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);

                fixture.componentInstance.autocompleteDirective()['autocompleteRef'].updatePosition();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);

                const autocompleteDirective = fixture.componentInstance.autocompleteDirective();
                const activeItem = autocompleteDirective.thyAutocomplete()?.keyManager?.activeItem;
                expect(activeItem).toBeFalsy();

                dispatchKeyboardEvent(trigger, 'keydown', keycodes.DOWN_ARROW);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                const newActiveItem = autocompleteDirective.thyAutocomplete()?.keyManager?.activeItem;
                expect(newActiveItem?.thyLabelText()).toContain('Steak');

                const selectViaInteractionSpy = vi
                    .spyOn(autocompleteDirective.activeOption(), 'selectViaInteraction')
                    .mockReturnValue(undefined);
                const resetActiveItemSpy = vi.spyOn(autocompleteDirective as any, 'resetActiveItem').mockReturnValue(undefined);
                dispatchKeyboardEvent(trigger, 'keydown', keycodes.ENTER);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                expect(selectViaInteractionSpy).toHaveBeenCalled();
                expect(resetActiveItemSpy).toHaveBeenCalled();
            }));

            it('should get highlight activeItem  when thyAutoActiveFirstOption is true', fakeAsync(() => {
                fixture.componentInstance.autoActiveFirstOption = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);

                dispatchFakeEvent(trigger, 'focusin');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);

                const autocompleteDirective = fixture.componentInstance.autocompleteDirective();
                const activeItem = autocompleteDirective.thyAutocomplete()?.keyManager?.activeItem;
                expect(activeItem).toBeTruthy();

                dispatchKeyboardEvent(trigger, 'keydown', keycodes.DOWN_ARROW);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                const newActiveItem = autocompleteDirective.thyAutocomplete()?.keyManager?.activeItem;
                expect(newActiveItem?.thyLabelText()).toContain('Pizza');
            }));

            it('should openPanel be called when keydown DOWN_ARROW not focusin', fakeAsync(() => {
                const openPanelSpy = vi.spyOn(fixture.componentInstance.autocompleteDirective(), 'openPanel').mockReturnValue(undefined);
                dispatchKeyboardEvent(trigger, 'keydown', keycodes.DOWN_ARROW);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                expect(openPanelSpy).toHaveBeenCalled();
            }));

            it('should openPanel when keydown DOWN_ARROW not focusin', fakeAsync(() => {
                dispatchKeyboardEvent(trigger, 'keydown', keycodes.DOWN_ARROW);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                expect(fixture.componentInstance.autocompleteDirective().panelOpened).toBe(true);

                const resetActiveItemSpy = vi
                    .spyOn(fixture.componentInstance.autocompleteDirective() as any, 'resetActiveItem')
                    .mockReturnValue(undefined);
                dispatchKeyboardEvent(trigger, 'keydown', keycodes.ESCAPE);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                expect(resetActiveItemSpy).toHaveBeenCalled();
            }));

            it('should select correct option when keydown focusin and UP_ARROW', fakeAsync(() => {
                dispatchFakeEvent(trigger, 'focusin');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);

                dispatchKeyboardEvent(trigger, 'keydown', keycodes.UP_ARROW);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);

                dispatchKeyboardEvent(trigger, 'keydown', keycodes.ENTER);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);

                expect(overlayContainerElement.textContent).not.toContain('Sushi');
            }));

            it('should close the panel when option is clicked', fakeAsync(() => {
                dispatchFakeEvent(trigger, 'focusin');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                const option = overlayContainerElement.querySelector('thy-option-render') as HTMLElement;
                option.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                expect(fixture.componentInstance.autocomplete().isOpened).toBe(false);
                expect(overlayContainerElement.textContent).not.toContain('Steak');
            }));

            it('should preserve the input value when an open option is clicked after disabling', fakeAsync(() => {
                const input = trigger as HTMLInputElement;
                input.value = 'Original';
                dispatchFakeEvent(input, 'focusin');
                fixture.detectChanges();
                tick(500);

                input.disabled = true;
                const option = overlayContainerElement.querySelector('thy-option-render') as HTMLElement;
                option.click();
                fixture.detectChanges();
                flush();

                expect(input.value).toBe('Original');
                expect(fixture.componentInstance.autocomplete().isOpened).toBe(false);
            }));

            it('should emit closed event when the panel close', fakeAsync(() => {
                const closedSpy = vi.fn().mockName('closed event spy callback');
                fixture.componentInstance.autocomplete().thyClosed.subscribe(() => {
                    closedSpy();
                });
                dispatchFakeEvent(trigger, 'focusin');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                expect(closedSpy).not.toHaveBeenCalled();
                const option = overlayContainerElement.querySelector('thy-option-render') as HTMLElement;
                option.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                expect(closedSpy).toHaveBeenCalled();
            }));
        });

        describe('appearance', () => {
            let fixture!: ComponentFixture<AppearanceAutocompleteComponent>;
            let trigger!: HTMLElement;

            beforeEach(fakeAsync(() => {
                fixture = TestBed.createComponent(AppearanceAutocompleteComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(100);
                trigger = fixture.debugElement.query(By.css('input')).nativeElement;
            }));

            it('should use outline appearance by default', () => {
                expect(trigger.classList.contains('form-control-subtle')).toBe(false);
                expect(trigger.classList.contains('form-control-ghost')).toBe(false);
            });

            it('should add form-control-subtle when thyAppearance is subtle', () => {
                fixture.componentInstance.appearance = 'subtle';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(trigger.classList.contains('form-control-subtle')).toBe(true);
                expect(trigger.classList.contains('form-control-ghost')).toBe(false);
            });

            it('should add form-control-ghost when thyAppearance is ghost', () => {
                fixture.componentInstance.appearance = 'ghost';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(trigger.classList.contains('form-control-ghost')).toBe(true);
                expect(trigger.classList.contains('form-control-subtle')).toBe(false);
            });

            it('should use outline appearance when thyAppearance is undefined', () => {
                fixture.componentInstance.appearance = undefined;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(trigger.classList.contains('form-control-subtle')).toBe(false);
                expect(trigger.classList.contains('form-control-ghost')).toBe(false);
            });
        });

        describe('input-search', () => {
            let fixture!: ComponentFixture<InputSearchSelectComponent>;
            let debugSearchElement!: DebugElement;

            beforeEach(fakeAsync(() => {
                fixture = TestBed.createComponent(InputSearchSelectComponent);
                debugSearchElement = fixture.debugElement.query(By.directive(ThyInputSearch));
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(100);
            }));

            it('should component be created', fakeAsync(() => {
                expect(fixture.componentInstance).toBeTruthy();
                expect(fixture.componentInstance.autocomplete().dropDownClass).toEqual({
                    'thy-select-dropdown': true,
                    'thy-select-dropdown-single': true
                });
            }));

            it('should close the panel when option is clicked', fakeAsync(() => {
                dispatchFakeEvent(debugSearchElement.nativeElement, 'focusin');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                const option = overlayContainerElement.querySelector('thy-option-render') as HTMLElement;
                option.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                expect(fixture.componentInstance.autocomplete().isOpened).toBe(false);
                expect(debugSearchElement.nativeElement.querySelector('input').value).toEqual('Steak');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(100);
            }));

            it('should disable autocomplete open', fakeAsync(() => {
                fixture.componentInstance.isFocusOpen = false;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(100);

                dispatchFakeEvent(debugSearchElement.nativeElement, 'focusin');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                expect(overlayContainerElement.querySelector('.thy-autocomplete-container')).toBeNull();
            }));
        });
    });
});
