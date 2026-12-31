import { defineTheme } from '@docgeni/template';
import { TethysHome } from './home/tethys-home.component';

export default defineTheme({
    name: 'tethys',
    extends: 'default',
    themeConfig: {
        layout: 'site',
        navbar: {
            nav: true,
            actions: true
        },
        toc: 'content',
        footer:
            "Copyright © 2020-present Powered by <a href='https://pingcode.com' target='_blank' rel='noopener'>PingCode</a> · Built with <a href='https://docgeni.org' target='_blank' rel='noopener'>Docgeni</a>",
        socialLinks: [
            {
                icon: {
                    svg: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" focusable="false"><path d="M0 7.334v8h6.666v1.332H12v-1.332h12v-8H0zm6.666 6.664H5.334v-4H3.999v4H1.335V8.667h5.331v5.331zm4 0v1.336H8.001V8.667h5.334v5.332h-2.669v-.001zm12.001 0h-1.33v-4h-1.336v4h-1.335v-4h-1.33v4h-2.671V8.667h8.002v5.331zM10.665 10H12v2.667h-1.335V10z"/></svg>'
                },
                link: 'https://www.npmjs.com/package/ngx-tethys',
                ariaLabel: 'npm'
            }
        ]
    },
    outlets: {
        home: TethysHome
    },
    styles: ['./styles.scss']
});
