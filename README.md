# gracedigitalsolutions
This repository contain the files to Grace Digital Solutions website.
# Grace Digital Solutions Website

The official website for **Grace Digital Solutions**, a digital agency offering website development, app development, graphic design, advert videos, automation and social media management.

Live site: https://gracedigitalsolutions.com.ng

## Features

- Public pages: Home, Services, Our Work, About and Contact
- Repeated marketing calls to action: Get a Quote, Call and WhatsApp buttons in the header, hero, service cards, footer and a sticky mobile bar
- Social media icons (top bar and footer) linking to each platform
- Quote form that opens WhatsApp with the details filled in and also saves the request to the database
- Admin panel at `/admin/` where the owner can change the logo, home page banner, footer, contact details and social links without touching code
- Mobile-friendly design in the brand colours: purple, lavender and white

Coming next: a projects manager (add, edit and upload portfolio images) and an inbox for quote requests inside the admin panel.

## Built with

- HTML, CSS and plain JavaScript (no build step)
- [Supabase](https://supabase.com) for the database, admin login and image storage
- [GitHub Pages](https://pages.github.com) for hosting

## Project structure

```
/
├── index.html, services.html, portfolio.html, about.html, contact.html
├── admin/
│   ├── index.html        Admin login and settings editor
│   └── admin.js
├── css/styles.css        Design system and all page styles
├── js/
│   ├── config.js         Default site details (name, phone, menu, social links)
│   ├── site.js           Shared header, footer, icons and mobile call-to-action bar
│   ├── pages.js          Portfolio filter and quote form
│   ├── data.js           Loads settings and projects from Supabase
│   └── supabase-config.js  Supabase project URL and publishable key
├── images/               logo, hero, portfolio, services, team, school, og
├── supabase/setup.sql    Database tables, security rules and storage bucket
└── SETUP.txt             Step-by-step admin setup
```

## Setup

### 1. Database (Supabase)

1. Create a project at supabase.com.
2. Open **SQL Editor → New query**, paste the contents of `supabase/setup.sql` and run it **once**.
3. Open **Authentication → Users → Add user** and create the admin account (tick "Auto confirm user").
4. In the authentication settings, turn **off** "Allow new users to sign up".
5. In **Project Settings → API**, copy the Project URL and the publishable key into `js/supabase-config.js`.

### 2. Hosting (GitHub Pages)

1. Push the files so that `index.html` is at the top level of the repository.
2. Open **Settings → Pages**, choose the branch to publish from and save.

### 3. Custom domain

1. In **Settings → Pages → Custom domain**, enter `gracedigitalsolutions.com.ng` and save.
2. At the domain registrar, add four **A** records for `@` pointing to:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Add a **CNAME** record for `www` pointing to `<github-username>.github.io` (no repository name).
4. After the DNS spreads (up to 24 hours), tick **Enforce HTTPS**.

## Managing content

Log in at `/admin/` to update the logo, banner image and text, footer, phone and WhatsApp numbers, school website link and social links. Photos are resized automatically before upload to save storage.

Image guide (also in `images/README.txt`):

| Folder | Use | Size |
|---|---|---|
| `images/hero/` | Home banner (`hero.jpg`) | 1920 × 1080, under 300 KB |
| `images/portfolio/` | Project images | 1200 × 900 |
| `images/team/` | Team photos | 800 × 800 |
| `images/school/` | School photos | 1000 × 1000 |
| `images/og/` | Link-sharing image | 1200 × 630 |

Use lowercase file names with dashes and no spaces.

## Security notes

- The **publishable key** in `js/supabase-config.js` is meant to be public. Access is controlled by the database security rules in `supabase/setup.sql`.
- **Never** commit a `secret` or `service_role` key.
- Public sign-ups must stay switched off in Supabase.
- Quote requests are stored in the `leads` table and can only be read by the logged-in admin.

## Testing checklist

- [ ] Every menu link and button works
- [ ] Phone and WhatsApp buttons open the correct number
- [ ] The quote form opens WhatsApp and the request appears in Supabase (**Table Editor → leads**)
- [ ] The admin login works and a saved change appears on the public site
- [ ] The site looks right on a phone
- [ ] HTTPS is enforced on the custom domain

## Notes

Supabase's free plan pauses a project after a period of inactivity, so check the dashboard if the site stops loading content.

## Related

Grace Digital Empowerment Initiative, our tech school (separate website).

## Copyright

© Grace Digital Solutions. All rights reserved.
