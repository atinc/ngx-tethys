import {
    Component,
    ElementRef,
    EventEmitter,
    InjectionToken,
    Input,
    OnInit,
    Output,
    TemplateRef,
    ViewEncapsulation,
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

    private readonly modelValue = signal('');

    /**
     * 设置数据属性 Key，读取数组中对象的当前 Key 值
     * @type string
     */
    @Input('thyModelKey')
    get model(): string {
        return this.modelValue();
    }
    set model(value: string) {
        this.modelValue.set(value ?? '');
    }

    private readonly titleValue = signal('');

    /**
     * 设置列名，显示在表头
     * @type string
     */
    @Input('thyTitle')
    get title(): string {
        return this.titleValue();
    }
    set title(value: string) {
        this.titleValue.set(value ?? '');
    }

    private readonly typeValue = signal('');

    /**
     * 设置列的特殊类型，序列号、选择框、单选框、切换按钮
     * @type string
     */
    @Input('thyType')
    get type(): string {
        return this.typeValue();
    }
    set type(value: string) {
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

    private readonly minWidthValue = signal('');

    public get minWidth(): string {
        return this.minWidthValue();
    }
    public set minWidth(value: string) {
        this.minWidthValue.set(value);
    }

    /**
     * 设置列的最小宽度
     */
    @Input()
    set thyMinWidth(value: string | number) {
        this.minWidth = coerceCssPixelValue(value);
    }

    private readonly classNameValue = signal('');

    /**
     * 设置列的样式
     */
    @Input('thyClassName')
    get className(): string {
        return this.classNameValue();
    }
    set className(value: string) {
        this.classNameValue.set(value ?? '');
    }

    private readonly headerClassNameValue = signal('');

    /**
     * 设置列头部的 Class，即 th 元素上的样式
     * @type string
     */
    @Input('thyHeaderClassName')
    get headerClassName(): string {
        return this.headerClassNameValue();
    }
    set headerClassName(value: string) {
        this.headerClassNameValue.set(value ?? '');
    }

    private readonly disabledValue = signal(false);

    /**
     * 设置自定义类型的禁用状态
     * @type boolean
     */
    @Input({ alias: 'thyDisabled', transform: coerceBooleanProperty })
    get disabled(): boolean {
        return this.disabledValue();
    }
    set disabled(value: boolean) {
        this.disabledValue.set(value);
    }

    readonly selectionVersion = signal(0);

    /**
     * thyType 为 checkbox 或者 radio 类型时选中的数据 ，支持单个对象，单个 Id，同时支持多个 Id，多个对象
     */
    @Input('thySelections')
    set selections(value: any) {
        if (value) {
            this._selections = isArray(value) ? value : [value];
            this._selections = this._selections.map((item: string | number | object) => {
                return isObject(item) ? (item as Record<string, SafeAny>)[this.parent.rowKey] : item;
            });
            if (!this._firstChange) {
                this.parent.updateColumnSelections(this.key, this._selections);
                this.selectionVersion.update(version => version + 1);
            }
        }
    }

    get selections() {
        return this._selections;
    }
    /**
     * 设置数据为空的时候显示的文本
     * @type string
     */
    private readonly defaultTextValue = signal('');

    @Input('thyDefaultText')
    get defaultText(): string {
        return this.defaultTextValue();
    }
    set defaultText(value: string) {
        this.defaultTextValue.set(value ?? '');
    }

    private readonly expandValue = signal(false);

    /**
     * 设置 Tree 模式下折叠展开按钮展示列，不传默认第一列
     */
    @Input({ alias: 'thyExpand', transform: coerceBooleanProperty })
    get expand(): boolean {
        return this.expandValue();
    }
    set expand(value: boolean) {
        this.expandValue.set(value);
    }

    private readonly sortableValue = signal(false);

    public get sortable(): boolean {
        return this.sortableValue();
    }

    /**
     * 是否开启列排序功能（开启时 thyModelKey 为 必传）
     * @default false
     */
    @Input({ transform: coerceBooleanProperty })
    set thySortable(value: boolean) {
        if (value) {
            if (this.model) {
                this.sortableValue.set(true);
            } else {
                throw new Error(`thyModelKey is required when sortable`);
            }
        } else {
            this.sortableValue.set(false);
        }
    }

    private readonly sortDirectionValue = signal<ThyTableSortDirection>(ThyTableSortDirection.default);

    /**
     * 默认列排序顺序
     * @type 'asc' | 'desc' | ''
     */
    @Input('thySortDirection')
    get sortDirection(): ThyTableSortDirection {
        return this.sortDirectionValue();
    }
    set sortDirection(value: ThyTableSortDirection) {
        this.sortDirectionValue.set(value ?? ThyTableSortDirection.default);
    }

    private readonly fixedValue = signal<FixedDirection | undefined>(undefined);

    /**
     * 设置固定列
     */
    @Input('thyFixed')
    get fixed(): FixedDirection | undefined {
        return this.fixedValue();
    }
    set fixed(value: FixedDirection | undefined) {
        this.fixedValue.set(value);
    }

    private readonly operationalValue = signal<boolean | undefined>(undefined);

    /**
     * 当前列是否是操作列，设置为 true 时会追加 thy-operation-links 样式类，文字居中
     * @default false
     */
    @Input({ alias: 'thyOperational', transform: coerceBooleanProperty })
    get operational(): boolean | undefined {
        return this.operationalValue();
    }
    set operational(value: boolean | undefined) {
        this.operationalValue.set(value);
    }

    private readonly secondaryValue = signal<boolean | undefined>(undefined);

    /**
     * 当前列是否是次要列，设置为 true 时会追加 thy-table-column-secondary 样式类，文字颜色为 $gray-600
     * @default false
     */
    @Input({ alias: 'thySecondary', transform: coerceBooleanProperty })
    get secondary(): boolean | undefined {
        return this.secondaryValue();
    }
    set secondary(value: boolean | undefined) {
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

    private _selections: any;

    private _firstChange = true;

    ngOnInit() {
        this.key = this._generateKey();
        this._firstChange = false;
    }

    private _generateKey() {
        return `[$$column]${Math.random().toString(16).slice(2, 10)}`;
    }
}
