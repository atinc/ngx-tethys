import 'zone.js/plugins/vitest-patch';

if (!Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'isContentEditable')) {
    Object.defineProperty(HTMLElement.prototype, 'isContentEditable', {
        configurable: true,
        get(this: HTMLElement) {
            let node: HTMLElement | null = this.parentElement;
            const ownValue = this.getAttribute('contenteditable');
            if (ownValue === '' || ownValue === 'true' || ownValue === 'plaintext-only') {
                return true;
            }
            if (ownValue === 'false') {
                return false;
            }
            while (node) {
                const value = node.getAttribute('contenteditable');
                if (value === '' || value === 'true' || value === 'plaintext-only') {
                    return true;
                }
                if (value === 'false') {
                    return false;
                }
                node = node.parentElement;
            }
            return false;
        }
    });
}
