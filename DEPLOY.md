# Deploying the SM Builds site

This is a static site. Vercel deploys it from GitHub with no build step.

## Site address

The site uses `https://www.sahilmakhamale.com`, which already points to this Vercel project. The address is in the canonical links, the share picture, the structured data, `sitemap.xml` and `robots.txt`.

To move to another domain later, run this in the project folder with the new address in place of `www.example.com`, then commit and push.

```bash
D=www.example.com perl -pi -e 's/www\.sahilmakhamale\.com/$ENV{D}/g' *.html sitemap.xml robots.txt
```

In Vercel, open **Settings > Domains**, add the new domain, and set the old one to redirect to it, so old links and Google follow along.

## After the site is live

1. Add the site to Google Search Console and submit `/sitemap.xml`. In its settings, check that the site is included in Search generative AI features.
2. Add the site to Bing Webmaster Tools and submit the same sitemap.
3. Create a Google Business Profile with the same name, phone number and city as the site, and link it to the site.
4. Put the site link in the Instagram bio. Then add the Instagram link to the structured data as `sameAs`, next to `telephone`.
5. Ask each real client for a Google review.

## WhatsApp number

The number is in `js/main.js` and in the links and structured data of each HTML page. Search for `7262854580` to change it.
