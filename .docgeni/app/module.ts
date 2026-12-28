import { provideAppInitializer } from '@angular/core';
import { initializeApp } from './app.initializer';
import { TETHYS_MODULES } from './tethys-modules';

export default {
    imports: [...TETHYS_MODULES],
    providers: [provideAppInitializer(initializeApp)]
};
