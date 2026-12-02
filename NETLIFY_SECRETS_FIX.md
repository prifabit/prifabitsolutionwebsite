# 🔐 Fix Netlify Secrets Scanner Issue

## Problem
Netlify's secrets scanner is blocking the build because it detects Supabase keys in the built output. These keys are **intentionally public** (Supabase anon keys are meant for client-side use), but Netlify's scanner flags them as potential secrets.

## Solution
Add `SECRETS_SCAN_OMIT_KEYS` environment variable to Netlify to allowlist these public keys.

## Steps

### 1. Go to Netlify Site Settings
- Visit: https://app.netlify.com/
- Click your **Prifab_website** site
- Click **Site settings** (left sidebar)

### 2. Navigate to Environment Variables
- Go to **Build & deploy** → **Environment**
- Click **Edit variables** (if you see this button)

### 3. Add the Allowlist Variable
Click **Add variable** and enter:

| Key | Value |
|-----|-------|
| `SECRETS_SCAN_OMIT_KEYS` | `VITE_SUPABASE_ANON_KEY,VITE_SUPABASE_URL` |

**Important:** No spaces around the commas. The value should be exactly:
```
VITE_SUPABASE_ANON_KEY,VITE_SUPABASE_URL
```

### 4. Save the Variable
- Click "Save"
- You should now see it listed in your environment variables

### 5. Trigger a New Deploy
- Go to **Deploys** tab
- Click **Trigger deploy** → **Deploy site**
- Wait for the build to complete

The build should now succeed! ✅

## Why This Works
- Supabase anon keys are **public by design** and must be in the client bundle
- The `SECRETS_SCAN_OMIT_KEYS` variable tells Netlify's scanner to ignore these specific keys
- This is the recommended approach for public API keys that need to be client-side

## Additional: Fix GA Measurement ID Warning (Optional)
In your `index.html`, the build shows a warning that `VITE_GA_MEASUREMENT_ID` is not defined.

If you want to use Google Analytics:
1. Add `VITE_GA_MEASUREMENT_ID` to Netlify environment variables with your GA4 ID
2. Or remove the placeholder from `index.html` if you don't use GA

## Verification
After deploy succeeds, test:
- Visit your Netlify site URL
- Homepage should load
- Blog posts should display
- No console errors about missing Supabase keys
- Netlify deploy log should show ✅ (no secrets scanning failures)

## Security Note
⚠️ Supabase anon keys are safe to expose in client-side code because:
1. They have limited permissions (read/write only on public tables by default)
2. Supabase enforces row-level security (RLS) at the database level
3. The key cannot delete tables or modify schema
4. All sensitive operations should be restricted via RLS policies

---

If the deploy still fails, check:
1. Variable saved correctly in Netlify (no extra spaces)
2. Trigger a new deploy (not just rebuilding the same one)
3. Check the build logs for the exact error message
