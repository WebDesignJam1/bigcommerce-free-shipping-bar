# BigCommerce free shipping bar

Free shipping progress for Stencil themes based on Cornerstone. It reads the cart from the Storefront Cart API and is configured in Page Builder theme settings.

## Install

1. Copy `assets` and `templates` into the theme.

2. `assets/scss/theme.scss`:

```scss
@import "custom/free-shipping-bar";
```

3. `assets/js/theme/global.js`, inside `onReady()`:

```js
import FreeShippingBar from './custom/free-shipping-bar'; // top of the file

document.querySelectorAll('[data-free-shipping-bar]').forEach((element) => new FreeShippingBar(element));
```

4. `templates/layout/base.html`, after the header component:

```handlebars
{{> components/custom/free-shipping-bar}}
```

5. `config.json`, inside `settings`:

```json
"free_shipping_bar_show": true,
"free_shipping_bar_goal": "75",
"free_shipping_bar_text": "Add [amount] more to get free shipping",
"free_shipping_bar_done_text": "You have free shipping"
```

6. `schema.json`, as a new item in the list:

```json
{
  "name": "Free shipping bar",
  "settings": [
    { "type": "checkbox", "label": "Show the bar", "id": "free_shipping_bar_show" },
    { "type": "text", "label": "Free shipping from", "id": "free_shipping_bar_goal" },
    { "type": "text", "label": "Text before the goal", "id": "free_shipping_bar_text" },
    { "type": "text", "label": "Text after the goal", "id": "free_shipping_bar_done_text" }
  ]
}
```

7. Check it with `stencil start` before `stencil push`.

## Notes

- `[amount]` in the text is replaced with the amount left
- The goal is one amount in the default currency. Set it to the same value as the free shipping rule in the store
- The bar updates on Cornerstone's `cart-quantity-update` event. In other themes dispatch `cart:updated` on `document`

## License

MIT
