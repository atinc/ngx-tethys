import { OverlayContainer } from '@angular/cdk/overlay';
import { XhrFactory } from '@angular/common';
import { Component, DebugElement, OnInit, ɵglobal, inject as coreInject, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, flush, inject, tick, waitForAsync } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { ThyDialogModule } from 'ngx-tethys/dialog';
import { MockXhrFactory, dispatchKeyboardEvent, dispatchMouseEvent } from 'ngx-tethys/testing';
import { keycodes } from 'ngx-tethys/util';
import { timer } from 'rxjs';
import { InternalImageInfo, ThyImagePreviewOptions, ThyImageService, ThyImageModule, ThyImagePreviewRef } from 'ngx-tethys/image';
import { fetchImageBlob } from '../utils';
import { provideHttpClient, withXhr } from '@angular/common/http';

let imageOnload: () => void;

@Component({
    selector: 'thy-image-preview-test',
    template: ` <button thyButton="primary" (click)="onClick()">Preview</button> `,
    imports: [ThyImageModule, ThyDialogModule]
})
export class ImagePreviewTestComponent implements OnInit {
    private thyImageService = coreInject(ThyImageService);
    private sanitizer = coreInject(DomSanitizer);

    images: InternalImageInfo[] = [
        {
            src: 'first.png',
            alt: 'first',
            name: 'first.jpg',
            size: '66kb',
            origin: {
                src: 'first.png'
            }
        },
        {
            src: 'second.png',
            alt: 'last',
            name: 'second.jpg',
            size: '44kb'
        }
    ];
    previewConfig: ThyImagePreviewOptions = {};
    imageRef!: ThyImagePreviewRef;

    ngOnInit(): void {
        const urlCreator = window.URL || window.webkitURL;
        this.images.forEach(img => {
            img.blob = new File([''], img.name!, { type: 'image/jpeg' });
            const objectURL = urlCreator.createObjectURL(img.blob);
            img.objectURL = this.sanitizer.bypassSecurityTrustUrl(objectURL);
        });
    }

    onClick() {
        this.imageRef = this.thyImageService.preview(this.images, this.previewConfig);
    }
}

describe('image-preview', () => {
    let fixture!: ComponentFixture<ImagePreviewTestComponent>;
    let basicTestComponent!: ImagePreviewTestComponent;
    let debugElement!: DebugElement;
    let overlayContainer!: OverlayContainer;
    let overlayContainerElement!: HTMLElement;
    let formElement!: HTMLElement;
    let mockXhrFactory!: MockXhrFactory;

    beforeEach(() => {
        mockXhrFactory = new MockXhrFactory();
        TestBed.configureTestingModule({
            imports: [ThyImageModule],
            providers: [
                provideHttpClient(withXhr()),
                provideNoopAnimations(),
                {
                    provide: XhrFactory,
                    useValue: mockXhrFactory
                }
            ]
        });
        TestBed.compileComponents();
        fixture = TestBed.createComponent(ImagePreviewTestComponent);
        basicTestComponent = fixture.debugElement.componentInstance;
        debugElement = fixture.debugElement;
        formElement = debugElement.nativeElement;
        document.documentElement.requestFullscreen = vi.fn().mockName('requestFullscreen');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    });

    beforeEach(inject([OverlayContainer], (_overlayContainer: OverlayContainer) => {
        overlayContainer = _overlayContainer;
        overlayContainerElement = _overlayContainer.getContainerElement();
    }));

    beforeEach(() => {
        Object.defineProperty(ɵglobal.Image.prototype, 'onload', {
            configurable: true,
            get: function () {
                return this._onload;
            },
            set: function (fn) {
                imageOnload = fn;
                this._onload = fn;
            }
        });
    });

    afterEach(() => {
        overlayContainer.ngOnDestroy();
    });

    it('should create image preview when click button', () => {
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(overlayContainerElement).toBeTruthy();
        expect(overlayContainerElement.querySelector('.thy-image-preview-wrap')).toBeTruthy();
        validImageSrc(overlayContainerElement, basicTestComponent.images[0]);
        expect(overlayContainerElement.querySelector('.thy-image-preview-operations')).toBeTruthy();
        expect(overlayContainerElement.querySelectorAll('.thy-action').length).toBe(9);
    });

    it('should show custom operations', () => {
        const previewSpy = vi.fn().mockName('view original');

        basicTestComponent.previewConfig = {
            zoom: 1,
            operations: [
                'zoom-out',
                'zoom-in',
                'rotate-right',
                'download',
                {
                    icon: 'preview',
                    name: '查看原图',
                    action: previewSpy,
                    type: 'view-original'
                }
            ]
        };
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(overlayContainerElement).toBeTruthy();
        expect(overlayContainerElement.querySelector('.thy-image-preview-wrap')).toBeTruthy();
        expect(overlayContainerElement.querySelector('.thy-image-preview-operations')).toBeTruthy();
        expect(overlayContainerElement.querySelectorAll('.thy-actions .thy-action').length).toBe(5);
        const operations = overlayContainerElement.querySelectorAll('.thy-actions .thy-action');
        const preview = operations[4] as HTMLElement;

        dispatchMouseEvent(preview, 'mouseenter');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(overlayContainerElement.textContent).toContain('查看原图');
        preview.click();

        expect(previewSpy).toHaveBeenCalledWith(basicTestComponent.images[0]);
    });

    it('should zoom out image when click zoom-out icon', () => {
        basicTestComponent.previewConfig.zoom = 0.2;
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const previousZoom = basicTestComponent.imageRef.previewInstance.zoom;
        expect(previousZoom).toBe(basicTestComponent.previewConfig.zoom);
        const operations = overlayContainerElement.querySelectorAll('.thy-actions .thy-action');
        const zoomOut = operations[0] as HTMLElement;
        dispatchMouseEvent(zoomOut, 'mouseenter');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(overlayContainerElement.textContent).toContain('缩小');
        zoomOut.click();

        let currentZoom = basicTestComponent.imageRef.previewInstance.zoom;
        let currentImageTransform = basicTestComponent.imageRef.previewInstance.previewImageTransform;
        expect(currentZoom).toBe(previousZoom - 0.1);
        expect(currentImageTransform).toContain(`scale3d(${previousZoom - 0.1}, ${previousZoom - 0.1}, 1)`);

        zoomOut.click();
        currentZoom = basicTestComponent.imageRef.previewInstance.zoom;
        currentImageTransform = basicTestComponent.imageRef.previewInstance.previewImageTransform;
        expect(currentZoom).toBe(0.1);
        expect(currentImageTransform).toContain(`scale3d(0.1, 0.1, 1)`);
    });

    it('should zoom in image when click zoom-in icon', () => {
        basicTestComponent.previewConfig.zoom = 2.9;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();

        const previousZoom = basicTestComponent.imageRef.previewInstance.zoom;
        expect(previousZoom).toBe(basicTestComponent.previewConfig.zoom);
        const operations = overlayContainerElement.querySelectorAll('.thy-actions .thy-action');
        const zoomIn = operations[1] as HTMLElement;
        dispatchMouseEvent(zoomIn, 'mouseenter');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(overlayContainerElement.textContent).toContain('放大');
        zoomIn.click();

        let currentZoom = basicTestComponent.imageRef.previewInstance.zoom;
        let currentImageTransform = basicTestComponent.imageRef.previewInstance.previewImageTransform;
        expect(currentZoom).toBe(previousZoom + 0.1);
        expect(currentImageTransform).toContain(`scale3d(${previousZoom + 0.1}, ${previousZoom + 0.1}, 1)`);

        zoomIn.click();
        currentZoom = basicTestComponent.imageRef.previewInstance.zoom;
        currentImageTransform = basicTestComponent.imageRef.previewInstance.previewImageTransform;
        expect(currentZoom).toBe(3);
        expect(currentImageTransform).toContain(`scale3d(3, 3, 1)`);
    });

    it('should set correctly zoom when click change view icon', fakeAsync(() => {
        basicTestComponent.previewConfig.zoom = 2;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();

        let operations = overlayContainerElement.querySelectorAll('.thy-actions .thy-action');
        let originalSize = operations[2] as HTMLElement;
        dispatchMouseEvent(originalSize, 'mouseenter');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(200);
        expect(overlayContainerElement.textContent).toContain('原始比例');

        dispatchMouseEvent(originalSize, 'mouseleave');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(200);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const spy = vi.spyOn(basicTestComponent.imageRef.previewInstance, 'calculateInsideScreen');
        originalSize.click();

        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        let currentZoom = basicTestComponent.imageRef.previewInstance.zoom;
        let currentImageTransform = basicTestComponent.imageRef.previewInstance.previewImageTransform;
        const fitScreen = overlayContainerElement.querySelectorAll('.thy-actions .thy-action')[2] as HTMLElement;
        expect(spy).toHaveBeenCalled();
        dispatchMouseEvent(fitScreen, 'mouseenter');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(200);
        expect(overlayContainerElement.textContent).toContain('适应屏幕');
        expect(currentZoom).toBe(1);
        expect(basicTestComponent.imageRef.componentInstance.isInsideScreen).toBe(true);
        expect(currentImageTransform).toContain(`scale3d(1, 1, 1)`);

        dispatchMouseEvent(originalSize, 'mouseleave');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(200);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        fitScreen.click();
        currentZoom = basicTestComponent.imageRef.previewInstance.zoom;
        currentImageTransform = basicTestComponent.imageRef.previewInstance.previewImageTransform;
        operations = overlayContainerElement.querySelectorAll('.thy-actions .thy-action');
        originalSize = operations[2] as HTMLElement;
        dispatchMouseEvent(originalSize, 'mouseenter');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(200);
        expect(overlayContainerElement.textContent).toContain('原始比例');
        const defaultZoom = basicTestComponent.previewConfig.zoom;
        expect(currentZoom).toBe(defaultZoom);
        expect(currentImageTransform).toContain(`scale3d(${defaultZoom}, ${defaultZoom}, 1)`);
    }));

    it('should fullscreen when click full-screen icon', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();
        expect(overlayContainerElement.querySelector('.thy-image-preview-wrap')).toBeTruthy();
        expect(overlayContainerElement.querySelector('.thy-fullscreen-active')).toBeFalsy();
        const operations = overlayContainerElement.querySelectorAll('.thy-actions .thy-action');
        const fullScreen = operations[3] as HTMLElement;
        dispatchMouseEvent(fullScreen, 'mouseenter');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(overlayContainerElement.textContent).toContain('全屏显示');
        fullScreen.click();

        expect(document.documentElement.requestFullscreen).toHaveBeenCalled();
    });

    it('should rotate image when click rotate icon', () => {
        basicTestComponent.previewConfig.rotate = 90;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();

        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const previousRotate = basicTestComponent.imageRef.previewInstance['rotate'];
        const operations = overlayContainerElement.querySelectorAll('.thy-actions .thy-action');
        const rotate = operations[4] as HTMLElement;
        dispatchMouseEvent(rotate, 'mouseenter');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(overlayContainerElement.textContent).toContain('旋转');
        expect(previousRotate).toBe(basicTestComponent.previewConfig.rotate);
        rotate.click();

        const currentRotate = basicTestComponent.imageRef.previewInstance['rotate'];
        const currentImageTransform = basicTestComponent.imageRef.previewInstance.previewImageTransform;
        expect(currentRotate).toBe(previousRotate + 90);
        expect(currentImageTransform).toContain(`rotate(${previousRotate + 90}deg)`);
    });

    it('should download image when click download icon', async () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const anchorElement = document.createElement('a');
        vi.spyOn(document, 'createElement').mockReturnValue(anchorElement);
        const clickSpy = vi.spyOn(anchorElement, 'click').mockReturnValue(undefined);

        vi.spyOn(XMLHttpRequest.prototype, 'open');
        vi.spyOn(XMLHttpRequest.prototype, 'send');

        const operations = overlayContainerElement.querySelectorAll('.thy-actions .thy-action');
        const download = operations[5] as HTMLElement;
        download.click();

        const downloaded = new Promise<void>((resolve, reject) => {
            fetchImageBlob(basicTestComponent.images[0].origin!.src).subscribe({
                next: () => {
                    try {
                        expect(document.createElement).toHaveBeenCalledWith('a');
                        expect(anchorElement.download).toBe('first.jpg');
                        expect(anchorElement.href).toContain('blob:');
                        expect(clickSpy).toHaveBeenCalledTimes(1);
                        resolve();
                    } catch (error) {
                        reject(error);
                    }
                },
                error: reject
            });
        });

        expect(XMLHttpRequest.prototype.open).toHaveBeenCalled();
        expect(XMLHttpRequest.prototype.send).toHaveBeenCalled();
        await downloaded;
    });

    it('should downloadClicked() was subscribed when click download icon', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const downloadSpy = vi.fn().mockName('download clicked');
        basicTestComponent['thyImageService'].downloadClicked().subscribe(downloadSpy);

        const operations = overlayContainerElement.querySelectorAll('.thy-actions .thy-action');
        const download = operations[5] as HTMLElement;
        dispatchMouseEvent(download, 'mouseenter');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(overlayContainerElement.textContent).toContain('下载');
        download.click();

        expect(downloadSpy).toHaveBeenCalledWith(basicTestComponent.images[0]);
    });

    it('should open new tab with origin src when click origin icon', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();

        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const operations = overlayContainerElement.querySelectorAll('.thy-actions .thy-action');
        const download = operations[6] as HTMLElement;
        const openSpy = vi.spyOn(window, 'open').mockImplementation(() => {
            return null;
        });
        dispatchMouseEvent(download, 'mouseenter');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(overlayContainerElement.textContent).toContain('查看原图');
        download.click();

        expect(openSpy).toHaveBeenCalled();
        expect(openSpy).toHaveBeenCalledWith(basicTestComponent.images[0].origin?.src, '_blank');
    });

    it('should copy image link when click copy icon', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();

        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const operations = overlayContainerElement.querySelectorAll('.thy-actions .thy-action');
        const copy = operations[7] as HTMLElement;
        dispatchMouseEvent(copy, 'mouseenter');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(overlayContainerElement.textContent).toContain('复制链接');
    });

    it('should preview image can be switched correctly', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();

        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(overlayContainerElement).toBeTruthy();
        expect(overlayContainerElement.querySelector('.thy-image-preview-wrap') as HTMLElement).toBeTruthy();
        validImageSrc(overlayContainerElement, basicTestComponent.images[0]);

        const leftSwitch = overlayContainerElement.querySelector('.thy-image-preview-switch-left') as HTMLElement;
        const rightSwitch = overlayContainerElement.querySelector('.thy-image-preview-switch-right') as HTMLElement;
        expect(leftSwitch).toBeTruthy();
        expect(rightSwitch).toBeTruthy();

        rightSwitch.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        validImageSrc(overlayContainerElement, basicTestComponent.images[1]);

        dispatchKeyboardEvent(formElement, 'keydown', keycodes.RIGHT_ARROW);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        validImageSrc(overlayContainerElement, basicTestComponent.images[1]);

        leftSwitch.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        validImageSrc(overlayContainerElement, basicTestComponent.images[0]);

        dispatchKeyboardEvent(formElement, 'keydown', keycodes.LEFT_ARROW);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        validImageSrc(overlayContainerElement, basicTestComponent.images[0]);
    });

    it('should close the preview when click backdrop', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();

        expect(overlayContainerElement).toBeTruthy();
        const wrapper = overlayContainerElement.querySelector('.thy-image-preview-wrap')!;
        dispatchMouseEvent(wrapper, 'click', 100, 100);
        timer(300);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        flush();
        expect(overlayContainerElement.querySelector('.thy-image-preview-wrap') as HTMLElement).toBeFalsy();
    }));

    it('should fetch imageBlob when resolveSize is true', async () => {
        basicTestComponent.images = [
            {
                src: 'first.png',
                alt: 'first',
                name: 'first.jpg',
                size: '77kb',
                origin: {
                    src: 'first.png'
                }
            }
        ];
        basicTestComponent.previewConfig.resolveSize = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();

        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        mockXhrFactory.build();
        mockXhrFactory.mock.open('GET', basicTestComponent.images[0].src);
        mockXhrFactory.mock.responseType = 'blob';
        const loaded = new Promise<void>((resolve, reject) => {
            mockXhrFactory.mock.listeners.load = () => {
                try {
                    expect(basicTestComponent.imageRef.previewInstance.previewImage.size).toEqual(mockXhrFactory.mock.response.data.size);
                    resolve();
                } catch (error) {
                    reject(error);
                }
            };
        });
        mockXhrFactory.mock.mockFlush(XMLHttpRequest.DONE, 'SUCCESS', {
            code: 200,
            data: { size: '77kb' }
        });
        mockXhrFactory.mock.send({
            code: 200,
            data: { size: '77kb' }
        });
        await loaded;
    });

    it.skip('should resolve image objectURL and size', waitForAsync(() => {
        basicTestComponent.images = [
            {
                src: 'assets/images/image/first.png',
                alt: 'first',
                name: 'first.jpg',
                origin: {
                    src: 'assets/images/image/second.png'
                }
            }
        ];
        basicTestComponent.previewConfig.resolveSize = true;
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        basicTestComponent.imageRef.previewInstance.resolvePreviewImage().subscribe(() => {
            expect(basicTestComponent.images[0].size).toBeTruthy();
            expect(basicTestComponent.images[0].objectURL).toBeTruthy();
            expect(basicTestComponent.images[0].blob).toBeTruthy();
        });
    }));

    it('should set correctly objectURL when src is blob image', () => {
        basicTestComponent.images = [
            {
                src: 'blob:http://at.pingcode.local:15000/51e61005-175f-46de-a79e-9cdc79f57801'
            }
        ];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const button = (debugElement.nativeElement as HTMLElement).querySelector('button')!;
        button.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(basicTestComponent.images[0].objectURL).toBeTruthy();
    });
});

const validImageSrc = (overlayContainerElement: HTMLElement, image: InternalImageInfo) => {
    imageOnload();
    expect(overlayContainerElement.querySelector('img')).toBeTruthy();
    expect((overlayContainerElement.querySelector('img') as HTMLElement).getAttribute('src')).toBe(
        (image.objectURL as any).changingThisBreaksApplicationSecurity
    );
};
