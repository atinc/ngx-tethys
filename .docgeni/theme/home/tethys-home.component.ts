import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { injectViewContext, ThemeOutlet } from '@docgeni/template';
import { ThyAlertModule } from 'ngx-tethys/alert';
import { ThyAvatarModule } from 'ngx-tethys/avatar';
import { ThyBadgeModule } from 'ngx-tethys/badge';
import { ThyButtonModule } from 'ngx-tethys/button';
import { ThyCopyModule } from 'ngx-tethys/copy';
import { ThyIconModule } from 'ngx-tethys/icon';
import { ThyMessageService } from 'ngx-tethys/message';
import { ThyProgressModule } from 'ngx-tethys/progress';
import { ThyRateModule } from 'ngx-tethys/rate';
import { ThySwitchModule } from 'ngx-tethys/switch';
import { ThyTagModule } from 'ngx-tethys/tag';
import { getHomeCopy } from './home-copy';

interface DemoTask {
    id: number;
    title: string;
    tag: string;
    tagColor: string;
    done: boolean;
    avatar: string;
    meta: string;
}

interface HomeCategory {
    id: string;
    title: string;
    description: string;
    icon: string;
    href: string;
    count: number;
    items: { title: string; path?: string }[];
}

interface CategoryGroup {
    id?: string;
    title: string;
    items?: { title: string; path?: string }[];
}

const CATEGORY_ICONS: Record<string, string> = {
    general: 'applet',
    layout: 'grid',
    nav: 'toc',
    form: 'note-edit',
    display: 'view-report',
    feedback: 'feedback',
    other: 'magic'
};

const FEATURE_META = [
    { icon: 'rocket', tone: 'blue' },
    { icon: 'applet', tone: 'purple' },
    { icon: 'code', tone: 'cyan' },
    { icon: 'palette', tone: 'pink' },
    { icon: 'sync', tone: 'green' },
    { icon: 'security', tone: 'orange' }
];

const TASK_COLORS = ['primary', 'info', 'warning', 'success'];

const STATUS_TAG_COLORS = ['primary', 'success', 'warning', 'danger', 'default'];

const CODE_BODIES = [
    {
        language: 'bash',
        code: `# Add TETHYS to an existing Angular project
ng add ngx-tethys

# ✓ Install ngx-tethys and @tethys/icons
# ✓ Configure global styles and icon assets
# ✓ Generate a ready-to-run example

ng serve`
    },
    {
        language: 'ts',
        code: `import { ThyButtonModule } from 'ngx-tethys/button';

@Component({
  imports: [ThyButtonModule],
  template: \`
    <button thyButton="primary">Primary</button>
  \`
})
export class App {}`
    },
    {
        language: 'scss',
        code: `// Customize the brand theme with Sass variables
@use 'ngx-tethys/styles/variables.scss' with (
  $primary: #6698ff
);
@use 'ngx-tethys/styles/index.scss';`
    }
];

@Component({
    selector: 'thy-docgeni-home',
    templateUrl: './tethys-home.component.html',
    imports: [
        FormsModule,
        ThemeOutlet,
        ThyAlertModule,
        ThyAvatarModule,
        ThyBadgeModule,
        ThyButtonModule,
        ThyCopyModule,
        ThyIconModule,
        ThyProgressModule,
        ThyRateModule,
        ThySwitchModule,
        ThyTagModule
    ]
})
export class TethysHome {
    private readonly view = injectViewContext();
    private readonly messageService = inject(ThyMessageService);
    private readonly titleService = inject(Title);
    private readonly metaService = inject(Meta);

    readonly copy = computed(() => getHomeCopy(this.view.locale()));
    readonly localeShort = computed(() => (this.view.locale() || 'zh-cn').split('-')[0]);
    readonly installCommand = 'ng add ngx-tethys';
    readonly statusTagColors = STATUS_TAG_COLORS;

    readonly codeTabs = computed(() =>
        CODE_BODIES.map((body, index) => ({
            ...body,
            label: this.copy().quickstart.codeTabs[index]
        }))
    );

    readonly features = computed(() =>
        this.copy().features.items.map((item, index) => ({
            ...FEATURE_META[index],
            ...item
        }))
    );

    private readonly doneState = signal<boolean[]>([true, true, false, false]);

    readonly tasks = computed<DemoTask[]>(() =>
        this.copy().tasks.map((task, index) => ({
            ...task,
            id: index + 1,
            tagColor: TASK_COLORS[index] ?? 'default',
            done: this.doneState()[index] ?? false
        }))
    );

    readonly completedCount = computed(() => this.tasks().filter(task => task.done).length);
    readonly progressValue = computed(() => Math.round((this.completedCount() / Math.max(this.tasks().length, 1)) * 100));

    readonly activeCodeTab = signal(0);
    readonly activeCode = computed(() => this.codeTabs()[this.activeCodeTab()]);
    readonly buttonLoading = signal(false);
    readonly progressDemo = signal(72);

    readonly navigationChannel = computed(() => {
        const navs = this.view.navs() ?? [];
        return navs.find(nav => nav.lib === 'ngx-tethys') ?? navs.find(nav => nav.path === 'components');
    });

    readonly categories = computed<HomeCategory[]>(() => {
        const groups = ((this.navigationChannel()?.items ?? []) as CategoryGroup[]).filter(group => (group.items?.length ?? 0) > 0);
        const descriptions = this.copy().categories.descriptions;
        return groups.map(group => {
            const id = group.id ?? group.title;
            const items = (group.items ?? []).filter(item => item.path);
            return {
                id,
                title: group.title,
                description: descriptions[id] ?? descriptions['other'] ?? '',
                icon: CATEGORY_ICONS[id] ?? 'applet',
                href: items[0]?.path ? items[0].path.split('/').slice(0, 2).join('/') : 'components',
                count: items.length,
                items: items.slice(0, 5).map(item => ({ title: item.title, path: item.path }))
            };
        });
    });

    readonly componentCount = computed(() => {
        const count = this.categories().reduce((total, category) => total + category.count, 0);
        return count || 81;
    });

    // Forms need plain properties for [(ngModel)]
    rating = 5;
    autoFlow = true;
    notifyEnabled = true;

    constructor() {
        effect(() => {
            const copy = this.copy();
            this.titleService.setTitle(copy.metaTitle);
            this.metaService.updateTag({ name: 'description', content: copy.metaDescription });
        });
    }

    stepIndex(index: number): string {
        return String(index + 1).padStart(2, '0');
    }

    toggleTask(id: number) {
        this.doneState.update(state => state.map((done, index) => (index === id - 1 ? !done : done)));
    }

    onCreateTask() {
        this.messageService.success(this.copy().messages.task);
    }

    onButtonDemoClick() {
        this.messageService.success(this.copy().messages.button);
    }

    onLoadingDemo() {
        if (this.buttonLoading()) {
            return;
        }
        this.buttonLoading.set(true);
        setTimeout(() => this.buttonLoading.set(false), 1600);
    }

    onNotifyDemo() {
        this.messageService.info(this.copy().messages.info);
    }

    adjustProgress(delta: number) {
        this.progressDemo.update(value => Math.min(100, Math.max(0, value + delta)));
    }
}
