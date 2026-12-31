import { dispatchFakeEvent, dispatchMouseEvent } from 'ngx-tethys/testing';
import { of } from 'rxjs';
import { OverlayContainer } from '@angular/cdk/overlay';
import { Platform } from '@angular/cdk/platform';
import { ApplicationRef, Component, DebugElement, OnInit, Sanitizer, SecurityContext, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, flush, inject, TestBed, tick, waitForAsync } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By, DomSanitizer } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { ThyIcon, ThyIconRegistry } from 'ngx-tethys/icon';
import { bigTreeNodes, moreOptionTreeSelectData, searchTreeSelectData } from '../examples/mock-data';
import { ThyTreeSelectNode, filterTreeData, ThyTreeSelect, ThyTreeSelectModule } from 'ngx-tethys/tree-select';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { ThyFormModule } from 'ngx-tethys/form';
import { ThyFormControlAppearance } from 'ngx-tethys/core';

function treeNodesExpands(nodes: ThyTreeSelectNode[]) {
    const arr = [] as ThyTreeSelectNode[];
    const filterExpandNodes = (node: ThyTreeSelectNode, total: ThyTreeSelectNode[]) => {
        if (node.expand) {
            total.push(node);
        }
        if (node.children.length > 0) {
            node.children.reduce((pre, current) => filterExpandNodes(current, pre), arr);
        }
        return total;
    };
    return nodes.reduce((pre, current) => filterExpandNodes(current, pre), arr);
}

@Component({
    selector: 'thy-basic-tree-select',
    template: `
        <div>
            <thy-tree-select
                #treeSelect
                [thyTreeNodes]="nodes"
                thyPrimaryKey="key"
                [thyMultiple]="multiple"
                [thyPlaceholder]="thyPlaceholder"
                thyShowKey="title"
                [thyDisable]="disable"
                [thyAllowClear]="allowClear"
                [thyAsyncNode]="asyncNode"
                [thyGetNodeChildren]="fetchNodeChildren"
                [thyHiddenNodeKey]="hiddenKey"
                [thyDisableNodeKey]="disableKey"
                [thyAppearance]="appearance"
                (thyExpandStatusChange)="expandChange($event)"></thy-tree-select>
        </div>
    `,
    imports: [ThyTreeSelect]
})
class BasicTreeSelectComponent {
    readonly treeComponent = viewChild(ThyTreeSelect);

    nodes: ThyTreeSelectNode[] = [
        {
            key: '01',
            title: 'root1',
            level: 0,
            icon: 'wtf wtf-drive-o',
            disabled: true,
            children: [
                {
                    key: '0101',
                    title: 'child1',
                    level: 1,
                    icon: 'wtf wtf-file-text',
                    children: [
                        {
                            key: '010101',
                            title: 'child11',
                            disabled: 'true',
                            level: 2,
                            icon: 'wtf wtf-file-text',
                            children: []
                        }
                    ]
                },
                {
                    key: '0102',
                    title: 'child2',
                    level: 1,
                    icon: 'wtf wtf-file-text',
                    children: []
                }
            ]
        },
        {
            key: '02',
            title: 'root2',
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '03',
            title: 'root3',
            hidden: true,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '04',
            title: 'root4',
            hidden: false,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '05',
            title: 'root5',
            hidden: false,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '06',
            title: 'root6',
            hidden: false,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        }
    ];

    multiple = true;

    thyPlaceholder = '';

    disable = false;

    allowClear = true;

    appearance: ThyFormControlAppearance = 'outline';

    cdkConnectOverlayWidth = 0;

    expandTreeSelectOptions = false;

    readonly treeSelect = viewChild<ThyTreeSelect>('treeSelect');

    asyncNode = true;

    hiddenKey = 'hidden';

    disableKey = 'disabled';

    expandStatus = false;

    fetchNodeChildren(node: ThyTreeSelectNode) {
        return of([
            {
                _id: '010101',
                name: 'child-1',
                level: 2,
                icon: 'flag',
                children: []
            },
            {
                _id: '010102',
                name: 'child-2',
                level: 2,
                icon: 'flag',
                children: []
            }
        ]);
    }

    expandChange(status: boolean) {
        this.expandStatus = status;
    }
}

@Component({
    selector: 'thy-placeholder-tree-select',
    template: `
        <div>
            <thy-tree-select
                #treeSelect
                [thyTreeNodes]="nodes"
                thyPrimaryKey="key"
                [thyMultiple]="multiple"
                [thyPlaceholder]="thyPlaceholder"
                thyShowKey="title"></thy-tree-select>
        </div>
    `,
    imports: [ThyTreeSelect]
})
class PlaceHolderTreeSelectComponent {
    nodes: ThyTreeSelectNode[] = [
        {
            key: '01',
            title: 'root1',
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: [
                {
                    key: '0101',
                    title: 'child1',
                    level: 1,
                    icon: 'wtf wtf-file-text',
                    children: [
                        {
                            key: '010101',
                            title: 'child11',
                            disabled: 'true',
                            level: 2,
                            icon: 'wtf wtf-file-text',
                            children: []
                        }
                    ]
                },
                {
                    key: '0102',
                    title: 'child2',
                    level: 1,
                    icon: 'wtf wtf-file-text',
                    children: []
                }
            ]
        },
        {
            key: '02',
            title: 'root2',
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '03',
            title: 'root3',
            hidden: true,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '04',
            title: 'root4',
            hidden: false,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '05',
            title: 'root5',
            hidden: false,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '06',
            title: 'root6',
            hidden: false,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        }
    ];

    multiple = false;

    thyPlaceholder = 'this is a placeholder';

    readonly treeSelect = viewChild<ThyTreeSelect>('treeSelect');
}

@Component({
    selector: 'thy-ng-model-tree-select',
    template: `
        <div>
            <thy-tree-select
                #treeSelect
                [thyTreeNodes]="nodes"
                [(ngModel)]="objSelectedValue"
                thyPrimaryKey="key"
                thyShowKey="title"
                (ngModelChange)="treeSelectChange()"
                [thyMultiple]="multiple"></thy-tree-select>
        </div>
    `,
    imports: [ThyTreeSelect, FormsModule]
})
class NgModelTreeSelectComponent {
    nodes: ThyTreeSelectNode[] = [
        {
            key: '01',
            title: 'root1',
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: [
                {
                    key: '0101',
                    title: 'child1',
                    level: 1,
                    icon: 'wtf wtf-file-text',
                    children: [
                        {
                            key: '010101',
                            title: 'child11',
                            disabled: 'true',
                            level: 2,
                            icon: 'wtf wtf-file-text',
                            children: []
                        }
                    ]
                },
                {
                    key: '0102',
                    title: 'child2',
                    level: 1,
                    icon: 'wtf wtf-file-text',
                    children: []
                }
            ]
        },
        {
            key: '02',
            title: 'root2',
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '03',
            title: 'root3',
            hidden: true,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '04',
            title: 'root4',
            hidden: false,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '05',
            title: 'root5',
            hidden: false,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        },
        {
            key: '06',
            title: 'root6',
            hidden: false,
            level: 0,
            icon: 'wtf wtf-drive-o',
            children: []
        }
    ];

    objSelectedValue: ThyTreeSelectNode | string = null;

    multiple = false;

    readonly treeSelect = viewChild<ThyTreeSelect>('treeSelect');

    treeSelectChange = vi.fn().mockName('treeSelectChange');
}

@Component({
    selector: 'thy-search-tree-select',
    template: `
        <div>
            <thy-tree-select
                #treeSelect
                [thyTreeNodes]="nodes"
                thyPrimaryKey="key"
                thyShowKey="name"
                [(ngModel)]="selectedValue"
                [thyShowSearch]="treeShowSearch"></thy-tree-select>
        </div>
    `,
    imports: [ThyTreeSelect, FormsModule]
})
class SearchTreeSelectComponent {
    nodes = searchTreeSelectData;

    selectedValue = '';

    treeShowSearch = true;

    readonly treeSelect = viewChild<ThyTreeSelect>('treeSelect');
}

@Component({
    selector: 'thy-server-search-tree-select',
    template: `
        <div>
            <thy-tree-select
                #treeSelect
                [thyTreeNodes]="nodes"
                thyPrimaryKey="key"
                thyShowKey="name"
                [(ngModel)]="selectedValue"
                [thyShowSearch]="true"
                [thyServerSearch]="true"
                (thyInputChange)="thyOnSearch($event)"></thy-tree-select>
        </div>
    `,
    imports: [ThyTreeSelect, FormsModule]
})
class ServerSearchTreeSelectComponent {
    nodes = searchTreeSelectData;

    selectedValue = '';

    readonly treeSelect = viewChild<ThyTreeSelect>('treeSelect');

    thyOnSearch = vi.fn().mockName('thyOnSearch callback');
}

@Component({
    selector: 'thy-load-state-tree-select',
    template: `
        <div>
            <thy-tree-select
                #treeSelect
                [thyTreeNodes]="nodes"
                thyPrimaryKey="key"
                thyShowKey="name"
                [thyLoadState]="loadState"></thy-tree-select>
        </div>
    `,
    imports: [ThyTreeSelect, FormsModule]
})
class LoadStateTreeSelectComponent {
    nodes: ThyTreeSelectNode[] = [];

    loadState = false;

    readonly treeSelect = viewChild<ThyTreeSelect>('treeSelect');
}

@Component({
    selector: 'test-virtual-scrolling-tree-select',
    template: `
        <thy-tree-select #treeSelect [thyTreeNodes]="mockData" [(ngModel)]="selectedValue" [thyVirtualScroll]="true"> </thy-tree-select>
    `,
    imports: [ThyTreeSelect, FormsModule]
})
export class VirtualScrollingTreeSelectComponent implements OnInit {
    readonly treeSelect = viewChild<ThyTreeSelect>('treeSelect');

    mockData = bigTreeNodes;
    public selectedValue = '';
    constructor() {}
    ngOnInit(): void {}
}

describe('ThyTreeSelect', () => {
    let overlayContainer!: OverlayContainer;
    let overlayContainerElement!: HTMLElement;
    let platform!: Platform;

    function configureThyCustomSelectTestingModule(declarations: any[]) {
        TestBed.configureTestingModule({
            imports: [ThyFormModule],
            providers: [
                provideHttpClient(withXhr()),
                provideAnimations(),
                {
                    provide: Sanitizer,
                    useValue: {
                        sanitize: (context: SecurityContext, html: string) => html
                    }
                }
            ]
        }).compileComponents();

        inject(
            [OverlayContainer, Platform, ThyIconRegistry, DomSanitizer],
            (oc: OverlayContainer, p: Platform, iconRegistry: ThyIconRegistry, domSanitizer: DomSanitizer) => {
                overlayContainer = oc;
                overlayContainerElement = oc.getContainerElement();
                platform = p;
                iconRegistry.addSvgIconLiteral(
                    'angle-down',
                    domSanitizer.bypassSecurityTrustHtml(`<svg viewBox="0 0 16 16" id="angle-down" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.978 11.997l-.005.006L2.3 6.33l.83-.831 4.848 4.848L12.826 5.5l.83.83-5.673 5.673-.005-.006z"/>
                </svg>`)
                );
            }
        )();
    }

    afterEach(() => {
        overlayContainer.ngOnDestroy();
    });

    describe('core', () => {
        describe('basic class', () => {
            let treeSelectDebugElement!: DebugElement;
            let treeSelectElement!: HTMLElement;
            beforeEach(waitForAsync(() => {
                configureThyCustomSelectTestingModule([BasicTreeSelectComponent]);
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                treeSelectDebugElement = fixture.debugElement.query(By.directive(ThyTreeSelect));
                treeSelectElement = treeSelectDebugElement.nativeElement;
            }));

            it('should get correct class', () => {
                expect(treeSelectElement).toBeTruthy();
                expect(treeSelectElement.classList.contains(`thy-select-custom`)).toBeTruthy();
                expect(treeSelectElement.classList.contains(`thy-select`)).toBeTruthy();
            });

            it('should get correct icon class', () => {
                const iconDebugElement = treeSelectDebugElement.query(By.directive(ThyIcon));
                expect(iconDebugElement).toBeTruthy();
                const iconElement = iconDebugElement.nativeElement;
                expect(iconElement).toBeTruthy();
                expect(iconElement.classList.contains(`thy-icon`)).toBeTruthy();
                expect(iconElement.classList.contains(`thy-icon-angle-down`)).toBeTruthy();
            });

            it('should use outline appearance by default', () => {
                const formControl = treeSelectElement.querySelector('.form-control')!;
                expect(formControl.classList.contains('form-control-subtle')).toBe(false);
                expect(formControl.classList.contains('form-control-ghost')).toBe(false);
            });

            it('should add form-control-subtle when thyAppearance is subtle', () => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.componentInstance.appearance = 'subtle';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const treeSelect = fixture.debugElement.query(By.directive(ThyTreeSelect)).nativeElement as HTMLElement;
                const formControl = treeSelect.querySelector('.form-control')!;
                expect(formControl.classList.contains('form-control-subtle')).toBe(true);
                expect(formControl.classList.contains('form-control-ghost')).toBe(false);
            });

            it('should add form-control-fill when thyAppearance is fill', () => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.componentInstance.appearance = 'fill';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const treeSelect = fixture.debugElement.query(By.directive(ThyTreeSelect)).nativeElement as HTMLElement;
                const formControl = treeSelect.querySelector('.form-control')!;
                expect(formControl.classList.contains('form-control-fill')).toBe(true);
                expect(formControl.classList.contains('form-control-subtle')).toBe(false);
                expect(formControl.classList.contains('form-control-ghost')).toBe(false);
            });

            it('should add form-control-ghost when thyAppearance is ghost', () => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.componentInstance.appearance = 'ghost';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const treeSelect = fixture.debugElement.query(By.directive(ThyTreeSelect)).nativeElement as HTMLElement;
                const formControl = treeSelect.querySelector('.form-control')!;
                expect(formControl.classList.contains('form-control-ghost')).toBe(true);
                expect(formControl.classList.contains('form-control-subtle')).toBe(false);
            });

            it('should disabled worked', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
                trigger.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                const disabledNode = overlayContainerElement.querySelector('.thy-option-item');
                const extendBtn = fixture.debugElement.query(By.css('.thy-tree-select-option-icon')).nativeElement.children[0];
                expect(disabledNode.classList.contains(`disabled`)).toBeTruthy();
                expect(extendBtn.classList.contains('thy-icon-angle-right')).toBeTruthy();
                extendBtn.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                expect(extendBtn.classList.contains('thy-icon-angle-down')).toBeTruthy();
            }));

            it('should get correct width when the window is resized', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                const event = new Event('resize');
                window.dispatchEvent(event);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(100);
                const initDomWidth = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.getBoundingClientRect().width;
                fixture.componentInstance.cdkConnectOverlayWidth = initDomWidth;
                expect(initDomWidth).toEqual(document.body.clientWidth);
            }));

            it('should allowClear worked in multiple', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const touchSpy = vi.spyOn(fixture.componentInstance.treeSelect() as any, 'onTouchedFn').mockReturnValue(undefined);

                const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
                trigger.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('a');
                optionNodes[1].click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const clearElement = fixture.debugElement.nativeElement.querySelector('.select-control-clear');
                clearElement.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(fixture.debugElement.nativeElement.querySelectorAll('.select-control-search').length).toEqual(1);
                expect(touchSpy).not.toHaveBeenCalled();
            }));

            it('should allowClear worked in single', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                fixture.componentInstance.multiple = false;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const touchSpy = vi.spyOn(fixture.componentInstance.treeSelect() as any, 'onTouchedFn').mockReturnValue(undefined);

                const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
                trigger.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('a');
                optionNodes[1].click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const clearElement = fixture.debugElement.nativeElement.querySelector('.select-control-clear');
                clearElement.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(touchSpy).toHaveBeenCalled();
            }));

            it('should close popup when click document', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
                trigger.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();

                const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('a');
                optionNodes[1].click();
                document.body.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(fixture.componentInstance.treeSelect().expandTreeSelectOptions()).toBeFalsy();
            }));

            it('should change expandStatus when thyExpandStatusChange is dispatched', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
                trigger.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();

                expect(fixture.componentInstance.expandStatus).toBeTruthy();

                const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('a');
                optionNodes[1].click();
                document.body.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(fixture.componentInstance.expandStatus).toBeFalsy();
            }));

            it('should do not open popup when disable', () => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                fixture.componentInstance.disable = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
                trigger.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                expect(overlayContainerElement.querySelectorAll('a').length).toEqual(0);
            });

            it('should make the open tree inert when disabled', () => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.detectChanges();
                fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0].click();
                fixture.detectChanges();

                const panel = overlayContainerElement.querySelector('thy-tree-select-nodes') as HTMLElement;
                expect(panel.inert).toBe(false);

                fixture.componentInstance.disable = true;
                fixture.detectChanges();

                expect(panel.inert).toBe(true);
            });

            it('should call onFocus methods when focus', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                const treeSelectDebugElement = fixture.debugElement.query(By.directive(ThyTreeSelect));
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const focusSpy = vi.spyOn(fixture.componentInstance.treeComponent(), 'onFocus');

                dispatchFakeEvent(treeSelectDebugElement.nativeElement, 'focus');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                expect(focusSpy).toHaveBeenCalled();
            }));

            it('should call blur and not call onTouchFn when blur', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const blurSpy = vi.spyOn(fixture.componentInstance.treeComponent() as any, 'onTouchedFn').mockReturnValue(undefined);
                const trigger = fixture.debugElement.query(By.css('.select-control-search input')).nativeElement;
                fixture.componentInstance.treeComponent().onBlur({ relatedTarget: trigger } as FocusEvent);

                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                expect(blurSpy).not.toHaveBeenCalled();
            }));

            it('should call onTouchFn when value change in single mode', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                fixture.componentInstance.multiple = false;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const blurSpy = vi.spyOn(fixture.componentInstance.treeComponent() as any, 'onTouchedFn').mockReturnValue(undefined);
                const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
                trigger.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('.thy-option-item');
                optionNodes[3].click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(blurSpy).toHaveBeenCalled();
            }));

            it('should not call onTouchFn when value change in multiple mode', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                fixture.componentInstance.multiple = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const blurSpy = vi.spyOn(fixture.componentInstance.treeComponent() as any, 'onTouchedFn').mockReturnValue(undefined);
                const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
                trigger.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('.thy-option-item');
                dispatchFakeEvent(optionNodes[3], 'click');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(blurSpy).not.toHaveBeenCalled();
            }));
        });

        describe('with thyPlaceholder', () => {
            beforeEach(waitForAsync(() => {
                configureThyCustomSelectTestingModule([PlaceHolderTreeSelectComponent]);
            }));

            it('should show default placeholder', fakeAsync(() => {
                const fixture = TestBed.createComponent(PlaceHolderTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const treeSelectShowNode = fixture.debugElement.query(By.css('.text-placeholder')).nativeElement;
                expect(treeSelectShowNode.textContent).toContain('this is a placeholder');
            }));

            it('should show default placeholder with multiple', fakeAsync(() => {
                const fixture = TestBed.createComponent(PlaceHolderTreeSelectComponent);
                fixture.componentInstance.multiple = true;
                fixture.componentInstance.thyPlaceholder = 'this is a multiple placeholder';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const placeholderWrapper = fixture.debugElement.query(By.css('.text-placeholder')).nativeElement;
                expect(placeholderWrapper.textContent).toContain('this is a multiple placeholder');
            }));
        });

        describe('select logic', () => {
            beforeEach(waitForAsync(() => {
                configureThyCustomSelectTestingModule([BasicTreeSelectComponent]);
            }));

            it('should select item with single when item is clicked', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                fixture.componentInstance.multiple = false;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
                trigger.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();

                const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('a');
                optionNodes[1].click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const multipleWrapper = fixture.debugElement.query(By.css('.select-control-rendered')).nativeElement;
                expect(multipleWrapper.textContent).toContain('root2');
            }));

            it('should select item with multiple when item is clicked', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
                trigger.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();

                const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('a');

                optionNodes[1].click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                expect(
                    fixture.debugElement.nativeElement.querySelectorAll('.choice-item').length +
                        fixture.debugElement.nativeElement.querySelectorAll('.select-control-search').length
                ).toEqual(2);

                optionNodes[1].click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                expect(fixture.debugElement.nativeElement.querySelectorAll('.select-control-search').length).toEqual(1);

                optionNodes[1].click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                expect(
                    fixture.debugElement.nativeElement.querySelectorAll('.choice-item').length +
                        fixture.debugElement.nativeElement.querySelectorAll('.select-control-search').length
                ).toEqual(2);

                const multipleWrapper = fixture.debugElement.query(By.css('.select-control-rendered')).nativeElement;
                expect(multipleWrapper.textContent).toContain('root2');

                const multipleItem = fixture.debugElement.nativeElement.querySelector('.thy-flex-item thy-icon');
                multipleItem.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(fixture.debugElement.nativeElement.querySelectorAll('.select-control-search').length).toEqual(1);
            }));

            it('should hiddenKey and disableKey worked', fakeAsync(() => {
                const fixture = TestBed.createComponent(BasicTreeSelectComponent);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
                trigger.click();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();

                fixture.componentInstance.hiddenKey = '';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('a');
                expect(optionNodes.length).toBe(5);

                fixture.componentInstance.disableKey = '';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(optionNodes[0].classList.contains('disabled')).toBeTruthy();
            }));
        });
    });

    describe('with ngModel', () => {
        beforeEach(waitForAsync(() => configureThyCustomSelectTestingModule([NgModelTreeSelectComponent])));

        it('show selected text when set ngModel ', fakeAsync(() => {
            const fixture = TestBed.createComponent(NgModelTreeSelectComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(fixture.componentInstance.treeSelect().selectedNode()).toBe(null);
            const treeSelectShowNode = fixture.debugElement.query(By.css('.select-control-rendered')).nativeElement;

            fixture.componentInstance.objSelectedValue = fixture.componentInstance.nodes[fixture.componentInstance.nodes.length - 1];
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(fixture.componentInstance.treeSelect().selectedNode()).toBe(
                fixture.componentInstance.nodes[fixture.componentInstance.nodes.length - 1]
            );
            expect(treeSelectShowNode.textContent).toContain('root6');

            fixture.componentInstance.objSelectedValue = '04';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(treeSelectShowNode.textContent).toContain('root4');
        }));

        it('show selected text with multiple when set ngModel ', fakeAsync(() => {
            const fixture = TestBed.createComponent(NgModelTreeSelectComponent);
            fixture.componentInstance.multiple = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(fixture.componentInstance.treeSelect().selectedNodes().length).toBe(0);

            fixture.componentInstance.objSelectedValue = fixture.componentInstance.nodes.slice(
                fixture.componentInstance.nodes.length - 2,
                fixture.componentInstance.nodes.length
            );
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(fixture.componentInstance.treeSelect().selectedNodes().length).toBe(2);
            const multipleWrapper = fixture.debugElement.query(By.css('.select-control-rendered')).nativeElement;
            expect(multipleWrapper.textContent).toContain('root5');
            expect(multipleWrapper.textContent).toContain('root6');

            fixture.componentInstance.objSelectedValue = ['04', '03'];
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(multipleWrapper.textContent).toContain('root4');
            expect(multipleWrapper.textContent).toContain('root3');
        }));

        it('should dispatch model change once when remove selected node at multiple', fakeAsync(() => {
            const fixture = TestBed.createComponent(NgModelTreeSelectComponent);
            fixture.componentInstance.multiple = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
            trigger.click();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();

            const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('.thy-option-item');
            optionNodes[0].click();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(fixture.componentInstance.treeSelectChange).toHaveBeenCalledTimes(1);
            expect(fixture.componentInstance.treeSelect().selectedNodes().length).toBe(1);

            const changeSpy = vi.fn().mockName('newChangeSpy');
            fixture.componentInstance.treeSelectChange = changeSpy;

            optionNodes[0].click();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(changeSpy).toHaveBeenCalledTimes(1);
            expect(fixture.componentInstance.treeSelect().selectedNodes().length).toBe(0);
        }));
    });

    describe('with search', () => {
        beforeEach(waitForAsync(() => configureThyCustomSelectTestingModule([SearchTreeSelectComponent])));
        it('show search input when set thyShowSearch is true', fakeAsync(() => {
            const fixture = TestBed.createComponent(SearchTreeSelectComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(fixture.debugElement.nativeElement.querySelector('input')).toBeTruthy();

            const touchSpy = vi.spyOn(fixture.componentInstance.treeSelect() as any, 'onTouchedFn').mockReturnValue(undefined);
            const trigger = fixture.debugElement.query(By.css('.select-control-search input')).nativeElement;
            dispatchFakeEvent(trigger, 'blur');

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(touchSpy).toHaveBeenCalled();
        }));

        it('should show filter trees when has search text', fakeAsync(() => {
            const fixture = TestBed.createComponent(SearchTreeSelectComponent);
            const componentInstance: SearchTreeSelectComponent = fixture.debugElement.componentInstance;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const filterNodes = filterTreeData(componentInstance.treeSelect().thyTreeNodes(), '2-1', 'name');
            componentInstance.treeSelect().searchValue('2-1 ');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(200);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(treeNodesExpands(componentInstance.treeSelect().treeNodes()).length).toEqual(treeNodesExpands(filterNodes).length);
        }));
    });

    describe('with server search', () => {
        beforeEach(waitForAsync(() => configureThyCustomSelectTestingModule([ServerSearchTreeSelectComponent])));

        it('should exec thyOnSearch when thyServerSearch is true', fakeAsync(() => {
            const fixture = TestBed.createComponent(ServerSearchTreeSelectComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const spy = fixture.componentInstance.thyOnSearch;
            fixture.componentInstance.treeSelect().searchValue('2-1');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(spy).toHaveBeenCalledWith('2-1');
        }));

        it('should not filter trees locally when thyServerSearch is true', fakeAsync(() => {
            const fixture = TestBed.createComponent(ServerSearchTreeSelectComponent);
            const componentInstance = fixture.componentInstance;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            componentInstance.treeSelect().searchValue('2-1');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(componentInstance.treeSelect().treeNodes().length).toEqual(componentInstance.treeSelect().thyTreeNodes().length);
        }));
    });

    describe('with load state', () => {
        beforeEach(waitForAsync(() => configureThyCustomSelectTestingModule([LoadStateTreeSelectComponent])));

        it('should show loading when thyLoadState is false and tree nodes is empty', fakeAsync(() => {
            const fixture = TestBed.createComponent(LoadStateTreeSelectComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixture.componentInstance.treeSelect().openSelectPop();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(overlayContainerElement.querySelector('thy-loading')).toBeTruthy();
            expect(overlayContainerElement.querySelector('thy-empty')).toBeFalsy();
        }));

        it('should show empty when thyLoadState is true and tree nodes is empty', fakeAsync(() => {
            const fixture = TestBed.createComponent(LoadStateTreeSelectComponent);
            fixture.componentInstance.loadState = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixture.componentInstance.treeSelect().openSelectPop();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(overlayContainerElement.querySelector('thy-empty')).toBeTruthy();
        }));
    });

    describe('virtual scrolling tree-select', () => {
        let treeSelectElement!: HTMLElement;
        let component!: VirtualScrollingTreeSelectComponent;
        let fixture!: ComponentFixture<VirtualScrollingTreeSelectComponent>;

        beforeEach(fakeAsync(() => {
            configureThyCustomSelectTestingModule([VirtualScrollingTreeSelectComponent]);
            fixture = TestBed.createComponent(VirtualScrollingTreeSelectComponent);
            component = fixture.componentInstance;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            treeSelectElement = fixture.debugElement.query(By.directive(ThyTreeSelect)).nativeElement;
        }));

        it('should create', () => {
            expect(component).toBeDefined();
        });

        it('should call buildFlattenTreeNodes when thyTreeNodes changed', fakeAsync(() => {
            const buildVirtualTreeNodesSpy = vi
                .spyOn(fixture.componentInstance.treeSelect(), 'buildFlattenTreeNodes')
                .mockReturnValue(undefined);
            fixture.componentInstance.mockData = moreOptionTreeSelectData;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(buildVirtualTreeNodesSpy).toHaveBeenCalled();
        }));

        it('should load part of tree nodes', fakeAsync(() => {
            const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
            trigger.click();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('a');
            expect(optionNodes.length).toBe(12);
        }));

        it('should scrolling tree nodes', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const trigger = fixture.debugElement.query(By.css('.thy-select-custom')).nativeElement.children[0];
            trigger.click();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const wrap = document.querySelector('.cdk-virtual-scroll-content-wrapper');
            dispatchFakeEvent(wrap, 'scroll');

            tick(100);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const optionNodes: NodeListOf<HTMLElement> = overlayContainerElement.querySelectorAll('a');
            expect(optionNodes.length).toBe(12);
        }));
    });
});
