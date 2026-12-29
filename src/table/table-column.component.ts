import {
    Component,
    ElementRef,
    EventEmitter,
    InjectionToken,
    OnInit,
    Output,
    TemplateRef,
    ViewEncapsulation,
    computed,
    effect,
    inject,
    contentChild,
    input,
    linkedSignal
} from '@angular/core';
import { coerceBooleanProperty, coerceCssPixelValue, isArray, isObject } from 'ngx-tethys/util';
import { ThyTableSortDirection, ThyTableSortEvent } from './table.interface';
import { SafeAny } from 'ngx-tethys/types';

export interface IThyTableColumnParentComponent {
    rowKey: string;
    updateColumnSelections(key: string, selections: any): void;
    markForCheck?(): void;
}

/**
 * Injection token used to provide the parent component to options.
 */
export const THY_TABLE_COLUMN_PARENT_COMPONENT = new InjectionToken<IThyTableColumnParentComponent>('THY_TABLE_COLUMN_PARENT_COMPONENT');

export type FixedDirection = 'left' | 'right';

function areSelectionsEqual(a: any, b: any): boolean {
    if (a === b) {
        return true;
    }
    if (!isArray(a) || !isArray(b) || a.length !== b.length) {
        return false;
    }
    return a.every((item: any, index: number) => item === b[index]);
}

/**
 * 表格列组件
 * @name thy-table-column
 * @order 20
 */
@Component({
    selector: 'thy-table-column',
    template: '<ng-content></ng-content>',
    encapsulation: ViewEncapsulation.None
})
export class ThyTableColumnComponent implements OnInit {
    private el = inject(ElementRef);
    parent = inject(THY_TABLE_COLUMN_PARENT_COMPONENT, { optional: true })!;

    /**
     * 设置数据属性 Key，读取数组中对象的当前 Key 值
     * @type string
     */
    readonly thyModelKey = input<string>('');

    private readonly modelValue = linkedSignal(() => this.thyModelKey());

    public get model(): string {
        return this.modelValue();
    }
    public set model(value: string) {
        this.modelValue.set(value ?? '');
    }

    /**
     * 设置列名，显示在表头
     * @type string
     */
    readonly thyTitle = input<string>('');

    private readonly titleValue = linkedSignal(() => this.thyTitle());

    public get title(): string {
        return this.titleValue();
    }
    public set title(value: string) {
        this.titleValue.set(value ?? '');
    }

    /**
     * 设置列的特殊类型，序列号、选择框、单选框、切换按钮
     * @type string
     */
    readonly thyType = input<string>('');

    private readonly typeValue = linkedSignal(() => this.thyType());

    public get type(): string {
        return this.typeValue();
    }
    public set type(value: string) {
        this.typeValue.set(value ?? '');
    }

    /**
     * 设置列的宽度
     */
    readonly thyWidth = input<string, string | number>('', { transform: coerceCssPixelValue });

    private readonly widthValue = linkedSignal(() => this.thyWidth());

    public get width(): string {
        return this.widthValue();
    }
    public set width(value: string) {
        this.widthValue.set(value);
    }

    /**
     * 设置列的最小宽度
     */
    readonly thyMinWidth = input<string, string | number>('', { transform: coerceCssPixelValue });

    private readonly minWidthValue = linkedSignal(() => this.thyMinWidth());

    public get minWidth(): string {
        return this.minWidthValue();
    }
    public set minWidth(value: string) {
        this.minWidthValue.set(value);
    }

    /**
     * 设置列的样式
     */
    readonly thyClassName = input<string, string | null | undefined>('', { transform: value => value ?? '' });

    private readonly classNameValue = linkedSignal(() => this.thyClassName());

    public get className(): string {
        return this.classNameValue();
    }
    public set className(value: string) {
        this.classNameValue.set(value ?? '');
    }

    /**
     * 设置列头部的 Class，即 th 元素上的样式
     * @type string
     */
    readonly thyHeaderClassName = input<string, string | null | undefined>('', { transform: value => value ?? '' });

    private readonly headerClassNameValue = linkedSignal(() => this.thyHeaderClassName());

    public get headerClassName(): string {
        return this.headerClassNameValue();
    }
    public set headerClassName(value: string) {
        this.headerClassNameValue.set(value ?? '');
    }

    /**
     * 设置自定义类型的禁用状态
     * @type boolean
     */
    readonly thyDisabled = input(false, { transform: coerceBooleanProperty });

    private readonly disabledValue = linkedSignal(() => this.thyDisabled());

    public get disabled(): boolean {
        return this.disabledValue();
    }
    public set disabled(value: boolean) {
        this.disabledValue.set(value);
    }

    /**
     * thyType 为 checkbox 或者 radio 类型时选中的数据 ，支持单个对象，单个 Id，同时支持多个 Id，多个对象
     */
    readonly thySelections = input<any>(undefined);

    private readonly selectionsValue = linkedSignal(() => this.normalizeSelections(this.thySelections()), {
        equal: areSelectionsEqual
    });

    get selections() {
        return this.selectionsValue();
    }
    set selections(value: any) {
        this.selectionsValue.set(this.normalizeSelections(value));
    }

    /**
     * 设置数据为空的时候显示的文本
     * @type string
     */
    readonly thyDefaultText = input<string>('');

    private readonly defaultTextValue = linkedSignal(() => this.thyDefaultText());

    public get defaultText(): string {
        return this.defaultTextValue();
    }
    public set defaultText(value: string) {
        this.defaultTextValue.set(value ?? '');
    }

    /**
     * 设置 Tree 模式下折叠展开按钮展示列，不传默认第一列
     */
    readonly thyExpand = input(false, { transform: coerceBooleanProperty });

    private readonly expandValue = linkedSignal(() => this.thyExpand());

    public get expand(): boolean {
        return this.expandValue();
    }
    public set expand(value: boolean) {
        this.expandValue.set(value);
    }

    /**
     * 是否开启列排序功能（开启时 thyModelKey 为 必传）
     * @default false
     */
    readonly thySortable = input(false, { transform: coerceBooleanProperty });

    private readonly sortableValue = linkedSignal(() => this.validateSortable(this.thySortable()));

    public get sortable(): boolean {
        return this.sortableValue();
    }
    public set sortable(value: boolean) {
        this.sortableValue.set(this.validateSortable(value));
    }

    /**
     * 默认列排序顺序
     * @type 'asc' | 'desc' | ''
     */
    readonly thySortDirection = input<ThyTableSortDirection>(ThyTableSortDirection.default);

    private readonly sortDirectionValue = linkedSignal(() => this.thySortDirection());

    public get sortDirection(): ThyTableSortDirection {
        return this.sortDirectionValue();
    }
    public set sortDirection(value: ThyTableSortDirection) {
        this.sortDirectionValue.set(value ?? ThyTableSortDirection.default);
    }

    /**
     * 设置固定列
     */
    readonly thyFixed = input<FixedDirection | undefined>(undefined);

    private readonly fixedValue = linkedSignal(() => this.thyFixed());

    public get fixed(): FixedDirection | undefined {
        return this.fixedValue();
    }
    public set fixed(value: FixedDirection | undefined) {
        this.fixedValue.set(value);
    }

    /**
     * 当前列是否是操作列，设置为 true 时会追加 thy-operation-links 样式类，文字居中
     * @default false
     */
    readonly thyOperational = input(false, { transform: coerceBooleanProperty });

    private readonly operationalValue = linkedSignal(() => this.thyOperational());

    public get operational(): boolean {
        return this.operationalValue();
    }
    public set operational(value: boolean) {
        this.operationalValue.set(value);
    }

    /**
     * 当前列是否是次要列，设置为 true 时会追加 thy-table-column-secondary 样式类，文字颜色为 $gray-600
     * @default false
     */
    readonly thySecondary = input(false, { transform: coerceBooleanProperty });

    private readonly secondaryValue = linkedSignal(() => this.thySecondary());

    public get secondary(): boolean {
        return this.secondaryValue();
    }
    public set secondary(value: boolean) {
        this.secondaryValue.set(value);
    }

    /**
     * 列排序修改事件
     */
    @Output('thySortChange') readonly sortChange: EventEmitter<ThyTableSortEvent> = new EventEmitter<ThyTableSortEvent>();

    readonly headerTemplateRef = contentChild<TemplateRef<any>>('header');

    private readonly cellTemplate = contentChild<TemplateRef<any>>('cell');

    private readonly firstTemplateRef = contentChild(TemplateRef);

    readonly cellTemplateRef = computed(() => {
        const cell = this.cellTemplate();
        if (cell) {
            return cell;
        }
        if (!this.headerTemplateRef()) {
            return this.firstTemplateRef() ?? undefined;
        }
        return undefined;
    });

    public key!: string;

    public left?: number;

    public right?: number;

    private hasSelectionsEffectRun = false;

    constructor() {
        effect(() => {
            const selections = this.selectionsValue();
            const isFirstRun = !this.hasSelectionsEffectRun;
            this.hasSelectionsEffectRun = true;
            if (!isFirstRun && selections && this.key) {
                this.parent.updateColumnSelections(this.key, selections);
            }
        });
    }

    ngOnInit() {
        this.key = this._generateKey();
    }

    private validateSortable(value: boolean): boolean {
        if (value && !this.thyModelKey()) {
            throw new Error(`thyModelKey is required when sortable`);
        }
        return value;
    }

    private normalizeSelections(value: any): any {
        if (!value) {
            return value;
        }
        const selections = isArray(value) ? value : [value];
        return selections.map((item: string | number | object) => {
            return isObject(item) ? (item as Record<string, SafeAny>)[this.parent.rowKey] : item;
        });
    }

    private _generateKey() {
        return `[$$column]${Math.random().toString(16).slice(2, 10)}`;
    }
}
