# 🚀 Hostinger CI/CD Deployment & Migration Guide

This guide provides step-by-step instructions on migrating your website frontend from Netlify to **Hostinger's Shared Business Plan**, using **GitHub Actions** for automated zero-downtime deployment. Your database will continue to run securely on **Supabase** with no modifications required.

---

## 🛠️ Step 1: Retrieve FTP Credentials from Hostinger

To allow GitHub Actions to securely upload your website files, you need to grab your FTP details from Hostinger's hPanel:

1. Log in to your [Hostinger hPanel](https://hpanel.hostinger.com/).
2. Navigate to **Websites** and click **Manage** next to your domain.
3. In the left sidebar, search for or click on **Files** → **FTP Accounts**.
4. In the **FTP Details** section, copy the following values:
   - **FTP Server / Host:** (Usually `ftp.yourdomain.com` or an IP address)
   - **FTP Username:** (Usually something like `u123456789@yourdomain.com` or similar)
   - **FTP Password:** (The password you set. If you don't know it, click **Change password** to set a new one).

*Note: The deployment target directory is usually `public_html/`. If your site is hosted in a subdirectory or subdomain, configure that path instead.*

---

## 🔐 Step 2: Configure GitHub Repository Secrets

You must add your FTP credentials and Supabase database details as secret environment variables in your GitHub repository. This prevents exposing sensitive keys in your public/private repository code.

1. Go to your repository on GitHub (`https://github.com/YOUR_USERNAME/Prifab_website`).
2. Click on the ⚙️ **Settings** tab.
3. In the left sidebar, expand **Secrets and variables** and click **Actions**.
4. Click the green **New repository secret** button for each of the following keys:

| Secret Name | Description / Value |
| :--- | :--- |
| `FTP_SERVER` | Your Hostinger FTP Hostname (e.g., `ftp.prifabit.com` or the IP address). |
| `FTP_USERNAME` | Your Hostinger FTP Username. |
| `FTP_PASSWORD` | Your Hostinger FTP Password. |
| `VITE_SUPABASE_URL` | Your Supabase Project URL (same as used on Netlify). |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase Public Anonymous API Key (same as used on Netlify). |
| `VITE_GA_MEASUREMENT_ID` | *[Optional]* Your Google Analytics Measurement ID (e.g., `G-XXXXXXXXXX`). |
| `FTP_SERVER_DIR` | *[Optional]* Defaults to `./`. Use `public_html/` if your FTP user starts in the root directory (starts in `/`) rather than directly inside `public_html/`. |

---

## 🌐 Step 3: Change DNS to Hostinger

To route internet traffic from Netlify to Hostinger, you must point your domain to Hostinger:

### Option A: Change Nameservers (Recommended)
If your domain is registered elsewhere (e.g. GoDaddy, Namecheap), updating the Nameservers to Hostinger is the easiest way to manage everything in Hostinger's panel:
1. Log in to your domain registrar's dashboard.
2. Find the **DNS Settings / Nameservers** section.
3. Replace the Netlify nameservers with Hostinger's official nameservers:
   - `ns1.dns-parking.com`
   - `ns2.dns-parking.com`
4. Save the changes. Propagation can take **2 to 24 hours**.

### Option B: Point via A Record (If keeping DNS management elsewhere)
If you manage your DNS records elsewhere and only want to point the website itself to Hostinger:
1. Get the **IP Address** of your Hostinger Shared Business hosting (found on the hPanel home/hosting overview page).
2. Go to your DNS provider's dashboard.
3. Edit your domain's **A Record** (usually `@`):
   - **Type:** `A`
   - **Host/Name:** `@`
   - **Points to / Value:** (Your Hostinger Server IP)
4. Edit or add a **CNAME** for `www` pointing to your root domain.

---

## 🚀 Step 4: Trigger the First Automated Build

Once steps 1 and 2 are complete:

1. Commit all modified files and the new configuration files to Git:
   ```bash
   git add .
   git commit -m "feat: configure Hostinger deployment pipeline and SPA htaccess routing"
   ```
2. Push your changes to the `main` branch on GitHub:
   ```bash
   git push origin main
   ```
3. Navigate to the **Actions** tab in your GitHub repository.
4. Click on the active workflow named **Deploy Website to Hostinger**.
5. Watch the build complete! It will install dependencies, securely inject your Supabase environment secrets, compile the project, and upload the static production files to Hostinger's `/public_html` directory in under 2 minutes.

---

## 🔍 Step 5: Verification Checklist

Once the deployment completes and DNS has propagated, verify that your site is fully operational:

- [ ] **Routing Check:** Navigate to `https://yourdomain.com/blog` or another sub-route, and **refresh the browser**. Thanks to our new `.htaccess` configuration, the page should load perfectly without a `404 Not Found` error.
- [ ] **Prerender check (V3.2):** the homepage is prerendered into `index.html`, and every other route is served `app.html` by the `.htaccess` rules. View the page source of `/` (it should contain the homepage text) and of `/services` (it should contain an empty `<div id="root"></div>`). If you upload `dist/` by hand, include `app.html` and `.htaccess`.
- [ ] **SSL (HTTPS) Check:** Verify that a padlock icon is displayed next to your domain. Hostinger automatically issues free Let's Encrypt SSL certificates. If it is not active, go to **Security** → **SSL** in hPanel to install it.
- [ ] **Database Connection Check:** Verify that you can view your blog posts and submit contact/lead forms. Because Supabase is decoupled from the frontend hosting, this will work seamlessly using your client-side `import.meta.env` keys.
- [ ] **Admin Login:** Go to `/admin` (or your admin dashboard url) and verify you can successfully authenticate and manage posts.
