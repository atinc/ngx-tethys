import { Component, TemplateRef, ViewEncapsulation, computed, input, viewChild } from '@angular/core';
import { ThySkeletonCircle, ThySkeletonRectangle } from 'ngx-tethys/skeleton';
import { ThyTableSkeletonColumn } from './table.interface';
import { ThyViewOutletDirective } from 'ngx-tethys/shared';
import { ThyTableColumnSkeletonType } from './enums';
import { ThyTableSize, ThyTableAppearance, ThyTableTheme } from './table.type';
import { coerceBooleanProperty, coerceCssPixelValue } from 'ngx-tethys/util';
import { SafeAny } from 'ngx-tethys/types';

const COLUMN_COUNT = 5;

/**
 * 表格的骨架屏组件
 * @name thy-table-skeleton
 */
@Component({
    selector: 'thy-table-skeleton',
    templateUrl: './table-skeleton.component.html',
    host: {
        class: 'thy-table-skeleton'
    },
    encapsulation: ViewEncapsulation.None,
    imports: [ThyViewOutletDirective, ThySkeletonRectangle, ThySkeletonCircle]
})
export class ThyTableSkeleton {
    readonly titleTemplate = viewChild<TemplateRef<SafeAny>>('titleTemplate');

    readonly memberTemplate = viewChild<TemplateRef<SafeAny>>('memberTemplate');

    readonly checkboxTemplate = viewChild<TemplateRef<SafeAny>>('checkboxTemplate');

    /**
     * 骨架边框圆角
     */
    readonly thyBorderRadius = input<string, string | number>(undefined, { transform: coerceCssPixelValue });

    /**
     * 表格内容骨架高度
     */
    readonly thyRowHeight = input<string, string | number>('20px', { transform: coerceCssPixelValue });

    /**
     * 是否开启动画
     * @default true
     */
    readonly thyAnimated = input(true, { transform: coerceBooleanProperty });

    /**
     * 动画速度
     */
    readonly thyAnimatedInterval = input<string>();

    /**
     * 骨架主色
     */
    readonly thyPrimaryColor = input<string>();

    /**
     * 骨架次色
     */
    readonly thySecondaryColor = input<string>();

    /**
     * 行数
     */
    readonly thyRowCount = input(0, {
        transform: (value: number | string) => +value
    });

    readonly rowCount = computed(() => Array.from({ length: this.thyRowCount() }));

    /**
     * 是否展示骨架头
     * @default false
     */
    readonly thyHeadless = input(false, { transform: coerceBooleanProperty });

    /**
     * 骨架屏的外观
     * @type default | bordered | boxed
     */
    readonly thyAppearance = input<ThyTableAppearance>();

    /**
     * 骨架屏的风格（已废弃，将在 v23 彻底删除），请使用 thyAppearance
     * @deprecated please use thyAppearance, will be removed in v23
     * @type default | bordered | boxed
     */
    readonly thyTheme = input<ThyTableTheme>('default');

    readonly appearance = computed(() => this.thyAppearance() || this.thyTheme() || 'default');

    /**
     * 骨架屏的大小
     * @type xs | sm | md | lg | xlg | default
     * @default md
     */
    readonly thySize = input<ThyTableSize>('md');

    /**
     * 设置表格最小宽度
     */
    readonly thyMinWidth = input<string, string | number>('', { transform: coerceCssPixelValue });

    /**
     * 表格列骨架的配置项，支持配置列宽、骨架类型
     * @type ThyTableSkeletonColumn[]
     */
    readonly thyColumns = input<ThyTableSkeletonColumn[]>();

    readonly columns = computed(() => {
        const columns = this.thyColumns();
        if (columns && columns.length) {
            return columns;
        }
        return [...this.defaultColumns];
    });

    public titleHeight = '20px';

    public titleWidth = '50px';

    public checkboxWidth = '20px';

    public avatarSize = '24px';

    public columnType = ThyTableColumnSkeletonType;

    readonly skeletonColumnsMap = computed(() => {
        return {
            [ThyTableColumnSkeletonType.title]: this.titleTemplate(),
            [ThyTableColumnSkeletonType.member]: this.memberTemplate(),
            [ThyTableColumnSkeletonType.checkbox]: this.checkboxTemplate()
        };
    });

    readonly tableClassMap = computed(() => {
        const size = this.thySize();
        const appearance = this.appearance();
        return {
            table: true,
            'table-bordered': appearance === 'bordered',
            'table-boxed': appearance === 'boxed',
            [`table-${size}`]: !!size
        };
    });

    private defaultColumns = Array.from({ length: COLUMN_COUNT }).map((item, index: number) => {
        if (index === 0) {
            return {
                width: '40%',
                type: ThyTableColumnSkeletonType.title
            };
        } else if (index === 1) {
            return {
                width: '17%',
                type: ThyTableColumnSkeletonType.member
            };
        } else {
            return {
                width: 'auto',
                type: ThyTableColumnSkeletonType.default
            };
        }
    });
}
