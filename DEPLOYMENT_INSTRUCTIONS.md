# 📋 Prosper Sound AI Office - Deployment Instructions

## ✅ Current Status

The Prosper Sound AI Office is **already deployed** and live at:
- **Primary URL:** `https://office.prospersound.com.br/`
- **GitHub Pages:** `https://prospersound.github.io/ai-office/` (redirects to primary)

This document serves as a reference for future deployments or re-deployments.

---

## 🔄 How Deployment Works

### Automatic Deployment (Current Setup)

Every time you push to the `main` branch of the `prospersound/ai-office` repository:

1. **GitHub Actions** automatically triggers
2. **GitHub Pages** builds and deploys the site
3. **Custom domain** (`office.prospersound.com.br`) serves the updated content
4. **SSL certificate** is automatically renewed

**No manual steps required!** Just push to main and the site updates automatically.

---

## 📦 Manual Deployment (If Needed)

If you need to manually deploy or re-deploy:

### Step 1: Clone the Repository

```bash
git clone https://github.com/prospersound/ai-office.git
cd ai-office
```

### Step 2: Make Changes

Edit any files (HTML, CSS, JS, images):
```bash
# Example: Edit the main page
nano index.html
```

### Step 3: Commit and Push

```bash
git add .
git commit -m "Update: [describe your changes]"
git push origin main
```

### Step 4: Wait for Deployment

- GitHub Actions will automatically build and deploy
- Check deployment status: https://github.com/prospersound/ai-office/actions
- Site will be live within 1-2 minutes

### Step 5: Verify Deployment

```bash
# Check if the site is live
curl -I https://office.prospersound.com.br/

# Should return: HTTP/2 200
```

---

## 🔧 GitHub Pages Configuration

### Current Settings

**Repository:** `prospersound/ai-office`

**Settings → Pages:**
- **Build and deployment**
  - Source: Deploy from a branch
  - Branch: `main`
  - Folder: `/ (root)`
- **Custom domain:** `office.prospersound.com.br`
- **Enforce HTTPS:** ✅ Enabled

### To Update Settings

1. Go to: https://github.com/prospersound/ai-office/settings/pages
2. Modify as needed
3. Click "Save"

---

## 🌐 DNS Configuration

### Current Setup (Hostinger)

**DNS Record:**
- **Type:** CNAME
- **Subdomain:** `office`
- **Target:** `prospersound.github.io`

### If You Need to Update DNS

1. Log in to Hostinger (https://hostinger.com)
2. Go to **Domains** → **prospersound.com.br** → **DNS**
3. Find the CNAME record for `office`
4. Update the target if needed (should be `prospersound.github.io`)
5. Save changes

**Note:** DNS changes may take 24-48 hours to propagate.

---

## 🔒 SSL Certificate

### Current Status

- **Provider:** GitHub (automatic)
- **Status:** ✅ Valid and active
- **Protocol:** HTTP/2
- **Auto-renewal:** ✅ Enabled

### If SSL Issues Occur

1. Go to: https://github.com/prospersound/ai-office/settings/pages
2. Scroll to "Custom domain"
3. Uncheck "Enforce HTTPS"
4. Wait 1 minute
5. Re-check "Enforce HTTPS"
6. Wait 2-5 minutes for certificate renewal

---

## 📁 Project Structure

```
ai-office/
├── index.html                    # Main HTML page
├── styles.css                    # CSS styling
├── office.js                     # Main JavaScript logic
├── data.js                       # Mocked agent data
├── office-floor.png              # Pixel-art background
├── DEPLOYMENT_REPORT.md          # Deployment report
├── DEPLOYMENT_INSTRUCTIONS.md    # This file
├── README.md                     # Project overview
└── .gitignore                    # Git ignore rules
```

---

## 🚀 Asset Management

### Important: Relative Paths

All asset paths must be **relative** (not absolute):

✅ **Correct:**
```html
<link rel="stylesheet" href="styles.css" />
<img src="office-floor.png" />
<script src="office.js"></script>
```

❌ **Wrong:**
```html
<link rel="stylesheet" href="https://office.prospersound.com.br/styles.css" />
<img src="https://prospersound.github.io/ai-office/office-floor.png" />
```

This ensures the site works on both:
- `https://office.prospersound.com.br/`
- `https://prospersound.github.io/ai-office/`

---

## 📊 Performance Optimization

### Current Caching Strategy

- **Cache Duration:** 10 minutes (max-age=600)
- **CDN:** Varnish (GitHub's CDN)
- **Compression:** Automatic (gzip)

### To Bypass Cache (For Testing)

```bash
# Hard refresh in browser
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)

# Or via curl
curl -H "Cache-Control: no-cache" https://office.prospersound.com.br/
```

---

## 🔍 Monitoring & Debugging

### Check Deployment Status

```bash
# View GitHub Actions logs
https://github.com/prospersound/ai-office/actions

# View deployment history
https://github.com/prospersound/ai-office/deployments
```

### Test Site Availability

```bash
# Check if site is live
curl -I https://office.prospersound.com.br/

# Get detailed response
curl -v https://office.prospersound.com.br/

# Check DNS resolution
nslookup office.prospersound.com.br
```

### Browser Console Debugging

1. Open https://office.prospersound.com.br/
2. Press `F12` to open Developer Tools
3. Check **Console** tab for errors
4. Check **Network** tab for failed requests

---

## 🔄 Rollback Procedure

If something goes wrong:

### Option 1: Revert Last Commit

```bash
git log --oneline                    # View recent commits
git revert <commit-hash>             # Revert specific commit
git push origin main                 # Push changes
```

### Option 2: Restore from Previous Version

```bash
git log --oneline                    # Find desired version
git checkout <commit-hash> -- .      # Restore all files
git commit -m "Restore from <commit-hash>"
git push origin main
```

### Option 3: Manual Fix

1. Identify the issue
2. Fix the problematic file(s)
3. Commit and push
4. Verify deployment

---

## 🔐 Security Checklist

Before deploying to production:

- [ ] No hardcoded API keys or secrets in code
- [ ] No sensitive data in HTML/CSS/JS
- [ ] All asset paths are relative
- [ ] HTTPS is enforced
- [ ] CORS headers are appropriate
- [ ] No console errors or warnings
- [ ] Tested on multiple browsers
- [ ] Tested on mobile devices

---

## 📞 Troubleshooting

### Issue: Site shows 404 error

**Solution:**
1. Check if repository is public
2. Verify branch is `main`
3. Ensure source folder is `/ (root)`
4. Wait 1-2 minutes for deployment

### Issue: Assets not loading (404 errors)

**Solution:**
1. Verify asset paths are relative (not absolute)
2. Check file names match exactly (case-sensitive)
3. Ensure files are committed to git
4. Clear browser cache (Ctrl+Shift+R)

### Issue: Custom domain not working

**Solution:**
1. Verify DNS CNAME record is set correctly
2. Wait 24-48 hours for DNS propagation
3. Check GitHub Pages settings for custom domain
4. Clear browser cache

### Issue: SSL certificate warning

**Solution:**
1. Clear browser cache
2. Wait 5 minutes for certificate renewal
3. If persists, disable/re-enable "Enforce HTTPS" in settings

### Issue: Site works on GitHub but not custom domain

**Solution:**
1. Verify DNS CNAME record points to `prospersound.github.io`
2. Check custom domain is set in GitHub Pages settings
3. Wait for DNS propagation (24-48 hours)
4. Test with: `nslookup office.prospersound.com.br`

---

## 📚 Additional Resources

- **GitHub Pages Documentation:** https://docs.github.com/en/pages
- **GitHub Actions Documentation:** https://docs.github.com/en/actions
- **Hostinger DNS Documentation:** https://support.hostinger.com/en/articles/115002144-how-to-point-a-domain-to-github-pages
- **Repository:** https://github.com/prospersound/ai-office

---

## 🎯 Quick Reference

| Task | Command/Link |
|------|--------------|
| View site | https://office.prospersound.com.br/ |
| GitHub repo | https://github.com/prospersound/ai-office |
| Pages settings | https://github.com/prospersound/ai-office/settings/pages |
| Deployment status | https://github.com/prospersound/ai-office/actions |
| Check DNS | `nslookup office.prospersound.com.br` |
| Test site | `curl -I https://office.prospersound.com.br/` |
| Bypass cache | `Ctrl+Shift+R` (browser) |
| View logs | Browser Console (F12) |

---

## ✅ Deployment Checklist

Before considering deployment complete:

- [ ] Site is live at `https://office.prospersound.com.br/`
- [ ] GitHub Pages URL redirects to custom domain
- [ ] SSL certificate is valid (HTTPS works)
- [ ] All assets load correctly (no 404 errors)
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] Interactive features work (hover, click, Daily Standup)
- [ ] Console has no errors or warnings
- [ ] Performance is acceptable (< 2 seconds load time)
- [ ] Cache headers are set correctly
- [ ] DNS records are configured

---

**Last Updated:** 2026-05-04  
**Status:** ✅ Deployment Complete  
**Live URL:** https://office.prospersound.com.br/
