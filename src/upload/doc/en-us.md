---
category: form
title: Upload
subtitle: Upload
---

<alert>File selection upload and drag-and-drop upload control.</alert>

## When to Use
Upload files to a remote server through a web page.
- When you need to upload one or more files
- When you need drag-and-drop interaction

## Module Import
```ts
import { ThyUploadModule } from "ngx-tethys/upload";
```

## How to Use
First, add the `thy-file-select` component around the upload button and set the `thyOnFileSelect` file selection event.
```html
<thy-file-select (thyOnFileSelect)="selectFiles($event)">
  <button thyButton="primary">Upload</button>
</thy-file-select>
```
Selecting files triggers the `thyOnFileSelect` event. In the component, you can inject the `ThyUploadService` service to upload files remotely; upload progress can be displayed during remote upload.

```ts
@Component({
    selector: 'app-upload-basic-example',
    templateUrl: './basic.component.html'
})
export class ThyUploadBasicExampleComponent {
    queueFiles: ThyUploadFile[] = [];

    constructor(private thyUploadService: ThyUploadService) {}

    selectFiles(event: { files: File[] }) {
        const uploadFiles = event.files.map(file => {
            return {
                nativeFile: file,
                url: UPLOAD_URL,
                method: 'POST',
                fileName: file.name,
                withCredentials: true
            };
        });
        this.thyUploadService.uploadBulk(uploadFiles).subscribe(
            result => {
                if (result.status === ThyUploadStatus.started) {
                    console.log(`started: ${result.uploadFile.fileName}`);
                    this.queueFiles.push(result.uploadFile);
                } else if (result.status === ThyUploadStatus.done) {
                    console.log(`done: ${result.uploadFile.fileName}`);
                    const index = this.queueFiles.indexOf(result.uploadFile);
                    if (index > -1) {
                        this.queueFiles.splice(index, 1);
                    }
                }
            },
            error => {
                console.log(error);
            }
        );
    }
}
```

## ThyUploadService

This module provides the `ThyUploadService` service for remote file upload, supporting single-file upload and batch upload. The upload function returns an `Observable<ThyUploadResponse>` stream; by subscribing to the stream you can get the file upload progress and status.

There are four upload statuses:
- `pending`: Preparing to upload, default status
- `started`: Upload started
- `uploading`: Uploading
- `done`: Upload finished



<examples />