import {
    Component,
    ElementRef,
    EventEmitter,
    InjectionToken,
    OnInit,
    Output,
    TemplateRef,
    ViewEncapsulation,
    effect,
    inject,
    contentChild,
    computed,
    input,
    linkedSignal,
    signal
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

    /**
     * 设置列名，显示在表头
     * @type string
     */
    readonly thyTitle = input<string>('');

    /**
     * 设置列的特殊类型，序列号、选择框、单选框、切换按钮
     * @type string
     */
    readonly thyType = input<string>('');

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

    readonly selectionVersion = signal(0);

    /**
     * thyType 为 checkbox 或者 radio 类型时选中的数据 ，支持单个对象，单个 Id，同时支持多个 Id，多个对象
     */
    readonly thySelections = input<any>(undefined);

    /**
     * 设置数据为空的时候显示的文本
     * @type string
     */
    readonly thyDefaultText = input<string>('');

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

    public get sortable(): boolean {
        const sortable = this.thySortable();
        if (sortable && !this.thyModelKey()) {
            throw new Error(`thyModelKey is required when sortable`);
        }
        return sortable;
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

    /**
     * 当前列是否是操作列，设置为 true 时会追加 thy-operation-links 样式类，文字居中
     * @default false
     */
    readonly thyOperational = input(false, { transform: coerceBooleanProperty });

    /**
     * 当前列是否是次要列，设置为 true 时会追加 thy-table-column-secondary 样式类，文字颜色为 $gray-600
     * @default false
     */
    readonly thySecondary = input(false, { transform: coerceBooleanProperty });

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

    private _key!: string;

    /**
     * 读取 key 时订阅 selectionVersion，确保 [thySelections] 变化后表格视图重新渲染。
     */
    public get key(): string {
        this.selectionVersion();
        return this._key;
    }
    public set key(value: string) {
        this._key = value;
    }

    public left?: number;

    public right?: number;

    private hasSelectionsEffectRun = false;

    private previousSelections: any;

    constructor() {
        effect(() => {
            const value = this.thySelections();
            const changed = this.hasSelectionsEffectRun && value !== this.previousSelections;
            this.previousSelections = value;
            this.hasSelectionsEffectRun = true;
            if (changed && value && this.key) {
                this.parent.updateColumnSelections(this.key, this.normalizeSelections(value));
                this.selectionVersion.update(version => version + 1);
            }
        });
    }

    get selections() {
        return this.normalizeSelections(this.thySelections());
    }

    ngOnInit() {
        this.key = this._generateKey();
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
