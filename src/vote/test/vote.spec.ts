import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ThyVote, ThyVoteAppearance, ThyVoteColor, ThyVoteShape, ThyVoteType } from 'ngx-tethys/vote';
import { provideHttpClient, withXhr } from '@angular/common/http';

describe('ThyVote', () => {
    let fixture!: ComponentFixture<ThyDemoVoteBasicComponent>;
    let basicTestComponent!: ThyDemoVoteBasicComponent;
    let voteComponent!: DebugElement;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });

        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyDemoVoteBasicComponent);
        basicTestComponent = fixture.debugElement.componentInstance;
        voteComponent = fixture.debugElement.query(By.directive(ThyVote));
    });

    it('should have correct class', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('thy-vote-primary')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('thy-vote-horizontal')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('thy-vote-round')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('thy-vote-horizontal-size-default')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('has-voted')).toBe(true);
    });

    it('should have thy-vote-success when thyVote is success', () => {
        basicTestComponent.thyVote = 'success';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote-success')).toBe(true);
    });

    it('should have thy-vote-success when thyColor is success', () => {
        basicTestComponent.thyColor = 'success';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote-success')).toBe(true);
    });

    it('should have thy-vote-success-subtle when thyAppearance is subtle', () => {
        basicTestComponent.thyColor = 'success';
        basicTestComponent.thyAppearance = 'subtle';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote-success-subtle')).toBe(true);
    });

    it('should still work with deprecated thyVote success-weak', () => {
        basicTestComponent.thyVote = 'success-weak';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote-success-subtle')).toBe(true);
    });

    it('should prefer thyVote over thyColor', () => {
        basicTestComponent.thyVote = 'success';
        basicTestComponent.thyColor = 'primary';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote-success')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('thy-vote-primary')).toBe(false);
    });

    it('should still work with deprecated thyHasVoted and thyVoteCount', () => {
        const deprecatedFixture = TestBed.createComponent(ThyDemoVoteDeprecatedComponent);
        deprecatedFixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        deprecatedFixture.detectChanges();
        const deprecatedVote = deprecatedFixture.debugElement.query(By.directive(ThyVote));
        expect(deprecatedVote.nativeElement.classList.contains('has-voted')).toBe(true);
        expect(deprecatedVote.nativeElement.textContent).toContain('10');
    });

    it('should have thy-vote-vertical and hy-vote-vertical-size-sm when thyLayout is vertical', () => {
        basicTestComponent.layout = `vertical`;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('thy-vote-vertical')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('thy-vote-vertical-size-default')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('thy-vote-horizontal')).toBe(false);
    });

    it('should have thy-vote-vertical and thy-vote-vertical-size-sm when thySize is md', () => {
        basicTestComponent.layout = `vertical`;
        basicTestComponent.size = `sm`;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('thy-vote-vertical')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('thy-vote-vertical-size-sm')).toBe(true);
        expect(voteComponent.nativeElement.classList.contains('thy-vote-horizontal')).toBe(false);
    });

    it('should have thy-vote-disabled when thyDisabled is true', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote-disabled')).toBe(false);

        basicTestComponent.isDisabled = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote-disabled')).toBe(true);
    });

    it('should have thy-vote-round when thyShape is ellipse', () => {
        basicTestComponent.isRound = false;
        basicTestComponent.shape = 'ellipse';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote-round')).toBe(true);
    });

    it('should not have thy-vote-round when thyShape is rectangle', () => {
        basicTestComponent.isRound = true;
        basicTestComponent.shape = 'rectangle';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote-round')).toBe(false);
    });

    it('should prefer thyShape over deprecated thyRound', () => {
        basicTestComponent.isRound = true;
        basicTestComponent.shape = 'rectangle';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(voteComponent.nativeElement.classList.contains('thy-vote-round')).toBe(false);
    });
});

@Component({
    selector: 'thy-demo-label-basic',
    template: `
        <div
            [thyVote]="thyVote"
            [thyColor]="thyColor"
            [thyAppearance]="thyAppearance"
            [thyCount]="vote_count"
            [thyVoted]="hasVoted"
            [thyLayout]="layout"
            [thySize]="size"
            [thyRound]="isRound"
            [thyShape]="shape"
            [thyDisabled]="isDisabled"></div>
    `,
    imports: [ThyVote]
})
class ThyDemoVoteBasicComponent {
    vote_count = '10';
    hasVoted = true;
    thyVote: ThyVoteColor | ThyVoteType | '' = '';
    thyColor: ThyVoteColor | '' = '';
    thyAppearance: ThyVoteAppearance = 'fill';
    layout = '';
    size = '';
    isRound = true;
    shape: ThyVoteShape | undefined = undefined;
    isDisabled = false;
}

@Component({
    selector: 'thy-demo-vote-deprecated',
    template: ` <div thyVote [thyVoteCount]="vote_count" [thyHasVoted]="hasVoted"></div> `,
    imports: [ThyVote]
})
class ThyDemoVoteDeprecatedComponent {
    vote_count = '10';
    hasVoted = true;
}
