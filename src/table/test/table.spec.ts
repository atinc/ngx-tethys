import { ThySwitch } from 'ngx-tethys/switch';
import { createFakeEvent, dispatchFakeEvent, dispatchMouseEvent } from 'ngx-tethys/testing';
import { ApplicationRef, Component, DebugElement, TemplateRef, ViewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync, flush } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
    ThyPage,
    ThyTableDraggableEvent,
    ThyTableSortDirection,
    ThyTable,
    ThyTableModule,
    ThyTableColumnComponent
} from 'ngx-tethys/table';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { SafeAny } from 'ngx-tethys/types';

@Component({
    selector: 'thy-demo-default-table',
    template: `
        <thy-table
            [thyModel]="model"
            thyRowKey="id"
            thyGroupBy="group_id"
            [thyVariant]="variant"
            [thyMode]="deprecatedMode"
            [thyGroups]="groups"
            [thyAppearance]="theme"
            [thyTheme]="deprecatedTheme"
            [thySize]="size"
            [thyMinWidth]="tableMinWidth"
            [thyLayoutFixed]="tableLayoutFixed"
            [thyHeaderFixed]="tableHeaderFixed"
            [thyHeight]="tableHeight"
            [thyWholeRowSelect]="isRowSelect"
            [thyDraggable]="isDraggable"
            [thyClassName]="tableClassName"
            [thyRowClassName]="tableRowClassName"
            [thyLoadingDone]="isLoadingDone"
            [thyHeadless]="headless"
            (thyOnRowClick)="onRowClick($event)"
            (thyOnMultiSelectChange)="onMultiSelectChange($event)"
            (thyOnRadioSelectChange)="onRadioSelectChange($event)"
            [thyPageIndex]="pagination.index"
            [thyPageSize]="pagination.size"
            [thyPageTotal]="pagination.total"
            [thyPageSizeOptions]="pagination.sizeOptions"
            [thyShowSizeChanger]="showSizeChanger"
            (thyOnPageChange)="onPageChange($event)"
            (thyOnPageIndexChange)="onPageIndexChange($event)"
            (thyOnPageSizeChange)="onPageSizeChange($event)"
            (thyOnSwitchChange)="onSwitchChange($event)"
            (thyOnRowContextMenu)="onRowContextMenu($event)"
            (thyOnDraggableChange)="onDraggableChange($event)"
            [thyEmptyOptions]="emptyOptions"
            #table>
            <ng-template #group let-group>{{ group.id }}</ng-template>
            <thy-table-column thyModelKey="selected" [thyType]="isCheckbox ? 'checkbox' : 'radio'" [thySelections]="selections">
                <ng-template #header>
                    <span class="text-primary"
                        >选择<a href="javascript:;"><i class="wtf wtf-angle-down"></i></a
                    ></span>
                </ng-template>
            </thy-table-column>
            <thy-table-column
                thyTitle="姓名"
                thyModelKey="name"
                thyWidth="160"
                [thyHeaderClassName]="columnHeaderClassName"></thy-table-column>
            <thy-table-column thyTitle="年龄" thyModelKey="age" [thyHeaderClassName]="columnHeaderClassName"></thy-table-column>
            <thy-table-column thyTitle="备注" thySecondary="true" thyModelKey="desc" thyDefaultText="-"></thy-table-column>
            <thy-table-column thyTitle="默认" thyModelKey="checked" thyType="switch" [thySelections]="selections"></thy-table-column>
            <thy-table-column thyTitle="操作" thyOperational="true">
                <ng-template #cell let-row>
                    <a href="javascript:;">设置</a>
                    <a class="link-secondary" href="javascript:;">
                        <i class="wtf wtf-trash-o"></i>
                    </a>
                </ng-template>
            </thy-table-column>
        </thy-table>
        <ng-template #total let-total>共{{ total }}条</ng-template>
    `,
    imports: [ThyTable, ThyTableColumnComponent]
})
class ThyDemoDefaultTableComponent {
    @ViewChild('table')
    table: ThyTable;

    isCheckbox = true;

    groups = [
        {
            id: '11',
            title: '分组1'
        },
        {
            id: '22',
            title: '分组2'
        }
    ];
    model = [
        {
            group_id: '11',
            id: 1,
            name: '张三',
            age: '',
            checked: true
        },
        {
            group_id: '11',
            id: 2,
            name: '李四',
            age: 10,
            checked: false,
            desc: '这是一条测试数据'
        },
        {
            group_id: '11',
            id: 3,
            name: '王五',
            age: 10,
            checked: false,
            desc: '这是一条测试数据'
        },
        {
            group_id: '22',
            id: 4,
            name: '张三2',
            age: 0,
            checked: true,
            desc: ''
        },
        {
            group_id: '22',
            id: 5,
            name: '李四2',
            age: 10,
            checked: false,
            desc: '这是一条测试数据'
        },
        {
            group_id: '22',
            id: 6,
            name: '王五2',
            age: 10,
            checked: false,
            desc: '这是一条测试数据'
        }
    ];
    pagination: ThyPage = {
        index: 1,
        size: 3,
        total: 6,
        sizeOptions: [3, 5, 10]
    };
    isShowHeader = true;
    headless = false;
    isDraggable = false;
    isRowSelect = false;
    tableClassName = 'class-name';
    tableRowClassName = 'row-class-name';
    columnHeaderClassName = 'header-class-name';
    selections: any[] = [];
    theme = 'default';
    deprecatedTheme = '';
    isLoadingDone = true;
    size = 'sm';
    showTotal = false;
    showSizeChanger = true;
    variant = 'list';
    deprecatedMode = '';
    emptyOptions = { message: '空' };
    tableMinWidth = 500;
    tableLayoutFixed = false;
    tableHeaderFixed = false;
    tableHeight!: number | string;

    @ViewChild('total', { static: true })
    totalTemplate: TemplateRef<any>;

    onRowClick(event: any) {
        return 'onRowClick is ok';
    }

    onMultiSelectChange(_event?: unknown) {
        return 'onMultiSelectChange is ok';
    }

    onRadioSelectChange(_event?: unknown) {}

    onPageChange(_event?: unknown) {
        return 'onPageChange is ok';
    }

    onPageIndexChange(_event?: unknown) {}

    onPageSizeChange(_event?: unknown) {}

    onSwitchChange(_event?: unknown) {
        return 'onSwitchChange is ok';
    }

    onRowContextMenu(_event?: unknown) {
        return 'onRowContextMenu is ok';
    }

    onDraggableChange(_event?: unknown) {}
}

describe('ThyTable: basic', () => {
    let fixture!: ComponentFixture<ThyDemoDefaultTableComponent>;
    let testComponent!: ThyDemoDefaultTableComponent;
    let tableComponent!: any;
    let table!: HTMLElement;
    let rows!: any;

    beforeEach(waitForAsync(() => {
        TestBed.configureTestingModule({
            imports: [ThyTableModule],
            providers: [provideHttpClient(withXhr()), provideNoopAnimations()]
        });
        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyDemoDefaultTableComponent);
        testComponent = fixture.debugElement.componentInstance;
        tableComponent = fixture.debugElement.query(By.directive(ThyTable));
        table = tableComponent.nativeElement.querySelector('table');
    });

    it('should be created table component', () => {
        expect(tableComponent).toBeTruthy();
    });

    it('should have correct class', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('table')).toBe(true);
        expect(table.classList.contains('table-default')).toBe(true);
        expect(table.classList.contains('class-name')).toBe(true);
        expect(table.classList.contains('table-hover')).toBe(false);
        expect(table.classList.contains('table-draggable')).toBe(false);

        rows = tableComponent.nativeElement.querySelectorAll('tr');
        expect(rows.length).toEqual(testComponent.model.length + 1);
        for (let i = 1; i < rows.length; i++) {
            expect(rows[i].classList.contains('row-class-name')).toBe(true);
        }

        const paginationComponent = tableComponent.nativeElement.querySelector('thy-pagination');
        expect(paginationComponent).toBeTruthy();
    });

    it('should display emptyOptions msg when model is [] and has thyEmptyOptions', () => {
        testComponent.model = [];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const empty = tableComponent.nativeElement.querySelector('.thy-empty-text');
        expect(empty.innerText).toBe(testComponent.emptyOptions.message);
    });

    it('should th "姓名" when thyTitle is "姓名"', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const headColumnItem = rows[0].querySelectorAll('th');
        expect(headColumnItem[1].innerText.trim()).toEqual('姓名');
    });

    it('should td "张三" when row name is "张三"', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const firstRowColumnItem = rows[1].querySelectorAll('td');
        expect(firstRowColumnItem[1].innerText.trim()).toEqual('张三');
    });

    it('should td "" when column not set thyDefaultText and row age is ""', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const firstRowColumnItem = rows[1].querySelectorAll('td');
        expect(firstRowColumnItem[2].innerText.trim()).toEqual('');
    });

    it('should th have correct class when column head set thyHeaderClassName is header-class-name', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const firstRowColumnItem = rows[0].querySelectorAll('th');
        expect(firstRowColumnItem[2].classList.contains('header-class-name')).toBe(true);
    });

    it('should td is "这是一条测试数据" when column thyDefaultText is "-" and row item is "这是一条测试数据"', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const secondRowColumnItem = rows[2].querySelectorAll('td');
        expect(secondRowColumnItem[3].innerText.trim()).toEqual('这是一条测试数据');
    });

    it('should text is "-" when column thyDefaultText is "-" and row item is ""', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const secondRowColumnItem = rows[1].querySelectorAll('td');
        const defaultElement = secondRowColumnItem[3].querySelector('.text-desc');
        expect(defaultElement.innerText.trim()).toEqual('-');
    });

    it('have checkbox when column set thyType checkbox', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const inputElement = rows[1].querySelector('input');
        expect(inputElement.type).toEqual('checkbox');
    });

    it('should have thy-switch when thyType is switch', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const switchComponent = rows[1].querySelector('thy-switch');
        expect(switchComponent).toBeTruthy();
    });

    // it('should thy-switch disabled when thyDisabled is true', () => {
    //     fixture.detectChanges();
    //     const switchComponent = rows[1].querySelector('thy-switch');
    //     const labelElement = switchComponent.querySelector('label');
    //     expect(labelElement.classList.contains('thy-switch-disabled')).toBe(true);
    // });

    // it('width is 160 when thyWidth is 160', () => {
    //     fixture.detectChanges();
    //     const cols = tableComponent.nativeElement.querySelectorAll('colgroup col');
    //     expect(cols[1].width).toEqual('160');
    // });

    it('should have correct class when isRowSelect is true', () => {
        testComponent.isRowSelect = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('table-hover')).toBe(true);
    });

    it('should have correct class when thyDraggable is true', () => {
        testComponent.isDraggable = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('table-draggable')).toBe(true);
    });

    it('should have correct class when thyAppearance is bordered', () => {
        testComponent.theme = 'bordered';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('table')).toBe(true);
        expect(table.classList.contains('table-bordered')).toBe(true);
    });

    it('should have correct class when thyAppearance is boxed', () => {
        testComponent.theme = 'boxed';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.nativeElement.classList.contains('thy-table')).toBe(true);
        expect(tableComponent.nativeElement.classList.contains('thy-table-boxed')).toBe(true);
        expect(table.classList.contains('table')).toBe(true);
        expect(table.classList.contains('table-boxed')).toBe(true);
    });

    it('should have correct class when deprecated thyTheme is bordered', () => {
        testComponent.theme = '';
        testComponent.deprecatedTheme = 'bordered';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('table')).toBe(true);
        expect(table.classList.contains('table-bordered')).toBe(true);
    });

    it('should have correct class when thySize is md', () => {
        testComponent.size = '';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('table')).toBe(true);
        expect(table.classList.contains('table-md')).toBe(true);
    });

    it('should have correct class for sizes', () => {
        ['xs', 'sm', 'md', 'lg', 'default', 'xlg'].forEach(size => {
            testComponent.size = size;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(table.classList.contains('table')).toBe(true);
            expect(table.classList.contains(`table-${size}`)).toBe(true);
        });
    });

    it('should have correct class when className is class-name', () => {
        testComponent.tableClassName = 'class-name';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('class-name')).toBe(true);
    });

    it('should have correct class when className is class-name, thySize is sm', () => {
        testComponent.tableClassName = 'class-name';
        testComponent.size = 'sm';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('class-name')).toBe(true);
        expect(table.classList.contains('table')).toBe(true);
        expect(table.classList.contains('table-sm')).toBe(true);
    });

    it('should set column as operational', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const rows: HTMLElement[] = tableComponent.nativeElement.querySelectorAll('tr');
        rows.forEach((row, index) => {
            // 排除表格头的 tr
            if (index > 0) {
                const tds = row.querySelectorAll('td');
                expect(tds[tds.length - 1].classList.contains('thy-operation-links')).toBeTruthy();
            }
        });
    });

    it('should set column as secondary', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const rows: HTMLElement[] = tableComponent.nativeElement.querySelectorAll('tr');
        rows.forEach((row, index) => {
            // 排除表格头的 tr
            if (index > 0) {
                const tds = row.querySelectorAll('td');
                expect(tds[tds.length - 3].classList.contains('thy-table-column-secondary')).toBeTruthy();
            }
        });
    });

    it('should have thy-empty component when model is []', () => {
        testComponent.model = [];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const defaultEmptyComponent = tableComponent.nativeElement.querySelector('thy-empty');
        expect(defaultEmptyComponent).toBeTruthy();
    });

    it('should have thy-table-skeleton component when isLoadingDone is false', () => {
        testComponent.isLoadingDone = false;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const skeletonElement = tableComponent.nativeElement.querySelector('thy-table-skeleton');
        expect(skeletonElement).toBeTruthy();
    });

    it('should not have thy-pagination component when size is bigger than total', () => {
        testComponent.pagination = {
            index: 1,
            size: 8,
            total: 6
        };
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const paginationComponent = tableComponent.nativeElement.querySelector('thy-pagination');
        expect(paginationComponent === null).toBe(true);
    });

    it('should in second page when index is 2', () => {
        testComponent.pagination = {
            index: 2,
            size: 3,
            total: 6
        };
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const paginationComponent = tableComponent.nativeElement.querySelector('thy-pagination');
        const items = paginationComponent.querySelectorAll('li');
        expect(items[testComponent.pagination.index].classList.contains('active')).toBe(true);
        expect(items.length).toEqual(4);
    });

    it('should have page-total when total is bigger than size and showTotal is true', () => {
        testComponent.pagination = {
            index: 1,
            size: 10,
            total: 30
        };
        testComponent.showTotal = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const paginationComponent = tableComponent.nativeElement.querySelector('thy-pagination');
        expect(paginationComponent).toBeTruthy();
    });

    it('should have page-total when total is bigger than size and showTotal is template', () => {
        testComponent.pagination = {
            index: 1,
            size: 10,
            total: 50
        };
        testComponent.showTotal = tableComponent.totalTemplate;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const paginationComponent = tableComponent.nativeElement.querySelector('thy-pagination');
        expect(paginationComponent).toBeTruthy();
    });

    it('should show <thead> when thyHeadless is false, and hidden <thead> when thyHeadless is true', () => {
        testComponent.headless = false;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.querySelector('thead')).toBeTruthy();

        testComponent.headless = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.querySelector('thead')).toBeFalsy();
    });

    it('should has correct class and when variant is group', () => {
        testComponent.variant = 'group';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('table-group')).toBe(true);
    });

    it('should has group element when variant is group', () => {
        testComponent.variant = 'group';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const groups = table.querySelector('.thy-table-group');
        expect(groups).toBeTruthy();
    });

    it('should has correct class when deprecated thyMode is group', () => {
        testComponent.variant = '';
        testComponent.deprecatedMode = 'group';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('table-group')).toBe(true);
    });

    it('should prefer thyVariant over deprecated thyMode', () => {
        testComponent.variant = 'list';
        testComponent.deprecatedMode = 'group';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('table-group')).toBe(false);
    });

    it('should call thyOnRowClick when click tr', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        rows = tableComponent.nativeElement.querySelectorAll('tr');
        const rowClickSpy = vi.spyOn(testComponent, 'onRowClick').mockReturnValue(undefined);
        const event = dispatchFakeEvent(rows[1], 'click', true);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(1000);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(rowClickSpy).toHaveBeenCalled();
        expect(rowClickSpy).toHaveBeenCalledWith({ event: event, row: testComponent.model[0] });
    }));

    it('should call thyOnMultiSelectChange when click tr and thyWholeRowSelect is true', fakeAsync(() => {
        testComponent.isCheckbox = true;
        testComponent.isRowSelect = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        rows = tableComponent.nativeElement.querySelectorAll('tr');
        const multiSelectSpy = vi.spyOn(testComponent, 'onMultiSelectChange').mockReturnValue(undefined);
        const event = dispatchFakeEvent(rows[1], 'click', true);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(1000);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(multiSelectSpy).toHaveBeenCalled();
        expect(multiSelectSpy).toHaveBeenCalledWith({ event: event, row: testComponent.model[0], rows: [testComponent.model[0]] });
    }));

    it('should call thyOnMultiSelectChange when click checkbox', fakeAsync(() => {
        testComponent.isCheckbox = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        rows = tableComponent.nativeElement.querySelectorAll('tr');
        const column = rows[1].querySelector('input');
        const multiSelectSpy = vi.spyOn(testComponent, 'onMultiSelectChange').mockReturnValue(undefined);
        column.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(multiSelectSpy).toHaveBeenCalled();
    }));

    it('should call thyOnRadioSelectChange when click tr and thyWholeRowSelect is true', fakeAsync(() => {
        testComponent.isCheckbox = false;
        testComponent.isRowSelect = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        rows = tableComponent.nativeElement.querySelectorAll('tr');
        const multiSelectSpy = vi.spyOn(testComponent, 'onRadioSelectChange').mockReturnValue(undefined);
        const event = dispatchFakeEvent(rows[1], 'click', true);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(1000);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(multiSelectSpy).toHaveBeenCalled();
        expect(multiSelectSpy).toHaveBeenCalledWith({ event: event, row: testComponent.model[0] });
    }));

    it('should call onPageChange when call table onPageChange', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const pageChangeSpy = vi.spyOn(testComponent, 'onPageChange').mockReturnValue(undefined);
        const event = {
            itemsPerPage: 10,
            page: 1
        };
        testComponent.table.onPageChange(event);
        expect(pageChangeSpy).toHaveBeenCalled();
        expect(pageChangeSpy).toHaveBeenCalledWith(event);
    });

    it('should call onPageIndexChange when call table onPageIndexChange', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const pageIndexChangeSpy = vi.spyOn(testComponent, 'onPageIndexChange').mockReturnValue(undefined);
        const event = 1;
        testComponent.table.onPageIndexChange(event);
        expect(pageIndexChangeSpy).toHaveBeenCalled();
        expect(pageIndexChangeSpy).toHaveBeenCalledWith(event);
    });

    it('should pageSizeChanger show correctly', () => {
        testComponent.showSizeChanger = false;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.nativeElement.querySelector('.thy-pagination .thy-pagination-size')).toBeFalsy();

        testComponent.showSizeChanger = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.nativeElement.querySelector('.thy-pagination .thy-pagination-size')).toBeTruthy();
    });

    it('should call onPageSizeChange when call table onPageSizeChange', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const pageSizeChangeSpy = vi.spyOn(testComponent, 'onPageSizeChange').mockReturnValue(undefined);
        const paginationElement = tableComponent.nativeElement.querySelector('thy-select .form-control-custom');
        paginationElement.click();
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(100);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const index = 2;
        const el = document.querySelector('.thy-select-dropdown-options');
        (el.querySelectorAll('.thy-option-item')[index] as HTMLElement).click();
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(100);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(pageSizeChangeSpy).toHaveBeenCalledWith(testComponent.pagination.sizeOptions[index]);
    }));

    it('should call onSwitchChange when change switch', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const switchComponent: DebugElement = (tableComponent as DebugElement).query(By.directive(ThySwitch));
        rows = tableComponent.nativeElement.querySelectorAll('tr');
        const switchChangeSpy = vi.spyOn(testComponent, 'onSwitchChange').mockReturnValue(undefined);
        (switchComponent.componentInstance as ThySwitch).toggle({} as Event);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(1000);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(switchChangeSpy).toHaveBeenCalled();
    }));

    it('should call thyOnRowContextMenu when contextmenu', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const contextmenuSpy = vi.spyOn(testComponent, 'onRowContextMenu').mockReturnValue(undefined);
        rows = tableComponent.nativeElement.querySelectorAll('tr');
        const event = dispatchFakeEvent(rows[1], 'contextmenu');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(contextmenuSpy).toHaveBeenCalled();
        expect(contextmenuSpy).toHaveBeenCalledWith({ event: event, row: testComponent.model[0] });
    }));

    it('should add class thy-table-drag-preview when start drag', fakeAsync(() => {
        testComponent.isDraggable = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        rows = tableComponent.nativeElement.querySelectorAll('tr');
        const spy = vi.spyOn(testComponent, 'onDraggableChange').mockReturnValue(undefined);

        dispatchMouseEvent(rows[1], 'mousedown', 0, 50);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        dispatchMouseEvent(rows[1], 'mousemove', 50, 50);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        const previewTds = document.querySelector('.thy-table-drag-preview').querySelectorAll('td');
        dispatchMouseEvent(rows[1], 'mouseup', 50, 50);
        const dragOriginTds = rows[1].querySelectorAll('td');
        tick(500);
        previewTds.forEach((item, index) => {
            expect(item.style.width).toBe(`${dragOriginTds[index].clientWidth}px`);
        });
        expect(spy).toHaveBeenCalled();
    }));

    it('should column header class updated when column `thyHeaderClassName` changing', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        let foundNodes = fixture.debugElement.nativeElement.getElementsByClassName(testComponent.columnHeaderClassName);
        expect(foundNodes.length).toEqual(2);
        testComponent.columnHeaderClassName = 'renamed-header-column-name';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        foundNodes = fixture.debugElement.nativeElement.getElementsByClassName(testComponent.columnHeaderClassName);
        expect(foundNodes.length).toEqual(2);
    });

    it('should set table min-width success', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const tableElement: HTMLTableElement = tableComponent.nativeElement.querySelector('table');
        expect(tableElement.style.getPropertyValue('min-width')).toEqual('500px');
        testComponent.tableMinWidth = null;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableElement.style.getPropertyPriority('minWidth')).toEqual('');
    });

    it('should set table layout is fixed', () => {
        testComponent.tableLayoutFixed = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const tableElement: HTMLTableElement = tableComponent.nativeElement.querySelector('table');
        expect(tableElement.classList).toContain('table-fixed');
    });

    it('should table fixed header is worked', () => {
        testComponent.tableHeaderFixed = true;
        testComponent.tableHeight = 200;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.nativeElement.classList).toContain('thy-table-fixed-header');
        expect(tableComponent.nativeElement.style.height).toEqual('200px');
    });
});

// table group mode test
@Component({
    selector: 'thy-demo-group-table',
    template: `
        <thy-table
            [thyGroups]="groups"
            [thyModel]="model"
            thyRowKey="id"
            thyGroupBy="group_id"
            [thyVariant]="variant"
            [thyMode]="deprecatedMode"
            [thyPageIndex]="pagination.index"
            [thyPageSize]="pagination.size"
            [thyPageTotal]="pagination.total"
            [thyDraggable]="draggable"
            (thyOnDraggableChange)="thyOnDraggableChange($event)"
            #table>
            <ng-template #group let-group>{{ group.id }}</ng-template>
            <thy-table-column thyModelKey="selected" thyType="checkbox" [thySelections]="selections">
                <ng-template #header>
                    <span class="text-primary"
                        >选择<a href="javascript:;"><i class="wtf wtf-angle-down"></i></a
                    ></span>
                </ng-template>
            </thy-table-column>
            <thy-table-column thyTitle="姓名" thyModelKey="name" thyWidth="160"></thy-table-column>
            <thy-table-column thyTitle="年龄" thyModelKey="age" thyHeaderClassName="header-class-name"></thy-table-column>
            <thy-table-column thyTitle="备注" thyModelKey="desc" thyDefaultText="-"></thy-table-column>
            <thy-table-column thyTitle="默认" thyModelKey="checked" thyType="switch"></thy-table-column>
        </thy-table>
        <ng-template #total let-total>共{{ total }}条</ng-template>
    `,
    styles: [
        `
            .table-draggable {
                .thy-table-group {
                    .thy-table-group-container {
                        padding-left: 0;
                    }
                }
            }
        `
    ],
    imports: [ThyTableModule]
})
class ThyDemoGroupTableComponent {
    @ViewChild('table')
    innerTable: ThyTable;

    selections: SafeAny[] = [];

    groups = [
        {
            id: '11',
            title: '分组1',
            expand: false
        },
        {
            id: '22',
            title: '分组2',
            expand: true
        }
    ];

    model = [
        {
            group_id: '11',
            id: 1,
            name: '张三',
            age: '',
            checked: true
        },
        {
            group_id: '11',
            id: 2,
            name: '李四',
            age: 10,
            checked: false,
            desc: '这是一条测试数据'
        },
        {
            group_id: '11',
            id: 3,
            name: '王五',
            age: 10,
            checked: false,
            desc: '这是一条测试数据'
        },
        {
            group_id: '22',
            id: 4,
            name: '张三2',
            age: 0,
            checked: true,
            desc: ''
        },
        {
            group_id: '22',
            id: 5,
            name: '李四2',
            age: 10,
            checked: false,
            desc: '这是一条测试数据'
        },
        {
            group_id: '22',
            id: 6,
            name: '王五2',
            age: 10,
            checked: false,
            desc: '这是一条测试数据'
        }
    ];

    variant = 'group';

    deprecatedMode = '';

    pagination = {
        index: 1,
        size: 3,
        total: 6
    };

    draggable = false;

    DragDisabledPredicate = (event: any) => {
        return (
            this.groups.findIndex(item => {
                return item.id === event.id;
            }) < 0
        );
    };

    thyOnDraggableChange(event: ThyTableDraggableEvent) {
        console.log(event.models);
    }
}

describe('ThyTable: group', () => {
    let fixture!: ComponentFixture<ThyDemoGroupTableComponent>;
    let testComponent!: ThyDemoGroupTableComponent;
    let tableComponent!: DebugElement;
    let table!: HTMLElement;
    let rows!: any;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });
        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyDemoGroupTableComponent);
        testComponent = fixture.debugElement.componentInstance;
        tableComponent = fixture.debugElement.query(By.directive(ThyTable));
        table = tableComponent.nativeElement.querySelector('table');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        rows = table.querySelectorAll('tr');
    });

    it('should be created table component', () => {
        expect(tableComponent).toBeTruthy();
    });

    it('should has correct class and when mode is group', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('table-group')).toBe(true);
    });

    it('should has group element when mode is group', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const groups = table.querySelector('.thy-table-group');
        expect(groups).toBeTruthy();
    });

    it('should build groups on first render when only deprecated thyMode is group', () => {
        const deprecatedFixture = TestBed.createComponent(ThyDemoGroupTableComponent);
        deprecatedFixture.componentInstance.variant = '';
        deprecatedFixture.componentInstance.deprecatedMode = 'group';
        deprecatedFixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        deprecatedFixture.detectChanges();
        const deprecatedTable = deprecatedFixture.debugElement.query(By.directive(ThyTable)).nativeElement.querySelector('table');
        expect(deprecatedTable.classList.contains('table-group')).toBe(true);
        expect(deprecatedTable.querySelectorAll('tr').length).toBe(6);
    });

    it('should set expand successfully', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.componentInstance.groups[0].expand).toBe(false);
        expect(tableComponent.componentInstance.groups[1].expand).toBe(true);
    });

    it('test expand event', fakeAsync(() => {
        expect(rows.length).toBe(6);

        const trExpandElement = rows[1];

        dispatchFakeEvent(trExpandElement, 'click');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        rows = tableComponent.nativeElement.querySelectorAll('tr');
        expect(rows.length).toBe(9);

        dispatchFakeEvent(trExpandElement, 'click');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        rows = tableComponent.nativeElement.querySelectorAll('tr');
        expect(rows.length).toBe(6);
    }));

    it('should keep expand or collapse status', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.componentInstance.groups[0].expand).toBe(false);

        const trExpandElement = rows[1];
        dispatchFakeEvent(trExpandElement, 'click');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.componentInstance.groups[0].expand).toBe(true);

        const buildGroupsSpy = vi.spyOn(tableComponent.componentInstance, 'buildGroups').mockReturnValue(undefined);
        testComponent.groups = [
            ...testComponent.groups,
            {
                id: '33',
                title: '分组3',
                expand: true
            }
        ];
        testComponent.model = [
            ...testComponent.model,
            {
                group_id: '33',
                id: 7,
                name: '花花',
                age: 10,
                checked: false,
                desc: '这是一条测试数据'
            }
        ];

        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(buildGroupsSpy).toHaveBeenCalled();
        expect(tableComponent.componentInstance.groups[0].expand).toBe(true);
    });

    it('should stop propagation on events dispatched on `.thy-sortable-item` rows', () => {
        testComponent.draggable = false;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const appRef = TestBed.inject(ApplicationRef);
        vi.spyOn(appRef, 'tick').mockReturnValue(undefined);
        const items = fixture.nativeElement.querySelectorAll('.thy-sortable-item');
        const event = new PointerEvent('pointerdown');
        vi.spyOn(event, 'stopPropagation').mockReturnValue(undefined);
        items[0].dispatchEvent(event);
        expect(appRef.tick).not.toHaveBeenCalled();
        expect(event.stopPropagation).toHaveBeenCalled();
    });

    it('should have correct class when thyDraggable is true', () => {
        testComponent.draggable = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(table.classList.contains('table-draggable')).toBe(true);
    });

    it('should add class thy-table-drag-preview when group start drag', fakeAsync(() => {
        testComponent.draggable = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        rows = tableComponent.nativeElement.querySelectorAll('tr');
        const spy = vi.spyOn(testComponent, 'thyOnDraggableChange').mockReturnValue(undefined);

        dispatchMouseEvent(rows[1], 'mousedown', 0, 50);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        dispatchMouseEvent(rows[1], 'mousemove', 50, 100);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        const previewTds = document.querySelector('.thy-table-drag-preview').querySelectorAll('td');

        dispatchMouseEvent(rows[1], 'mouseup', 50, 100);
        tick(500);
        const dragOriginTds = rows[1].querySelectorAll('td');
        previewTds.forEach((item, index) => {
            expect(item.style.width).toBe(`${dragOriginTds[index].clientWidth}px`);
        });
        expect(spy).toHaveBeenCalled();
    }));

    it('should add class thy-table-drag-preview when children start drag', fakeAsync(() => {
        testComponent.draggable = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        rows = tableComponent.nativeElement.querySelectorAll('tr');
        const spy = vi.spyOn(testComponent, 'thyOnDraggableChange').mockReturnValue(undefined);
        const offset = {
            top: rows[4].offsetTop,
            left: rows[4].offsetLeft
        };

        dispatchMouseEvent(rows[3], 'mousedown', 0, 50);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        dispatchMouseEvent(rows[3], 'mousemove', offset.left, offset.top);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        const previewTds = document.querySelector('.thy-table-drag-preview').querySelectorAll('td');

        dispatchMouseEvent(rows[3], 'mouseup', offset.left, offset.top);
        tick(500);
        const dragOriginTds = rows[3].querySelectorAll('td');
        previewTds.forEach((item, index) => {
            expect(item.style.width).toBe(`${dragOriginTds[index].clientWidth}px`);
        });
        expect(spy).toHaveBeenCalled();
    }));
});

@Component({
    selector: 'thy-demo-empty-table',
    template: `
        <thy-table
            [thyModel]="model"
            thyRowKey="id"
            thyGroupBy="group_id"
            [thyVariant]="variant"
            [thyGroups]="groups"
            [thyAppearance]="theme"
            [thyTheme]="deprecatedTheme"
            [thySize]="size"
            [thyWholeRowSelect]="isRowSelect"
            [thyDraggable]="isDraggable"
            [thyClassName]="tableClassName"
            [thyRowClassName]="tableRowClassName"
            [thyLoadingDone]="isLoadingDone"
            [thyHeadless]="!isShowHeader"
            (thyOnRowClick)="onRowClick($event)"
            (thyOnMultiSelectChange)="onMultiSelectChange($event)"
            [thyPageIndex]="pagination.index"
            [thyPageSize]="pagination.size"
            [thyPageTotal]="pagination.total"
            (thyOnPageChange)="onPageChange($event)"
            (thyOnSwitchChange)="onSwitchChange($event)"
            (thyOnRowContextMenu)="onRowContextMenu($event)">
            <ng-template #group let-group>{{ group.id }}</ng-template>
            <thy-table-column thyModelKey="selected" thyType="checkbox" [thySelections]="selections">
                <ng-template #header>
                    <span class="text-primary"
                        >选择<a href="javascript:;"><i class="wtf wtf-angle-down"></i></a
                    ></span>
                </ng-template>
            </thy-table-column>
            <thy-table-column thyTitle="姓名" thyModelKey="name" thyWidth="160"></thy-table-column>
            <thy-table-column thyTitle="年龄" thyModelKey="age" thyHeaderClassName="header-class-name"></thy-table-column>
            <thy-table-column thyTitle="备注" thyModelKey="desc" thyDefaultText="-"></thy-table-column>
            <thy-table-column thyTitle="默认" thyModelKey="checked" thyType="switch"></thy-table-column>
            <thy-table-column thyTitle="操作" thyClassName="thy-operation-links">
                <ng-template #cell let-row>
                    <a href="javascript:;">设置</a>
                    <a class="link-secondary" href="javascript:;">
                        <i class="wtf wtf-trash-o"></i>
                    </a>
                </ng-template>
            </thy-table-column>
            <ng-template #empty>
                <div class="custom-empty">空数据模板</div>
            </ng-template>
        </thy-table>
        <ng-template #total let-total>共{{ total }}条</ng-template>
    `,
    imports: [ThyTableModule]
})
class ThyDemoEmptyTableComponent {
    model: object[] = [];

    groups: SafeAny[] = [];

    pagination = {
        index: 1,
        size: 3,
        total: 6
    };
    isShowHeader = true;
    isDraggable = false;
    isRowSelect = false;
    tableClassName = 'class-name';
    tableRowClassName = 'row-class-name';
    selections: SafeAny[] = [];
    theme = 'default';
    deprecatedTheme = '';
    isLoadingDone = true;
    size = 'sm';
    showTotal = false;

    variant = 'list';

    @ViewChild('total', { static: true })
    totalTemplate: TemplateRef<any>;

    onRowClick(_event?: unknown) {
        return 'onRowClick is ok';
    }
    onMultiSelectChange(_event?: unknown) {
        return 'onMultiSelectChange is ok';
    }
    onPageChange(_event?: unknown) {
        return 'onPageChange is ok';
    }
    onSwitchChange(_event?: unknown) {
        return 'onSwitchChange is ok';
    }
    onRowContextMenu(_event?: unknown) {
        return 'onRowContextMenu is ok';
    }
}
describe('ThyTable: empty', () => {
    let fixture!: ComponentFixture<ThyDemoEmptyTableComponent>;
    let testComponent!: ThyDemoEmptyTableComponent;
    let tableComponent!: DebugElement;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });
        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyDemoEmptyTableComponent);
        testComponent = fixture.debugElement.componentInstance;
        tableComponent = fixture.debugElement.query(By.directive(ThyTable));
    });

    it('should be created table component', () => {
        expect(tableComponent).toBeTruthy();
    });

    it('should display custom empty template when model is [] and has empty', () => {
        testComponent.model = [];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const defaultEmptyComponent = tableComponent.nativeElement.querySelector('thy-empty');
        expect(defaultEmptyComponent).not.toBeTruthy();
        expect(tableComponent.query(By.css('.custom-empty'))).toBeTruthy();
    });
});

@Component({
    selector: 'thy-demo-fixed-table',
    template: `
        <thy-table [thyModel]="data" thyRowKey="id">
            <thy-table-column thyTitle="Id" thyModelKey="id" [thyWidth]="'100px'" [thyFixed]="fixedLeft"></thy-table-column>
            <thy-table-column thyTitle="Name" thyModelKey="name" thyWidth="500" [thyFixed]="fixedLeft"></thy-table-column>
            <thy-table-column thyTitle="Age" thyModelKey="age" [thyWidth]="'500px'"></thy-table-column>
            <thy-table-column thyTitle="Job" thyModelKey="job" [thyWidth]="'300px'"> </thy-table-column>
            <thy-table-column thyTitle="Address" thyModelKey="address" [thyWidth]="500"></thy-table-column>
            <thy-table-column thyTitle="Job" thyModelKey="job" [thyWidth]="'300px'" [thyFixed]="fixedRight"></thy-table-column>
        </thy-table>
    `,
    imports: [ThyTableModule]
})
class ThyDemoFixedTableComponent {
    data = [
        { id: 1, name: 'Peter', age: 25, job: 'Engineer', address: 'Beijing' },
        { id: 2, name: 'James', age: 26, job: 'Designer', address: 'Xian' }
    ];
    fixedLeft = 'left';
    fixedRight = '';
}

describe('ThyTable: fixed', () => {
    let fixture!: ComponentFixture<ThyDemoFixedTableComponent>;
    let testComponent!: ThyDemoFixedTableComponent;
    let tableComponent!: DebugElement;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });
        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyDemoFixedTableComponent);
        testComponent = fixture.debugElement.componentInstance;
        tableComponent = fixture.debugElement.query(By.directive(ThyTable));
    });

    it('should be created table component', () => {
        expect(tableComponent).toBeTruthy();
    });

    it('should be classes when fixed the left column', () => {
        tableComponent.componentInstance.hasFixed = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.query(By.css('.thy-table-fixed'))).toBeTruthy();
        testComponent.fixedLeft = 'left';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.query(By.css('.thy-table-fixed-column-left'))).toBeTruthy();
    });

    it('should be right classes fixed the right column', () => {
        tableComponent.componentInstance.hasFixed = true;
        testComponent.fixedRight = 'right';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.query(By.css('.thy-table-fixed-column-right'))).toBeTruthy();
    });
});

@Component({
    selector: 'thy-demo-sort-table',
    template: `
        <thy-table [thyModel]="data" thyRowKey="id">
            <thy-table-column thyTitle="Id" thyModelKey="id"></thy-table-column>
            <thy-table-column thyTitle="Name" thyModelKey="name"></thy-table-column>
            <thy-table-column
                thyTitle="Age"
                thyModelKey="age"
                [thySortable]="sortable"
                (thySortChange)="onThyTableColumnSortChange($event)">
            </thy-table-column>
            <thy-table-column thyTitle="Job" thyModelKey="job"> </thy-table-column>
            <thy-table-column thyTitle="Address" thyModelKey="address"></thy-table-column>
        </thy-table>
    `,
    imports: [ThyTableModule]
})
class ThyDemoSortTableComponent {
    data = [
        { id: 1, name: 'Peter', age: 25, job: 'Engineer', address: 'Beijing Dong Sheng Technology' },
        { id: 2, name: 'James', age: 26, job: 'Designer', address: 'Xian Economic Development Zone' },
        { id: 3, name: 'Tom', age: 30, job: 'Engineer', address: 'New Industrial Park, Shushan, Hefei, Anhui' },
        { id: 4, name: 'Elyse', age: 31, job: 'Engineer', address: 'Yichuan Ningxia' },
        { id: 5, name: 'Jill', age: 22, job: 'DevOps', address: 'Hangzhou' }
    ];
    sortable = false;
    onThyTableColumnSortChange(_event?: unknown) {}
}

describe('ThyTable: sort', () => {
    let fixture!: ComponentFixture<ThyDemoSortTableComponent>;
    let testComponent!: ThyDemoSortTableComponent;
    let tableComponent!: DebugElement;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });
        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyDemoSortTableComponent);
        testComponent = fixture.debugElement.componentInstance;
        tableComponent = fixture.debugElement.query(By.directive(ThyTable));
    });

    it('should be created table component', () => {
        expect(tableComponent).toBeTruthy();
    });

    it('should be hide sortable-icon when not sortable', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.query(By.css('.thy-table-column-sortable-icon'))).toBeFalsy();
    });

    it('should be show sortable-icon when sortable', () => {
        testComponent.sortable = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(tableComponent.query(By.css('.thy-table-column-sortable-icon'))).toBeTruthy();
    });

    it('should be have thy-table-column-sortable class in table column header when sortable', () => {
        testComponent.sortable = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const sortableColumnHeader = tableComponent.query(By.css('.thy-table-column-sortable'));
        expect(sortableColumnHeader).toBeTruthy();
        expect(sortableColumnHeader.name).toEqual('th');
    });

    it(`should emit a sortChange event when sortable-column's header got clicked`, () => {
        testComponent.sortable = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const sortChangeSpy = vi.spyOn(testComponent, 'onThyTableColumnSortChange').mockReturnValue(undefined);
        expect(sortChangeSpy).toHaveBeenCalledTimes(0);
        const sortableColumnHeader = tableComponent.query(By.css('.thy-table-column-sortable'));
        sortableColumnHeader.nativeElement.dispatchEvent(createFakeEvent('click'));
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const args = (vi.mocked(sortChangeSpy).mock.calls[0] as any[])[0];
        expect(args.direction).toEqual(ThyTableSortDirection.desc);

        sortableColumnHeader.nativeElement.dispatchEvent(createFakeEvent('click'));
        const args2 = (vi.mocked(sortChangeSpy).mock.calls[1] as any[])[0];
        expect(args2.direction).toEqual(ThyTableSortDirection.asc);

        sortableColumnHeader.nativeElement.dispatchEvent(createFakeEvent('click'));
        const args3 = (vi.mocked(sortChangeSpy).mock.calls[2] as any[])[0];
        expect(args3.direction).toEqual(ThyTableSortDirection.default);
    });
});

@Component({
    selector: 'thy-demo-row-tracking-table',
    template: `
        <thy-table [thyVariant]="variant" thyRowKey="id" thyGroupBy="group_id" [thyModel]="model" [thyGroups]="groups">
            <ng-template #group let-group>{{ group.id }}</ng-template>
            <thy-table-column thyTitle="名称" thyModelKey="name"></thy-table-column>
        </thy-table>
    `,
    imports: [ThyTable, ThyTableColumnComponent]
})
class ThyDemoRowTrackingTableComponent {
    variant = 'list';

    groups = [{ id: 'g1', expand: true }];

    model: {
        id?: number;
        group_id: string;
        name: string;
    }[] = [
        { id: 1, group_id: 'g1', name: 'A' },
        { id: 2, group_id: 'g1', name: 'B' },
        { id: 3, group_id: 'g1', name: 'C' },
        { id: 4, group_id: 'g1', name: 'D' }
    ];
}

describe('ThyTable: row tracking', () => {
    let fixture!: ComponentFixture<ThyDemoRowTrackingTableComponent>;
    let testComponent!: ThyDemoRowTrackingTableComponent;

    const getRows = (): HTMLElement[] => Array.from(fixture.nativeElement.querySelectorAll('tbody tr:not(.thy-table-group)'));
    const getText = (row: HTMLElement) => row.textContent!.trim();

    function expectRowsMovedWithModel() {
        const rowsBefore = new Map(getRows().map(row => [getText(row), row]));
        testComponent.model = [...testComponent.model].reverse();
        testComponent.groups = [...testComponent.groups];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const rowsAfter = getRows();
        expect(rowsAfter.map(getText)).toEqual(['D', 'C', 'B', 'A']);
        rowsAfter.forEach(row => {
            expect(row).toBe(rowsBefore.get(getText(row))!);
        });
    }

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });
        fixture = TestBed.createComponent(ThyDemoRowTrackingTableComponent);
        testComponent = fixture.componentInstance;
    });

    it('should move list rows with thyRowKey when model order changes', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expectRowsMovedWithModel();
    });

    it('should move group children with thyRowKey when model order changes', () => {
        testComponent.variant = 'group';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expectRowsMovedWithModel();
    });

    it('should fall back to index when rows have no thyRowKey value', () => {
        const warnSpy = vi.spyOn(console, 'warn').mockReturnValue(undefined);
        testComponent.model = testComponent.model.map(({ id, ...row }) => row);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        testComponent.model = [...testComponent.model].reverse();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(getRows().map(getText)).toEqual(['D', 'C', 'B', 'A']);
        expect(vi.mocked(warnSpy).mock.calls.some(args => String(args[0]).includes('NG0955'))).toBe(false);
    });

    it('should not duplicate group children when only thyModel changes', () => {
        testComponent.variant = 'group';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        testComponent.model = [...testComponent.model].reverse();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(getRows().map(getText)).toEqual(['D', 'C', 'B', 'A']);
    });
});

@Component({
    selector: 'thy-demo-skeleton-columns-table',
    template: `
        <thy-table [thyModel]="[]" [thyLoadingDone]="false" [thyColumnSkeletonTypes]="skeletonTypes">
            @for (column of columns; track $index) {
                <thy-table-column [thyTitle]="column.title" [thyWidth]="column.width"></thy-table-column>
            }
        </thy-table>
    `,
    imports: [ThyTableModule]
})
class ThyDemoSkeletonColumnsTableComponent {
    columns = [
        { title: 'Key', width: '15%' },
        { title: 'Summary', width: '' },
        { title: 'Assignee', width: '20%' }
    ];

    skeletonTypes = ['title', 'default', 'member'];
}

describe('ThyTable: skeleton columns', () => {
    let fixture: ComponentFixture<ThyDemoSkeletonColumnsTableComponent>;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr()), provideNoopAnimations()]
        });
        fixture = TestBed.createComponent(ThyDemoSkeletonColumnsTableComponent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    });

    function skeletonColumns(): SafeAny[] {
        return fixture.debugElement.query(By.directive(ThyTable)).componentInstance.skeletonColumns();
    }

    function skeletonColWidths(): (string | null)[] {
        const cols: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('thy-table-skeleton col'));
        return cols.map(col => col.getAttribute('width'));
    }

    it('should use widths bound to dynamically created columns', () => {
        expect(skeletonColWidths()).toEqual(['15%', 'auto', '20%']);
        expect(skeletonColumns().map(column => column.type)).toEqual(['title', 'default', 'member']);
    });

    it('should follow width and skeleton type changes', () => {
        const columns = skeletonColumns();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(skeletonColumns()).toBe(columns);

        fixture.componentInstance.columns = [
            { title: 'Key', width: '30%' },
            { title: 'Summary', width: '' },
            { title: 'Assignee', width: '20%' }
        ];
        fixture.componentInstance.skeletonTypes = ['default', 'default', 'member'];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(skeletonColWidths()).toEqual(['30%', 'auto', '20%']);
        expect(skeletonColumns().map(column => column.type)).toEqual(['default', 'default', 'member']);
    });

    it('should follow width assigned in code until thyWidth changes', () => {
        const column: ThyTableColumnComponent = fixture.debugElement.query(By.directive(ThyTable)).componentInstance.columns[1];
        column.width = '120px';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(skeletonColWidths()).toEqual(['15%', '120px', '20%']);

        fixture.componentInstance.columns = [
            { title: 'Key', width: '15%' },
            { title: 'Summary', width: '40%' },
            { title: 'Assignee', width: '20%' }
        ];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(column.width).toBe('40%');
        expect(skeletonColWidths()).toEqual(['15%', '40%', '20%']);
    });
});

@Component({
    selector: 'thy-demo-dynamic-column-table',
    template: `
        <thy-table [thyModel]="model" thyRowKey="id">
            <thy-table-column thyModelKey="checked" thyType="checkbox" [thySelections]="selections"></thy-table-column>
            <thy-table-column [thyTitle]="title" thyModelKey="name"></thy-table-column>
        </thy-table>
    `,
    imports: [ThyTable, ThyTableColumnComponent]
})
class ThyDemoDynamicColumnTableComponent {
    title = 'Old Title';
    selections: string[] = [];
    model = [{ id: '1', name: 'A', checked: false }];
}

describe('ThyTable: dynamic column inputs', () => {
    let fixture: ComponentFixture<ThyDemoDynamicColumnTableComponent>;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr()), provideNoopAnimations()]
        });
        fixture = TestBed.createComponent(ThyDemoDynamicColumnTableComponent);
        fixture.detectChanges();
    });

    it('should update header title when thyTitle changes', () => {
        expect(fixture.nativeElement.querySelectorAll('th')[1].innerText.trim()).toBe('Old Title');
        fixture.componentInstance.title = 'New Title';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelectorAll('th')[1].innerText.trim()).toBe('New Title');
    });

    it('should update row checkbox when thySelections changes', fakeAsync(() => {
        const checkbox = fixture.nativeElement.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
        expect(checkbox.checked).toBe(false);
        fixture.componentInstance.selections = ['1'];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.detectChanges();
        expect(checkbox.checked).toBe(true);
    }));
});

@Component({
    selector: 'thy-demo-selections-getter-table',
    template: `
        <thy-table [thyModel]="model" thyRowKey="id">
            <thy-table-column thyModelKey="checked" thyType="checkbox" [thySelections]="selectedRows"></thy-table-column>
            <thy-table-column thyModelKey="name" thyTitle="Name"></thy-table-column>
        </thy-table>
    `,
    imports: [ThyTable, ThyTableColumnComponent]
})
class ThyDemoSelectionsGetterTableComponent {
    model = [
        { id: '1', name: 'A', checked: false },
        { id: '2', name: 'B', checked: false }
    ];

    get selectedRows() {
        return this.model.filter(row => row.id === '1');
    }
}

@Component({
    selector: 'thy-demo-selections-fixed-table',
    template: `
        <thy-table [thyModel]="model" thyRowKey="id">
            <thy-table-column thyModelKey="checked" thyType="checkbox" [thySelections]="selections" [thyExpand]="expand"></thy-table-column>
            <thy-table-column thyModelKey="name" thyTitle="Name" [thyFixed]="fixed"></thy-table-column>
        </thy-table>
    `,
    imports: [ThyTable, ThyTableColumnComponent]
})
class ThyDemoSelectionsFixedTableComponent {
    selections = ['1'];
    fixed: 'left' | 'right' | undefined = undefined;
    expand = false;
    model = [{ id: '1', name: 'A', checked: false }];
}

describe('ThyTable: selections edge cases', () => {
    it('should not throw infinite change detection when thySelections returns a new array each CD', fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr()), provideNoopAnimations()]
        });
        const fixture = TestBed.createComponent(ThyDemoSelectionsGetterTableComponent);
        const appRef = TestBed.inject(ApplicationRef);
        fixture.detectChanges();
        tick();
        expect(() => {
            for (let i = 0; i < 3; i++) {
                fixture.componentRef.changeDetectorRef.markForCheck();
                appRef.tick();
                tick();
            }
        }).not.toThrow();
        const checkbox = fixture.nativeElement.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
        expect(checkbox.checked).toBe(true);
    }));

    it('should keep user selection when fixed or expand changes', fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr()), provideNoopAnimations()]
        });
        const fixture = TestBed.createComponent(ThyDemoSelectionsFixedTableComponent);
        fixture.detectChanges();
        tick();
        fixture.detectChanges();
        const checkbox = fixture.nativeElement.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
        expect(checkbox.checked).toBe(true);

        checkbox.click();
        fixture.detectChanges();
        tick();
        fixture.detectChanges();
        expect(checkbox.checked).toBe(false);

        fixture.componentInstance.fixed = 'left';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.detectChanges();
        expect(checkbox.checked).toBe(false);

        fixture.componentInstance.expand = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.detectChanges();
        expect(checkbox.checked).toBe(false);
    }));
});
