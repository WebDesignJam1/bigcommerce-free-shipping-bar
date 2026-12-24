/**
 * Free shipping progress bar for Stencil themes.
 * Reads the cart from the Storefront Cart API.
 */
const CART_URL = '/api/storefront/carts';

/** Money format from the theme context: {{json settings.money}} */
export function formatMoney(amount, money) {
    const [whole, fraction] = amount.toFixed(money.decimal_places).split('.');
    const grouped = whole.replace(/\B(?=(\d{3})+$)/g, money.thousands_token);
    const number = fraction ? `${grouped}${money.decimal_token}${fraction}` : grouped;
    return money.currency_location === 'left' ? `${money.currency_token}${number}` : `${number}${money.currency_token}`;
}

export function getProgress(amount, goal) {
    return {
        left: Math.max(0, Math.round((goal - amount) * 100) / 100),
        percent: Math.min(100, Math.floor((amount / goal) * 100)),
    };
}

export default class FreeShippingBar {
    constructor(element) {
        this.element = element;
        this.goal = Number(element.dataset.goal);
        this.money = JSON.parse(element.dataset.money);
        this.text = element.querySelector('[data-text]');
        this.progress = element.querySelector('progress');

        if (!(this.goal > 0)) return;

        this.refresh();
        // Cornerstone triggers this jQuery event after every cart change.
        if (window.jQuery) window.jQuery('body').on('cart-quantity-update', () => this.refresh());
        document.addEventListener('cart:updated', () => this.refresh());
    }

    async refresh() {
        try {
            const response = await fetch(CART_URL, { credentials: 'same-origin' });
            if (!response.ok) return;
            const [cart] = await response.json();
            this.render(cart ? cart.cartAmount : 0);
        } catch (error) {
            // The bar is a hint. If the request fails, keep the last state.
        }
    }

    render(amount) {
        const { left, percent } = getProgress(amount, this.goal);
        this.text.textContent = left > 0
            ? this.element.dataset.progressText.replace('[amount]', formatMoney(left, this.money))
            : this.element.dataset.doneText;
        this.progress.value = percent;
        this.element.classList.toggle('is-complete', left === 0);
        this.element.hidden = false;
    }
}
