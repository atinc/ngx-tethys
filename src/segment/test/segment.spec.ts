import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ThyAvatarModule } from 'ngx-tethys/avatar';
import { ThySegment, ThySegmentEvent, ThySegmentItem, ThySegmentModule, ThySegmentSize, ThySegmentMode } from 'ngx-tethys/segment';
import { dispatchFakeEvent } from 'ngx-tethys/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

@Component({
    selector: 'test-segment-basic',
    template: `
        <thy-segment (thySelectChange)="selectedChange($event)">
            <thy-segment-item thyValue="member">成员</thy-segment-item>
            <thy-segment-item thyValue="department">部门</thy-segment-item>
            <thy-segment-item thyValue="group">用户组</thy-segment-item>
        </thy-segment>
    `,
    imports: [ThySegmentModule]
})
export class TestSegmentBasicComponent {
    selectedChange(event: ThySegmentEvent): void {}
}

@Component({
    selector: 'test-segment-only-text',
    template: `
        <thy-segment>
            <thy-segment-item thyValue="1">列表</thy-segment-item>
            <thy-segment-item thyValue="2">对齐</thy-segment-item>
        </thy-segment>
    `,
    imports: [ThySegmentModule]
})
class TestSegmentOnlyTextComponent {}

@Component({
    selector: 'test-segment-only-icon',
    template: `
        <thy-segment>
            <thy-segment-item thyValue="1" thyIcon="list"> </thy-segment-item>
            <thy-segment-item thyValue="2" thyIcon="paperclip"></thy-segment-item>
        </thy-segment>
    `,
    imports: [ThySegmentModule]
})
class TestSegmentOnlyIconComponent {}

@Component({
    selector: 'test-segment-icon-and-text',
    template: `
        <thy-segment>
            <thy-segment-item thyValue="1" thyIcon="list">列表</thy-segment-item>
            <thy-segment-item thyValue="2" thyIcon="paperclip">对齐</thy-segment-item>
        </thy-segment>
    `,
    imports: [ThySegmentModule]
})
class TestSegmentIconAndTextComponent {}

@Component({
    selector: 'test-segment-size',
    template: `
        <thy-segment [thySize]="size">
            <thy-segment-item thyValue="member">成员</thy-segment-item>
            <thy-segment-item thyValue="department">部门</thy-segment-item>
            <thy-segment-item thyValue="group">用户组</thy-segment-item>
        </thy-segment>
    `,
    imports: [ThySegmentModule]
})
class TestSegmentSizeComponent {
    size: ThySegmentSize | string = 'default';
}

@Component({
    selector: 'test-segment-disabled',
    template: `
        <thy-segment [thyDisabled]="disabledAll" (thyOptionSelect)="selectedChange($event)">
            <thy-segment-item thyValue="member">成员</thy-segment-item>
            <thy-segment-item thyValue="department">部门</thy-segment-item>
            <thy-segment-item thyValue="group" [thyDisabled]="disableItem">用户组</thy-segment-item>
        </thy-segment>
    `,
    imports: [ThySegmentModule]
})
class TestSegmentDisabledComponent {
    disabledAll!: boolean;

    disableItem!: boolean;

    selectedChange(event: ThySegmentEvent): void {}
}

@Component({
    selector: 'test-segment-mode',
    template: `
        <thy-segment [thyMode]="mode">
            <thy-segment-item thyValue="member">成员</thy-segment-item>
            <thy-segment-item thyValue="department">部门</thy-segment-item>
        </thy-segment>
    `,
    imports: [ThySegmentModule]
})
class TestSegmentModeComponent {
    mode: ThySegmentMode = 'block';
}

const items = [
    { value: 'member', labelText: '成员' },
    { value: 'department', labelText: '部门' },
    { value: 'group', labelText: '用户组' }
];

@Component({
    selector: 'test-segment-active',
    template: `
        <thy-segment [thyActiveIndex]="selectedIndex" (thySelectChange)="selectedChange($event)">
            @for (item of items; track item.value) {
                <thy-segment-item [thyValue]="item.value">{{ item.labelText }}</thy-segment-item>
            }
        </thy-segment>
    `,
    imports: [ThySegmentModule]
})
class TestSegmentActiveComponent {
    selectedIndex: number = 2;

    items = [...items];

    selectedChange(event: ThySegmentEvent) {
        this.selectedIndex = event.activeIndex;
    }

    setSelectedItem(index: number) {
        this.selectedIndex = index;
    }
}

@Component({
    selector: 'test-segment-custom-template',
    template: `
        <thy-segment>
            @for (item of items; track item.value) {
                <thy-segment-item [thyValue]="item.value">
                    <div style="padding: 8px 0px 4px;">
                        <thy-avatar thySize="sm" [thyName]="item.avatar"></thy-avatar>
                        <div class="text1">{{ item.labelText }}</div>
                    </div>
                </thy-segment-item>
            }
            <thy-segment-item thyValue="hexie">
                <div style="padding: 8px 0px 4px;">
                    <thy-avatar thySize="sm" [thyName]="'HeXie'"></thy-avatar>
                    <div class="text2">⭐️和谐⭐️</div>
                </div>
            </thy-segment-item>
        </thy-segment>
    `,
    imports: [ThySegmentModule, ThyAvatarModule]
})
class TestSegmentCustomTemplateComponent {
    items = [
        { value: 'fuqiang', labelText: '富强', avatar: 'Fuqiang' },
        { value: 'minzhu', labelText: '民主', avatar: 'Minzhu' },
        { value: 'wenming', labelText: '文明', avatar: 'Wenming' }
    ];
}

describe('segment', () => {
    describe('basic', () => {
        let fixture!: ComponentFixture<TestSegmentBasicComponent>;
        let segmentedDebugElement!: DebugElement;
        let segmentedElement!: any;
        let segmentedInstance!: ThySegment;

        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr()), provideAnimations()]
            }).compileComponents();

            fixture = TestBed.createComponent(TestSegmentBasicComponent);
            segmentedDebugElement = fixture.debugElement.query(By.directive(ThySegment));
            segmentedElement = segmentedDebugElement.nativeElement;
            segmentedInstance = segmentedDebugElement.componentInstance;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should create segment successfully', () => {
            expect(fixture).toBeTruthy();
            expect(segmentedDebugElement).toBeTruthy();
            expect(segmentedElement).toBeTruthy();
            expect(segmentedElement.classList.contains('thy-segment')).toBeTruthy();

            const items = segmentedDebugElement.queryAll(By.directive(ThySegmentItem));
            expect(items).toBeTruthy();
            expect(items.length).toBe(3);
        });

        it('should emit correct data when change selected item', () => {
            segmentedInstance.thySelectChange.subscribe((event: ThySegmentEvent) => {
                expect(event.value).toEqual('department');
            });
            const item1 = getSegmentItemByIndex(1, segmentedDebugElement).nativeElement;
            dispatchFakeEvent(item1, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should default to block mode', () => {
            expect(segmentedInstance.thyMode()).toBe('block');
            expect(segmentedElement.classList.contains('thy-segment-block')).toBeTruthy();
        });
    });

    describe('only text', () => {
        let fixture!: ComponentFixture<TestSegmentOnlyTextComponent>;
        let segmentedDebugElement!: DebugElement;

        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr()), provideAnimations()]
            }).compileComponents();

            fixture = TestBed.createComponent(TestSegmentOnlyTextComponent);
            segmentedDebugElement = fixture.debugElement.query(By.directive(ThySegment));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should show text only', () => {
            const item = getSegmentItemByIndex(0, segmentedDebugElement).nativeElement;
            const divElement = item.children[0];
            expect(divElement.children.length).toBe(1);
            expect(divElement.children[0].nodeName).toBe('SPAN');
        });
    });

    describe('only icon', () => {
        let fixture!: ComponentFixture<TestSegmentOnlyIconComponent>;
        let segmentedDebugElement!: DebugElement;

        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr()), provideAnimations()]
            }).compileComponents();

            fixture = TestBed.createComponent(TestSegmentOnlyIconComponent);
            segmentedDebugElement = fixture.debugElement.query(By.directive(ThySegment));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should show icon only', () => {
            const item = getSegmentItemByIndex(0, segmentedDebugElement).nativeElement;
            const divElement = item.children[0];
            expect(divElement.children.length).toBe(1);
            expect(divElement.children[0].nodeName).toBe('THY-ICON');
        });
    });

    describe('icon and text', () => {
        let fixture!: ComponentFixture<TestSegmentIconAndTextComponent>;
        let segmentedDebugElement!: DebugElement;

        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr()), provideAnimations()]
            }).compileComponents();

            fixture = TestBed.createComponent(TestSegmentIconAndTextComponent);
            segmentedDebugElement = fixture.debugElement.query(By.directive(ThySegment));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should show text and icon', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const item = getSegmentItemByIndex(0, segmentedDebugElement).nativeElement;
            const divElement = item.children[0];
            expect(divElement.children.length).toBe(2);
            expect(divElement.children[0].nodeName).toBe('THY-ICON');
            expect(divElement.children[1].nodeName).toBe('SPAN');
        });
    });

    describe('thySize', () => {
        let fixture!: ComponentFixture<TestSegmentSizeComponent>;
        let segmentedDebugElement!: DebugElement;

        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr()), provideAnimations()]
            }).compileComponents();

            fixture = TestBed.createComponent(TestSegmentSizeComponent);
            segmentedDebugElement = fixture.debugElement.query(By.directive(ThySegment));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should set segment size success', fakeAsync(() => {
            ['xs', 'sm', 'md', 'default'].forEach(size => {
                fixture.componentInstance.size = size;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const segmentedElement: HTMLElement = segmentedDebugElement.nativeElement;
                expect(segmentedElement.classList.contains(`thy-segment-${size}`)).toBeTruthy();
            });
        }));
    });

    describe('thyDisabled', () => {
        let fixture!: ComponentFixture<TestSegmentDisabledComponent>;
        let segmentedDebugElement!: DebugElement;
        let segmentedElement!: any;
        let testInstance!: TestSegmentDisabledComponent;

        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr()), provideAnimations()]
            }).compileComponents();

            fixture = TestBed.createComponent(TestSegmentDisabledComponent);
            segmentedDebugElement = fixture.debugElement.query(By.directive(ThySegment));
            segmentedElement = segmentedDebugElement.nativeElement;
            testInstance = fixture.debugElement.componentInstance;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should disable segment successfully', () => {
            const spy = vi.spyOn(testInstance, 'selectedChange').mockReturnValue(undefined);
            testInstance.disabledAll = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const item1 = getSegmentItemByIndex(1, segmentedDebugElement).nativeElement;
            dispatchFakeEvent(item1, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(spy).not.toHaveBeenCalled();
            expect(segmentedElement.classList.contains('disabled')).toBeTruthy();
        });

        it('should disable segment item successfully', () => {
            const spy = vi.spyOn(testInstance, 'selectedChange').mockReturnValue(undefined);
            testInstance.disableItem = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const disabledItem = segmentedDebugElement.queryAll(By.directive(ThySegmentItem))[2].nativeElement;
            dispatchFakeEvent(disabledItem, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(spy).not.toHaveBeenCalled();
            expect(disabledItem.classList.contains('disabled')).toBeTruthy();
        });
    });

    describe('thyMode', () => {
        let fixture!: ComponentFixture<TestSegmentModeComponent>;
        let segmentedDebugElement!: DebugElement;

        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr()), provideAnimations()]
            }).compileComponents();

            fixture = TestBed.createComponent(TestSegmentModeComponent);
            segmentedDebugElement = fixture.debugElement.query(By.directive(ThySegment));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should support set mode', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const segmentedElement = segmentedDebugElement.nativeElement;
            const segmentedInstance = segmentedDebugElement.componentInstance;

            expect(segmentedInstance.thyMode()).toBe('block');
            expect(segmentedElement.classList.contains('thy-segment-block')).toBeTruthy();

            fixture.debugElement.componentInstance.mode = 'inline';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(segmentedInstance.thyMode()).toBe('inline');
            expect(segmentedElement.classList.contains('thy-segment-block')).toBeFalsy();
        });
    });

    describe('thyActiveIndex', () => {
        let fixture!: ComponentFixture<TestSegmentActiveComponent>;
        let segmentedDebugElement!: DebugElement;

        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr()), provideAnimations()]
            }).compileComponents();
        });

        beforeEach(fakeAsync(() => {
            fixture = TestBed.createComponent(TestSegmentActiveComponent);
            segmentedDebugElement = fixture.debugElement.query(By.directive(ThySegment));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick();
        }));

        it('should support set default selected item', fakeAsync(() => {
            fixture.whenStable().then(() => {
                const items = segmentedDebugElement.queryAll(By.directive(ThySegmentItem));
                expect(items[2].nativeElement.classList.contains('active')).toBeTruthy();
            });
        }));

        it('should change selected value manually', fakeAsync(() => {
            const spy = vi.spyOn(fixture.componentInstance, 'selectedChange').mockReturnValue(undefined);
            fixture.componentInstance.setSelectedItem(1);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100);
            expect(spy).toHaveBeenCalled();
        }));

        it('should not change selected value manually when some segment item', () => {
            const spy = vi.spyOn(fixture.componentInstance, 'selectedChange').mockReturnValue(undefined);
            fixture.componentInstance.setSelectedItem(2);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(spy).not.toHaveBeenCalled();
        });

        it('should not change selected value manually when index less than zero', () => {
            const spy = vi.spyOn(fixture.componentInstance, 'selectedChange').mockReturnValue(undefined);
            fixture.componentInstance.setSelectedItem(-1);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(spy).not.toHaveBeenCalled();
        });

        it('should change active index when options is changed', async () => {
            const spy = vi.spyOn(fixture.componentInstance, 'selectedChange').mockReturnValue(undefined);
            segmentedDebugElement.componentInstance.newActiveIndex = 3;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(spy).not.toHaveBeenCalled();

            fixture.debugElement.componentInstance.items = [];
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            await fixture.whenStable();
            segmentedDebugElement.componentInstance.newActiveIndex = 1;
            fixture.debugElement.componentInstance.items = [...items];
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            await fixture.whenStable();
            const segmentItems = segmentedDebugElement.queryAll(By.directive(ThySegmentItem));
            expect(segmentItems[1].nativeElement.classList.contains('active')).toBeTruthy();
        });
    });

    describe('custom template', () => {
        let fixture!: ComponentFixture<TestSegmentCustomTemplateComponent>;
        let segmentedDebugElement!: DebugElement;

        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr())]
            }).compileComponents();

            fixture = TestBed.createComponent(TestSegmentCustomTemplateComponent);
            segmentedDebugElement = fixture.debugElement.query(By.directive(ThySegment));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should support set custom template', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const item = getSegmentItemByIndex(2, segmentedDebugElement);
            expect(item.query(By.css('.text1')).nativeElement.innerHTML).toBe('文明');

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const item2 = getSegmentItemByIndex(3, segmentedDebugElement);
            expect(item2.query(By.css('.text2')).nativeElement.innerHTML).toBe('⭐️和谐⭐️');
        });
    });

    function getSegmentItemByIndex(index: number, debugElement: any): DebugElement {
        return debugElement.queryAll(By.directive(ThySegmentItem))[index];
    }
});
