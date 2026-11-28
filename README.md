# Feshii Culinary Corner — Website

Homemade cakes, cookies & chocolates · Risali, Durg, Chhattisgarh
Orders are sent on WhatsApp to **+91 97524 90044**.

This is a plain HTML/CSS/JavaScript website, so there's nothing to install or build.

## Put it online free with GitHub Pages

1. Sign in at github.com and click **New repository**. Name it e.g. `feshii-cakes`, set it to **Public**, and click **Create**.
2. On the new repo page click **uploading an existing file**.
3. Drag in **everything inside this folder** (`index.html`, `css`, `js`, `images`, `README.md`), then click **Commit changes**.
   `index.html` must sit at the top level of the repo, not inside another folder.
4. Go to **Settings → Pages**. Under *Branch*, choose `main` and `/ (root)`, then click **Save**.
5. After a minute or two your site is live at `https://YOUR-USERNAME.github.io/feshii-cakes/`.

## Editing the menu, prices or contact details

Everything lives at the top of **`js/shop.js`**:

- **Shop details**: the `SHOP` block (name, WhatsApp number, address).
- **Products**: the `PRODUCTS` list. Each item has a name, category, photo, sizes and description.
- **Prices**: these show "Price on WhatsApp" by default. To show prices, replace `price: null` with, for example:
  ```js
  price: { "½ kg": 450, "1 kg": 850, "1½ kg": 1250, "2 kg": 1650 },
  ```
  The size names must match the item's sizes exactly. Once prices are set, the basket shows a total and the WhatsApp message includes it.
- **Badges**: add `badge: "New"` (or any short word) to any item.
- **New photos**: put the photo in `images/` and set `img: "your-photo.jpg"`.

You can edit `js/shop.js` directly on GitHub: open the file, click the ✏️ pencil, make your change, then **Commit changes**. The site updates within a minute or two.

## How ordering works

Customers add items to a basket, then fill in their name, the date they need it, and pickup or home delivery.
Tapping **Send order on WhatsApp** opens WhatsApp with the full order typed out, ready to send to you.
There's no payment or database, so nothing to maintain.
