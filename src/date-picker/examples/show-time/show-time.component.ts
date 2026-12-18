import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DateEntry, ThyDatePicker } from 'ngx-tethys/date-picker';
import { TinyDate } from 'ngx-tethys/util';

@Component({
    selector: 'thy-date-picker-show-time-example',
    templateUrl: './show-time.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [ThyDatePicker, FormsModule]
})
export class ThyDatePickerShowTimeExampleComponent {
    date = { date: new TinyDate().getTime(), with_time: 0 };

    onChange(result: DateEntry): void {
        console.log('onChange: ', result);
    }
}
