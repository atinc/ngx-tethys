import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { createDragEvent } from 'ngx-tethys/testing';
import { ThyFileDropDirective, ThyUploadModule, ThySizeExceedsHandler } from 'ngx-tethys/upload';
import { createFile } from './utils';
import { MIME_Map } from '../constant';

@Component({
    selector: 'test-file-drop-demo',
    template: `
        <div
            class="mt-2 d-inline-block"
            [thyAcceptType]="acceptType"
            [thySizeThreshold]="sizeThreshold"
            [thySizeExceedsHandler]="sizeExceedsHandler"
            [thyFileDropClassName]="customDragOverClass"
            thyFileDrop
            (thyOnDrop)="selectFiles($event)"
            (thyFilesReject)="filesReject($event)"></div>
    `,
    imports: [ThyFileDropDirective]
})
class FileDropBasicComponent {
    customDragOverClass!: string;
    multiple!: boolean;
    acceptType: string = '';
    sizeThreshold = 1;
    exceedsFiles!: File[];
    constructor() {}

    selectFiles(event: { files: File[] }) {}

    filesReject(files: File[]) {}

    sizeExceedsHandler: ThySizeExceedsHandler = event => {
        if (event.exceedsFiles.length > 0) {
            this.exceedsFiles = event.exceedsFiles;
        }
    };
}

describe('thyFileDrop', () => {
    let fixture!: ComponentFixture<FileDropBasicComponent>;
    let testComponent!: FileDropBasicComponent;
    let fileDropDebugElement!: DebugElement;
    let dataTransfer!: DataTransfer;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            imports: [ThyUploadModule]
        });
        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(FileDropBasicComponent);
        testComponent = fixture.debugElement.componentInstance;
        fileDropDebugElement = fixture.debugElement.query(By.directive(ThyFileDropDirective));
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const file = createFile();
        dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
    });

    it('should create file drop component success', () => {
        expect(testComponent).toBeTruthy();
        expect(fileDropDebugElement).toBeTruthy();
    });

    it('should get correct drag over class for all events', () => {
        const fileDropElement: HTMLElement = fileDropDebugElement.nativeElement;
        expect(fileDropElement.classList.contains('thy-drop-over')).toBeFalsy();

        const dragenterEvent = createDragEvent('dragenter', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dragenterEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fileDropElement.classList.contains('thy-drop-over')).toBeTruthy();

        const dragoverEvent = createDragEvent('dragover', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dragoverEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fileDropElement.classList.contains('thy-drop-over')).toBeTruthy();

        const dragleaveEvent = createDragEvent('dragleave', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dragleaveEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fileDropElement.classList.contains('thy-drop-over')).toBeFalsy();

        fileDropElement.dispatchEvent(dragenterEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fileDropElement.classList.contains('thy-drop-over')).toBeTruthy();

        const dropEvent = createDragEvent('drop', undefined, true, true);
        fileDropElement.dispatchEvent(dropEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fileDropElement.classList.contains('thy-drop-over')).toBeFalsy();
    });

    it('should set custom drag over class success', () => {
        const customDragOverClass = 'my-custom-drag-over-class';
        testComponent.customDragOverClass = customDragOverClass;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const fileDropElement: HTMLElement = fileDropDebugElement.nativeElement;
        expect(fileDropElement.classList.contains(customDragOverClass)).toBeFalsy();

        const dragenterEvent = createDragEvent('dragenter', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dragenterEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fileDropElement.classList.contains(customDragOverClass)).toBeTruthy();

        const dragleaveEvent = createDragEvent('dragleave', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dragleaveEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fileDropElement.classList.contains(customDragOverClass)).toBeFalsy();
    });

    it('should invoke thyOnDrop success', () => {
        const selectFilesSpy = vi.spyOn(testComponent, 'selectFiles').mockReturnValue(undefined);
        const filesRejectSpy = vi.spyOn(testComponent, 'filesReject').mockReturnValue(undefined);

        const fileDropElement: HTMLElement = fileDropDebugElement.nativeElement;
        const dragenterEvent = createDragEvent('dragenter', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dragenterEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(selectFilesSpy).not.toHaveBeenCalled();
        expect(filesRejectSpy).not.toHaveBeenCalled();
        const dropEvent = createDragEvent('drop', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dropEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(selectFilesSpy).toHaveBeenCalled();
        expect(filesRejectSpy).not.toHaveBeenCalled();
        expect(selectFilesSpy).toHaveBeenCalledWith({ files: [dataTransfer.files[0]], nativeEvent: dropEvent });
    });

    it('should filter accept type files', () => {
        const selectFilesSpy = vi.spyOn(testComponent, 'selectFiles').mockReturnValue(undefined);
        testComponent.acceptType = '.doc';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const fileDropElement: HTMLElement = fileDropDebugElement.nativeElement;
        const dragenterEvent = createDragEvent('dragenter', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dragenterEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(selectFilesSpy).not.toHaveBeenCalled();
        const dropEvent = createDragEvent('drop', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dropEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(selectFilesSpy).not.toHaveBeenCalled();
    });

    it('should support md type files', () => {
        const selectFilesSpy = vi.spyOn(testComponent, 'selectFiles').mockReturnValue(undefined);
        testComponent.acceptType = '.md';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const fileDropElement: HTMLElement = fileDropDebugElement.nativeElement;
        const dragenterEvent = createDragEvent('dragenter', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dragenterEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(selectFilesSpy).not.toHaveBeenCalled();
        const dropEvent = createDragEvent('drop', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dropEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(selectFilesSpy).not.toHaveBeenCalled();

        const mdFile = createCustomTypeFile('custom.md', MIME_Map['.md']);
        const mdDataTransfer = new DataTransfer();
        mdDataTransfer.items.add(mdFile);

        const mdDragenterEvent = createDragEvent('dragenter', mdDataTransfer, true, true);
        fileDropElement.dispatchEvent(mdDragenterEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(selectFilesSpy).not.toHaveBeenCalled();
        const mdDropEvent = createDragEvent('drop', mdDataTransfer, true, true);
        fileDropElement.dispatchEvent(mdDropEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(selectFilesSpy).toHaveBeenCalled();
        expect(selectFilesSpy).toHaveBeenCalledWith({ files: [mdDataTransfer.files[0]], nativeEvent: mdDropEvent });
    });

    it('should invoke thyFilesReject when drops files rejected', () => {
        const filesRejectSpy = vi.spyOn(testComponent, 'filesReject').mockReturnValue(undefined);
        testComponent.acceptType = '.png';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const fileDropElement: HTMLElement = fileDropDebugElement.nativeElement;

        const dropEvent = createDragEvent('drop', dataTransfer, true, true);
        fileDropElement.dispatchEvent(dropEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(filesRejectSpy).toHaveBeenCalled();
        expect(filesRejectSpy).toHaveBeenCalledWith([dataTransfer.files[0]]);
    });

    it('should invoke thyFilesReject when file type is unknown("")', () => {
        const filesRejectSpy = vi.spyOn(testComponent, 'filesReject').mockReturnValue(undefined);
        testComponent.acceptType = '.png';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const fileDropElement: HTMLElement = fileDropDebugElement.nativeElement;

        const mdFile = createCustomTypeFile('custom.md', MIME_Map['.md']);
        const mdDataTransfer = new DataTransfer();
        mdDataTransfer.items.add(mdFile);

        const dropEvent = createDragEvent('drop', mdDataTransfer, true, true);
        fileDropElement.dispatchEvent(dropEvent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(filesRejectSpy).toHaveBeenCalled();
        expect(filesRejectSpy).toHaveBeenCalledWith([dataTransfer.files[0]]);
    });

    function createCustomTypeFile(fileName: string, fileType: string) {
        const fileContent = 'Custom File Content';
        const file = new File([fileContent], fileName);
        Object.defineProperty(file, 'type', {
            get: () => {
                return fileType;
            }
        });

        return file;
    }
});
