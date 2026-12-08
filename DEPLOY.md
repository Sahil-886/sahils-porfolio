# Deploying the SM Builds site

This is a static site. Vercel deploys it from GitHub with no build step.

`vercel.json` holds the browser security settings. `.vercelignore` keeps this file and `assets/README.txt` off the live site.

## Site address

The site uses `https://www.sahilmakhamale.com`, which already points to this Vercel project. The address is in the canonical links, the share picture, the structured data, `sitemap.xml` and `robots.txt`.

To move to another domain later, run this in the project folder with the new address in place of `www.example.com`, then commit and push.

```bash
D=www.example.com perl -pi -e 's/www\.sahilmakhamale\.com/$ENV{D}/g' *.html sitemap.xml robots.txt
```

In Vercel, open **Settings > Domains**, add the new domain, and set the old one to redirect to it, so old links and Google follow along.

## After the site is live

1. Done on 9 December 2026: Google Search Console is verified and has the sitemap. Keep the `google-site-verification` line in `index.html`, or Google drops the verification.
2. Add the site to Bing Webmaster Tools and submit the same sitemap.
3. Skip the Google Business Profile while all client work is online. Google only allows one for businesses that [meet customers in person](https://support.google.com/business/answer/13763036).
4. Put the site link in the Instagram bio. The site already links to [@sm.builds88](https://www.instagram.com/sm.builds88/) in the footer and in the structured data (`sameAs`). If the username changes, change both.
5. Ask each real client for a short written review you can show with their permission.

## WhatsApp number

The number is in `js/main.js` and in the links and structured data of each HTML page. Search for `7262854580` to change it.
