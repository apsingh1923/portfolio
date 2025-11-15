# 🚀 Deploying Your Portfolio to GitHub Pages

Follow these steps to deploy your portfolio website to GitHub Pages:

## Step 1: Update Repository Name

1. Open `vite.config.ts`
2. Change the `base` property to match your GitHub repository name:
   ```typescript
   base: mode === 'production' ? '/your-repo-name/' : '/',
   ```
   For example, if your repo is `my-portfolio`, use `/my-portfolio/`

## Step 2: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Portfolio website"

# Add your GitHub repository as remote
git remote add origin https://github.com/apsingh1923/your-repo-name.git

# Push to main branch
git push -u origin main
```

## Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** tab
3. Scroll down to **Pages** section (left sidebar)
4. Under **Source**, select:
   - Source: `GitHub Actions`
5. The workflow will automatically run and deploy your site

## Step 4: Wait for Deployment

- The GitHub Action will automatically build and deploy
- Check the **Actions** tab to see the deployment progress
- Once complete, your site will be live at: `https://apsingh1923.github.io/your-repo-name/`

## Step 5: Update Resume (Optional)

Replace the placeholder resume with your actual resume:

1. Create your resume PDF
2. Name it `Ashish_Singh_Patel_Resume.pdf`
3. Place it in the `public/` folder
4. Commit and push the changes

## Troubleshooting

### Site not loading?
- Ensure the `base` path in `vite.config.ts` matches your repository name
- Check that GitHub Pages is enabled in repository settings
- Wait a few minutes for deployment to complete

### 404 errors on refresh?
- This is normal for SPAs on GitHub Pages
- The homepage should work fine
- Internal navigation uses smooth scrolling

### Deployment fails?
- Check the Actions tab for error logs
- Ensure all dependencies are in `package.json`
- Make sure `npm run build` works locally

## Custom Domain (Optional)

To use a custom domain:

1. Go to Settings > Pages
2. Enter your custom domain
3. Add DNS records as instructed by GitHub
4. Update `vite.config.ts` to remove the base path

## Need Help?

- Check GitHub Actions logs for deployment errors
- Review the [GitHub Pages documentation](https://docs.github.com/en/pages)
- Ensure your repository is public (or you have GitHub Pro for private repos)

---

Happy Deploying! 🎉
