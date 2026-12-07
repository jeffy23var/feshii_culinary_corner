# Feshii Culinary Corner — Christmas website

Homemade Christmas plum cakes from Risali, Durg. Live at https://feshiibakes.com (hosted on Netlify, deployed from the `main` branch of this repo).

The site is plain HTML, CSS and JavaScript in one file (`index.html`). There's nothing to install or build.

## How ordering works

1. The customer adds cakes to the cart on feshiibakes.com.
2. **Checkout securely** sends the cart to the Shopify checkout using a cart permalink (`https://STORE/cart/VARIANT:QTY,VARIANT:QTY`).
3. The customer enters phone, name and address and pays on Shopify (UPI, cards, net banking and wallets through Razorpay; cash on delivery is turned off).
4. The order appears in Shopify admin, and you get a notification.
5. The Shadowfax Shopify app picks up the order for delivery and sends tracking to the customer.

Until Shopify is connected, the checkout button offers a WhatsApp order with the cart already typed in (+91 97524 90044).

## Connecting Shopify (one-time)

Open `index.html`, find `SHOPIFY SETTINGS` near the bottom, and fill in:

```js
const SHOP = {
  domain: "your-store.myshopify.com",
  variants: { rum: "…", brandy: "…", coco: "…", abc: "…" }
};
```

Each variant ID is the number shown in Shopify admin → Products → the cake → the variant's URL (or append `.json` to the product's store URL).

## Prices

| Cake | MRP | Selling price |
|---|---|---|
| Feshii Plum Cake with Rum | ₹925 | ₹850 |
| Feshii Plum Cake with Brandy | ₹960 | ₹875 |
| Feshii Plum Cake with Coco | ₹950 | ₹860 |
| Feshii ABC Cake | ₹720 | ₹650 |

Prices appear in two places: the `P` list in `index.html` (what the website shows) and Shopify (what the customer pays). Keep both the same.

## Security

`netlify.toml` sets HTTPS-only (HSTS), a strict Content Security Policy, and anti-framing headers. The website never collects payment details; Shopify's checkout handles them.
