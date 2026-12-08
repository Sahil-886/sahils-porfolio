# Deploying the SM Builds site

This is a static site. Vercel deploys it from GitHub with no build step.

## Connect the SM Builds domain

Search engines and link previews need the final address. Once you have bought the domain, run this in the project folder with your own domain in place of `example.com`. It switches on the canonical links, the share picture and the sitemap, and writes full addresses into the structured data.

```bash
D=example.com perl -pi -e 's/<!--DOMAIN //; s/ DOMAIN-->//; s/^#DOMAIN //; s/YOUR-DOMAIN/$ENV{D}/g; s{"(\@id|url|item|logo|image)": "/}{"$1": "https://$ENV{D}/}g' *.html sitemap.xml robots.txt
```

Then commit and push, and in Vercel:

1. Open the project, go to **Settings > Domains** and add the domain. Follow the DNS records it shows.
2. Under **Settings > General**, rename the project to `sm-builds`.

## After the site is live

1. Add the site to Google Search Console and submit `/sitemap.xml`. In its settings, check that the site is included in Search generative AI features.
2. Add the site to Bing Webmaster Tools and submit the same sitemap.
3. Create a Google Business Profile with the same name, phone number and city as the site, and link it to the site.
4. Put the site link in the Instagram bio. Then add the Instagram link to the structured data as `sameAs`, next to `telephone`.
5. Ask each real client for a Google review.

## WhatsApp number

The number is in `js/main.js` and in the links and structured data of each HTML page. Search for `7262854580` to change it.
