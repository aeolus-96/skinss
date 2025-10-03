# GitHub Repository Setup Guide

## 🚀 Publishing to GitHub

Follow these steps to publish your SkinCeuticals e-commerce platform to GitHub:

### 1. Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `skinceuticals-ecommerce` (or your preferred name)
   - **Description**: "Full-stack SkinCeuticals e-commerce platform with Next.js and Express.js"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)

### 2. Push Your Code

\`\`\`bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Make initial commit
git commit -m "Initial commit: SkinCeuticals e-commerce platform"

# Add GitHub remote (replace with your repository URL)
git remote add origin https://github.com/yourusername/skinceuticals-ecommerce.git

# Push to GitHub
git branch -M main
git push -u origin main
\`\`\`

### 3. Configure GitHub Secrets (for CI/CD)

Go to your repository settings → Secrets and variables → Actions, and add:

**Required Secrets:**
- `VERCEL_TOKEN` - Your Vercel deployment token
- `ORG_ID` - Your Vercel organization ID
- `PROJECT_ID` - Your Vercel project ID
- `NEXT_PUBLIC_API_URL` - Your production API URL

**Optional Secrets:**
- `MONGO_URI` - MongoDB connection string (for backend deployment)
- `JWT_SECRET` - JWT secret key

### 4. Enable GitHub Features

#### Issues & Projects
- Go to Settings → General → Features
- Enable Issues and Projects for bug tracking and project management

#### Branch Protection
- Go to Settings → Branches
- Add rule for `main` branch:
  - Require pull request reviews
  - Require status checks to pass
  - Require branches to be up to date

#### GitHub Pages (Optional)
- Go to Settings → Pages
- Source: Deploy from a branch
- Branch: `main` / `docs` (if you want to host documentation)

### 5. Repository Settings

#### About Section
Add to your repository's About section:
- **Description**: "Full-stack SkinCeuticals e-commerce platform"
- **Website**: Your live deployment URL
- **Topics**: `nextjs`, `react`, `ecommerce`, `mongodb`, `express`, `skincare`, `typescript`

#### Social Preview
Upload a screenshot of your homepage as the social preview image in Settings → General → Social preview

### 6. Collaboration Setup

#### Team Access
- Go to Settings → Manage access
- Add collaborators with appropriate permissions

#### Issue Templates
GitHub will automatically detect our issue templates in `.github/ISSUE_TEMPLATE/`

#### Pull Request Template
Our PR template in `.github/pull_request_template.md` will be used automatically

## 📋 Pre-Publication Checklist

- [ ] Remove any sensitive data from code
- [ ] Update `.env.example` with all required variables
- [ ] Test the application locally
- [ ] Verify all documentation is up to date
- [ ] Check that `.gitignore` excludes sensitive files
- [ ] Ensure README.md has correct repository URLs
- [ ] Add proper license information
- [ ] Set up branch protection rules
- [ ] Configure GitHub Actions secrets

## 🔄 Ongoing Maintenance

### Regular Updates
- Keep dependencies updated
- Monitor security alerts
- Review and merge pull requests
- Update documentation as needed

### Release Management
- Use semantic versioning (v1.0.0, v1.1.0, etc.)
- Create releases for major updates
- Maintain a CHANGELOG.md

### Community Guidelines
- Respond to issues promptly
- Review pull requests thoroughly
- Maintain code quality standards
- Keep documentation current

## 🆘 Troubleshooting

### Common Issues

**Push Rejected:**
\`\`\`bash
git pull origin main --rebase
git push origin main
\`\`\`

**Large Files:**
If you have large files, consider using Git LFS:
\`\`\`bash
git lfs track "*.mp4"
git lfs track "*.jpg"
git add .gitattributes
\`\`\`

**Secrets Not Working:**
- Verify secret names match exactly
- Check that secrets are available in the correct environment
- Ensure repository has access to organization secrets

## 📞 Support

For GitHub-specific issues:
- [GitHub Documentation](https://docs.github.com)
- [GitHub Community](https://github.community)
- [GitHub Support](https://support.github.com)

---

**Ready to publish? Follow the steps above and your SkinCeuticals platform will be live on GitHub!**
