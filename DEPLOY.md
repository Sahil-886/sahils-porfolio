# Deploying the SM Builds site

This is a static site. Vercel deploys it from GitHub with no build step.

## Connect the SM Builds domain

Search engines need to know the final address. Once you have bought the domain, run this in the project folder with your own domain in place of `example.com`. It switches on the canonical links, the share link and the sitemap.

```bash
perl -pi -e 's/<!--DOMAIN //; s/ DOMAIN-->//; s/^#DOMAIN //; s/YOUR-DOMAIN/example.com/g' *.html sitemap.xml robots.txt
```

Then commit and push, and:

1. In Vercel, open the project, go to **Settings > Domains** and add the domain. Follow the DNS records it shows.
2. Under **Settings > General**, rename the project to `sm-builds`.
3. Add the site to Google Search Console and Bing Webmaster Tools, and submit `/sitemap.xml`.
4. Create a Google Business Profile with the same name, phone number and city as the site.

## WhatsApp number

The number is in `js/main.js` and in the links and structured data of each HTML page. Search for `7262854580` to change it.
