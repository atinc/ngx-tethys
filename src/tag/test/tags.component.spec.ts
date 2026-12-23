import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { TestBed, waitForAsync, ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ThyTags, ThyTagModule } from 'ngx-tethys/tag';
import { ThyIconModule } from 'ngx-tethys/icon';
import { provideHttpClient, withXhr } from '@angular/common/http';

@Component({
    selector: 'thy-tags-basic-test',
    template: `
        <thy-tags>
            <thy-tag id="default">Default Tag</thy-tag>
            <thy-tag id="tag1">Tag1</thy-tag>
        </thy-tags>
    `,
    imports: [ThyTagModule, ThyIconModule]
})
export class ThyTagsBasicTestComponent implements OnInit {
    constructor() {}

    ngOnInit(): void {}
}

describe('thy-tags', () => {
    let fixture!: ComponentFixture<ThyTagsBasicTestComponent>;

    beforeEach(waitForAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        }).compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyTagsBasicTestComponent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    });

    it('should create thy-tags', () => {
        const tagsDebugElement = fixture.debugElement.query(By.directive(ThyTags));
        expect(tagsDebugElement).toBeTruthy();
        const tagsElement: HTMLElement = tagsDebugElement.nativeElement;
        expect(tagsElement.classList.contains('thy-tags')).toBeTruthy();
        expect(tagsElement.textContent).toContain('Default Tag');
        expect(tagsElement.textContent).toContain('Tag1');
    });
});
