# Product scraper demo by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/product-scraper-demo/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Try a product scraper on fictional store cards. Extract SKUs and prices, then spot missing prices and duplicate identifiers before creating a catalog.

![Product scraper demo showing the sample catalog audit](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20product-scraper-demo) and mention `product-scraper-demo`.

## Try the example

Two sketch pads share SP-02 and the pouch has no price. Toggle the ready-only filter. Then edit the blue pad’s code to SP-05 and add a third line of `$8.00` to the pouch. All five should now be ready.

Each card starts with a product name followed by SKU and its code on the second line. Use a dollar price on the third line. Codes are compared without case and every repeated code is flagged.

This independent example uses fictional data and runs entirely in your browser. It never fetches a live page or connects to an account.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/product-scraper-demo/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("Notebook\nSKU NB-01\n$12.50").rows[0].cents); // 1250
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
