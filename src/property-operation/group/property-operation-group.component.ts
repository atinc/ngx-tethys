import { Component, HostBinding } from '@angular/core';

/**
 * @name thy-property-operation-group
 * @deprecated will be removed in v23
 */
@Component({
    selector: 'thy-property-operation-group',
    templateUrl: './property-operation-group.component.html'
})
export class ThyPropertyOperationGroup {
    @HostBinding('class.thy-property-operation-group') _isPropertyOperationGroup = true;

    constructor() {}
}
