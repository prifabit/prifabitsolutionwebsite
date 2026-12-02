# 🔗 GitHub/Netlify Integration Setup Guide

## **Prerequisites**

Before starting, ensure you have:
- ✅ GitHub account (create at [github.com](https://github.com) if needed)
- ✅ Netlify account (create at [netlify.com](https://netlify.com) if needed)
- ✅ Git installed locally
- ✅ Code committed and ready to push

---

## **Part 1: Set Up GitHub Repository**

### **Option A: Create New Repository on GitHub (Recommended)**

1. **Go to GitHub and create new repo:**
   - Visit [github.com/new](https://github.com/new)
   - Repository name: `Prifab_website` (or your preferred name)
   - Description: "Prifab IT Solutions Website"
   - Choose: **Public** or **Private** (Private recommended for production)
   - **DO NOT** initialize with README, .gitignore, or license
   - Click "Create repository"

2. **Initialize Git locally (if not already done):**
   ```bash
   cd D:\Prifab_website
   git init
   git config user.name "Your Name"
   git config user.email "your-email@example.com"
   ```

3. **Add all files to Git:**
   ```bash
   git add .
   git status  # Verify all files are staged
   ```

4. **Create initial commit:**
   ```bash
   git commit -m "Initial commit: Prifab website with blog system and deployment config"
   ```

5. **Add GitHub remote and push:**
   ```bash
   # Replace YOUR_USERNAME and REPO_NAME with your actual values
   git remote add origin https://github.com/YOUR_USERNAME/Prifab_website.git
   
   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

### **Option B: If Repository Already Exists**

```bash
cd D:\Prifab_website
git remote add origin https://github.com/YOUR_USERNAME/Prifab_website.git
git push -u origin main
```

### **Verify GitHub Setup:**
- Visit `https://github.com/YOUR_USERNAME/Prifab_website`
- Should see all your files uploaded
- Check that `netlify.toml` and `public/_redirects` are present

---

## **Part 2: Connect Netlify to GitHub**

### **Step 1: Create New Netlify Site from Git**

1. **Log in to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign in with your account

2. **Create new site:**
   - Click "Add new site" → "Import an existing project"
   - Click "Connect to Git"

3. **Select Git Provider:**
   - Choose "GitHub"
   - Click "Authorize Netlify" (if prompted)
   - You may need to log in to GitHub

4. **Grant Permissions:**
   - Netlify will ask for repository access
   - You can choose:
     - **All repositories** (easier for multiple projects)
     - **Only selected repositories** (more secure)
   - Click "Install" or "Authorize"

### **Step 2: Select Repository**

1. **Find your repository:**
   - Search for "Prifab_website" in the list
   - Click to select it

2. **Choose branch:**
   - Select "main" as the branch to deploy
   - This is the default production branch

### **Step 3: Configure Build Settings**

1. **Verify build settings:**
   - **Build command:** Should auto-detect `npm run build`
   - **Publish directory:** Should auto-detect `dist`
   - (These come from your `netlify.toml`)

2. **If manual configuration needed:**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Base directory: leave empty

3. **Click "Deploy site"**

---

## **Part 3: Set Environment Variables**

### **Critical Step - Do NOT Skip!**

Your site won't work without these variables.

1. **Go to Netlify Site Settings:**
   - After deployment starts, go to "Site Settings"
   - Or click your site name → Settings

2. **Navigate to Environment:**
   - Left sidebar → "Environment"
   - Click "Edit variables" or "Add variable"

3. **Add the following variables:**

   | Key | Value |
   |-----|-------|
   | `VITE_SUPABASE_URL` | `` |
   | `VITE_SUPABASE_ANON_KEY` | `` |
   | `VITE_GA_MEASUREMENT_ID` | `G-XXXXXXXXXX` (your GA4 ID, or leave blank) |

4. **Click "Save"**

5. **Trigger new deploy:**
   - Go to "Deploys" tab
   - Click "Trigger deploy" → "Deploy site"
   - Wait for build to complete

---

## **Part 4: Verify Deployment Success**

### **Check Deployment Status:**

1. **In Netlify Dashboard:**
   - Look for a green checkmark ✅
   - Build should complete in 2-5 minutes
   - Status shows "Published"

2. **Visit your site:**
   - Click the site URL (e.g., `https://your-site-name.netlify.app`)
   - Homepage should load

3. **Test critical routes:**
   - [ ] Visit `/blog` → should show blog posts
   - [ ] Click a blog post → should display full content
   - [ ] Refresh the page → **should NOT show 404 error**
   - [ ] Visit `/about` → refresh page → check for errors
   - [ ] Visit `/contact` → should load without issues

4. **Check browser console (F12):**
   - Should show no red errors
   - Only warnings about browserslist are acceptable

### **If deployment failed:**

1. **Check build logs:**
   - Netlify Dashboard → "Deploys" tab
   - Click the failed deploy
   - Scroll to see error messages

2. **Common issues:**
   - Missing environment variables → Add them in Settings → Environment
   - Wrong Node version → Check Netlify build image
   - Supabase unreachable → Check VITE_SUPABASE_URL is correct

---

## **Part 5: Set Up Automatic Deployments**

Once GitHub is connected, deployments are **automatic**:

### **How it works:**
1. You make changes locally
2. Commit: `git commit -m "Update message"`
3. Push: `git push origin main`
4. Netlify automatically detects the push
5. Netlify runs `npm run build`
6. Your site updates within 2-5 minutes

### **View deployment history:**
- Netlify Dashboard → "Deploys" tab
- See all past deployments with timestamps
- Click any deploy to view build logs

### **Rollback to previous version:**
- Click a previous successful deploy
- Click "Publish deploy"
- Site instantly reverts to that version

---

## **Part 6: Custom Domain Setup (Optional)**

### **If you have a custom domain:**

1. **In Netlify Dashboard:**
   - Settings → "Domain management"
   - Click "Add custom domain"

2. **Enter your domain:**
   - Type: `yourdomain.com`
   - Choose to add `www` subdomain

3. **Update DNS records (with your domain registrar):**
   - Follow Netlify's instructions
   - Typically add CNAME or A records
   - Changes take 24-48 hours to propagate

4. **Enable HTTPS:**
   - Netlify automatically provisions SSL certificate
   - Happens automatically after DNS setup

---

## **Part 7: Monitor Your Site**

### **Analytics:**
- Netlify Dashboard → "Analytics"
- Track visitors, deployments, and performance

### **Error Monitoring:**
- Enable Netlify error tracking in Settings
- Get alerts for build failures or runtime errors

### **Performance:**
- Check build time and bundle size
- Monitor page load performance
- Use Google Analytics (already configured in your app)

---

## **Quick Reference Commands**

```bash
# Clone repository (for development on another machine)
git clone https://github.com/YOUR_USERNAME/Prifab_website.git
cd Prifab_website

# Update code and deploy
git add .
git commit -m "Your changes description"
git push origin main
# Netlify automatically builds and deploys!

# View git history
git log --oneline

# Create a new branch (for testing before deployment)
git checkout -b feature/new-feature
# Make changes...
git add .
git commit -m "New feature"
git push origin feature/new-feature
# Then create a Pull Request on GitHub for review
```

---

## **Troubleshooting**

### **"Authentication failed" when pushing to GitHub**

**Solution:**
```bash
# Use personal access token instead of password
# 1. Generate token: github.com/settings/tokens
# 2. When Git asks for password, paste the token instead
# Or set up SSH keys for permanent solution
```

### **Netlify shows "Site not deployed"**

**Check:**
1. Environment variables are set
2. netlify.toml exists in repository
3. Git push actually succeeded (check GitHub)
4. Build logs for errors (Deployments tab)

### **Blog posts not loading after deployment**

**Check:**
1. Supabase URL and key are correct in Environment
2. Supabase database has blog posts
3. Browser console shows no 404 errors
4. Check Network tab to see API responses

### **Page shows 404 on refresh**

**Check:**
1. `public/_redirects` file was deployed (check Netlify deploy logs)
2. netlify.toml has redirect rules
3. Trigger a manual deploy to ensure files updated

---

## **Success Checklist**

- ✅ GitHub repository created and code pushed
- ✅ Netlify site created and connected to GitHub
- ✅ Environment variables set in Netlify
- ✅ Site deploys successfully (green checkmark)
- ✅ Homepage loads without errors
- ✅ Blog page shows posts
- ✅ Page refresh doesn't show 404
- ✅ Navigation links work
- ✅ Admin dashboard accessible (if public)
- ✅ No red errors in browser console

**Once all checkmarks are complete, your site is live! 🎉**

---

## **Next Steps**

1. **Share your site:**
   - Netlify URL: https://your-site-name.netlify.app
   - Custom domain (if configured)

2. **Monitor and maintain:**
   - Check analytics regularly
   - Update content via admin dashboard
   - Deploy updates by pushing to GitHub

3. **Continuous improvements:**
   - Add features in branches
   - Test locally with `npm run dev`
   - Create Pull Requests for code review
   - Merge to main to auto-deploy

---

**Questions?** Consult the official docs:
- [Netlify Documentation](https://docs.netlify.com)
- [GitHub Documentation](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
