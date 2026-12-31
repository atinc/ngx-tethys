---
category: display
title: Avatar
subtitle: Avatar
---

<alert>A component for displaying user avatars.</alert>

## When To Use

When you need to display a user avatar.

## Module Import
```ts
import { ThyAvatarModule } from "ngx-tethys/avatar";
```

## Types

Two types are currently supported: image and name. Names support both Chinese and English.
- For a Chinese name, the full name is displayed.
- For an English name, it is split by spaces, and the first letters of the first two words are taken and capitalized.
- If the image resource fails to load, or no image has been uploaded, the default text avatar is used.

```
<thy-avatar thyName="Peter" class="mr-2"></thy-avatar>
<thy-avatar thyName="Jacky Cheung" class="mr-2"></thy-avatar>
<thy-avatar thyName="Peter" class="mr-2" [thySrc]="avatarSrc"></thy-avatar>

```

<example name="thy-avatar-basic-example" />

## Name
The avatar name (`thyName`) has two functions:
- When `thySrc` is empty, it generates the avatar address shown in the examples above.
- In addition to the avatar address, it can also display the name; set `thyShowName="true"` to enable this.

```
<thy-avatar class="mr-1" thyName="Jacky Cheung" thyShowName="true"></thy-avatar>
<thy-avatar [thySrc]="avatarSrc" thyName="Jacky Cheung" thyShowName="true"></thy-avatar>

```
<example name="thy-avatar-name-example" />

## Size
The fixed string sizes for avatars are: `xxs`, `xs`, `sm`, `md`, `lg`, corresponding to `22px`, `24px`, `32px`, `36px`, `48px` respectively. In addition, `28px`, `68px`, `110px`, and `160px` are also supported. Setting size to `md` is equivalent to `36`; using `md` is recommended.

<example name="thy-avatar-size-example" />

## Customization
In most systems, user avatars only store the trailing path rather than the full path in the user's `avatar` property. To make usage simpler and let the data returned by the API be used directly, we provide a way to extend `ThyAvatarService`: create a custom avatar service class and override `srcTransform` to implement unified `src` transformation.

```ts
@Injectable()
export class CustomAvatarService extends ThyAvatarService {
    constructor(private domSanitizer: DomSanitizer) {
        super();
    }

   srcTransform(src: string, size: number): string {
        return `https://cdn.example.com/assets/images/${src}`;
    }
}
```

This way, you do not need to pass the full path when using the `thy-avatar` component.

```html
<thy-avatar thySrc="one-avatar.jpg"></thy-avatar>
```
The resulting full avatar URL is: `https://cdn.example.com/assets/images/one-avatar.jpg`
