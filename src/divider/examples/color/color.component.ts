import { Component, ViewEncapsulation } from '@angular/core';
import { ThyDivider, ThyDividerColor } from 'ngx-tethys/divider';
import { ThyButtonGroup, ThyButton } from 'ngx-tethys/button';

@Component({
    encapsulation: ViewEncapsulation.None,
    selector: 'thy-divider-color-example',
    templateUrl: './color.component.html',
    imports: [ThyDivider, ThyButtonGroup, ThyButton]
})
export class ThyDividerColorExampleComponent {
    color: ThyDividerColor = 'lighter';

    colors = ['light', 'lighter', 'danger', 'primary', 'success', 'warning'];
}
