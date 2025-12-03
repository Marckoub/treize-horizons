# Deployment Guide - Treize Horizons

This guide covers deploying the Treize Horizons website to various platforms.

## Table of Contents

1. [Manus Platform (Recommended)](#manus-platform-recommended)
2. [Vercel](#vercel)
3. [Netlify](#netlify)
4. [Self-Hosted (VPS/Cloud)](#self-hosted-vpscloud)
5. [Environment Variables](#environment-variables)
6. [Database Setup](#database-setup)
7. [Post-Deployment](#post-deployment)

---

## Manus Platform (Recommended)

The website is already configured for Manus deployment with zero configuration needed.

### Advantages
- ✅ Zero configuration - works out of the box
- ✅ Automatic SSL certificates
- ✅ Built-in MySQL database
- ✅ S3 file storage included
- ✅ Environment variables pre-configured
- ✅ One-click rollbacks
- ✅ Automatic scaling

### Deployment Steps

1. **Create Checkpoint**
   - Ensure all changes are saved
   - Click "Save Checkpoint" in the development environment

2. **Publish Website**
   - Click the "Publish" button in the Management UI header
   - Your site will be live at `https://yourname.manus.space`

3. **Custom Domain (Optional)**
   - Go to Settings → Domains in Management UI
   - Add your custom domain (e.g., `www.treizehorizons.com`)
   - Update DNS records as instructed
   - SSL certificate auto-generated

4. **Monitor**
   - Use Dashboard panel for analytics (UV/PV)
   - Check Database panel for data management
   - View logs in dev server output

### Updating the Site

1. Make changes in development
2. Test thoroughly
3. Save checkpoint
4. Click "Publish" to deploy

---

## Vercel

Vercel is excellent for hosting full-stack applications with automatic deployments.

### Prerequisites
- Vercel account
- MySQL database (PlanetScale, Railway, or other)
- S3-compatible storage (AWS S3, Cloudflare R2, or DigitalOcean Spaces)

### Deployment Steps

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Configure Build**
   
   Create `vercel.json`:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "server/_core/index.ts",
         "use": "@vercel/node"
       },
       {
         "src": "package.json",
         "use": "@vercel/static-build",
         "config": {
           "distDir": "dist"
         }
       }
     ],
     "routes": [
       {
         "src": "/api/(.*)",
         "dest": "server/_core/index.ts"
       },
       {
         "src": "/(.*)",
         "dest": "/dist/$1"
       }
     ]
   }
   ```

3. **Set Environment Variables**
   
   In Vercel dashboard, add all required environment variables (see [Environment Variables](#environment-variables))

4. **Deploy**
   ```bash
   vercel --prod
   ```

5. **Custom Domain**
   - Add domain in Vercel dashboard
   - Update DNS records
   - SSL auto-configured

---

## Netlify

Netlify works well for static sites but requires additional configuration for the backend.

### Option 1: Netlify Functions (Serverless)

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Configure**
   
   Create `netlify.toml`:
   ```toml
   [build]
     command = "pnpm build"
     publish = "dist"
     functions = "netlify/functions"

   [[redirects]]
     from = "/api/*"
     to = "/.netlify/functions/:splat"
     status = 200

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

3. **Convert Backend to Functions**
   
   Create `netlify/functions/api.ts`:
   ```typescript
   import { Handler } from '@netlify/functions';
   import express from 'express';
   import serverlessExpress from '@vendia/serverless-express';
   // Import your Express app
   
   export const handler: Handler = serverlessExpress({ app });
   ```

4. **Deploy**
   ```bash
   netlify deploy --prod
   ```

### Option 2: Netlify + Separate Backend

Deploy frontend to Netlify, backend to Railway/Render/Heroku.

---

## Self-Hosted (VPS/Cloud)

Deploy to your own server (DigitalOcean, AWS EC2, Linode, etc.)

### Prerequisites
- Ubuntu 22.04 or similar
- Node.js 22.x
- MySQL 8.0+
- Nginx (reverse proxy)
- PM2 (process manager)

### Deployment Steps

1. **Server Setup**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y

   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
   sudo apt install -y nodejs

   # Install pnpm
   npm install -g pnpm

   # Install PM2
   npm install -g pm2

   # Install MySQL
   sudo apt install -y mysql-server
   sudo mysql_secure_installation
   ```

2. **Clone and Build**
   ```bash
   cd /var/www
   git clone https://github.com/Marckoub/treize-horizons.git
   cd treize-horizons
   pnpm install
   pnpm build
   ```

3. **Configure Environment**
   ```bash
   cp .env.example .env
   nano .env
   # Fill in all environment variables
   ```

4. **Database Setup**
   ```bash
   # Create database
   sudo mysql -u root -p
   CREATE DATABASE treize_horizons;
   CREATE USER 'treize'@'localhost' IDENTIFIED BY 'secure_password';
   GRANT ALL PRIVILEGES ON treize_horizons.* TO 'treize'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;

   # Run migrations
   pnpm db:push

   # Seed data
   node scripts/seed.mjs
   ```

5. **Start with PM2**
   ```bash
   pm2 start npm --name "treize-horizons" -- start
   pm2 save
   pm2 startup
   ```

6. **Configure Nginx**
   
   Create `/etc/nginx/sites-available/treize-horizons`:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com www.yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }
   }
   ```

   Enable site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/treize-horizons /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

7. **SSL with Let's Encrypt**
   ```bash
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
   ```

8. **Firewall**
   ```bash
   sudo ufw allow 'Nginx Full'
   sudo ufw allow OpenSSH
   sudo ufw enable
   ```

---

## Environment Variables

Required environment variables for deployment:

### Database
```env
DATABASE_URL=mysql://user:password@host:3306/database
```

### Authentication
```env
JWT_SECRET=random-secure-string-min-32-chars
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://login.manus.im
```

### Owner (Auto-promoted to Admin)
```env
OWNER_OPEN_ID=your-oauth-openid
OWNER_NAME=Your Full Name
```

### AI Services (Optional)
```env
BUILT_IN_FORGE_API_URL=https://forge.manus.im
BUILT_IN_FORGE_API_KEY=your-api-key
VITE_FRONTEND_FORGE_API_KEY=your-frontend-key
VITE_FRONTEND_FORGE_API_URL=https://forge.manus.im
```

### App Configuration
```env
VITE_APP_ID=treize-horizons
VITE_APP_TITLE=Treize Horizons
VITE_APP_LOGO=/logo.png
```

### Analytics (Optional)
```env
VITE_ANALYTICS_ENDPOINT=https://analytics.yourdomain.com
VITE_ANALYTICS_WEBSITE_ID=your-website-id
```

---

## Database Setup

### Manus Platform
Database is automatically provisioned. Access via Management UI → Database panel.

### External Database

1. **Create Database**
   ```sql
   CREATE DATABASE treize_horizons CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. **Run Migrations**
   ```bash
   pnpm db:push
   ```

3. **Seed Initial Data**
   ```bash
   node scripts/seed.mjs
   ```

4. **Verify**
   ```bash
   # Check tables were created
   mysql -u user -p treize_horizons -e "SHOW TABLES;"
   ```

---

## Post-Deployment

### 1. Verify Deployment
- [ ] Website loads correctly
- [ ] All pages accessible
- [ ] Images and assets load
- [ ] Forms submit successfully
- [ ] Admin dashboard accessible
- [ ] Database connections work

### 2. Test Core Features
- [ ] Browse products
- [ ] Search and filtering
- [ ] Booking flow
- [ ] AI chatbot responds
- [ ] Contact form sends emails
- [ ] Admin can log in
- [ ] Admin can manage bookings

### 3. Configure Admin Access
1. Log in with owner account
2. Verify admin role assigned
3. Access admin dashboard
4. Test CRUD operations

### 4. Add Real Content
1. Upload product images
2. Update product descriptions
3. Add testimonials
4. Upload gallery photos
5. Configure delivery zones
6. Set up add-ons

### 5. SEO Setup
1. Submit sitemap to Google Search Console
2. Add Google Analytics (optional)
3. Configure meta tags
4. Set up social media previews

### 6. Security Checklist
- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] Database credentials strong
- [ ] Admin password strong
- [ ] Firewall configured
- [ ] Backups enabled

### 7. Monitoring
- Set up uptime monitoring (UptimeRobot, Pingdom)
- Configure error tracking (Sentry)
- Enable database backups
- Monitor server resources

---

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules .pnpm-store dist
pnpm install
pnpm build
```

### Database Connection Error
- Verify DATABASE_URL format
- Check database credentials
- Ensure database server is running
- Check firewall allows connections

### 500 Internal Server Error
- Check server logs: `pm2 logs treize-horizons`
- Verify all environment variables set
- Check file permissions
- Review error stack trace

### Assets Not Loading
- Verify build completed successfully
- Check Nginx configuration
- Ensure static files in correct directory
- Clear browser cache

---

## Backup and Restore

### Database Backup
```bash
# Backup
mysqldump -u user -p treize_horizons > backup_$(date +%Y%m%d).sql

# Restore
mysql -u user -p treize_horizons < backup_20241203.sql
```

### File Backup
```bash
# Backup uploads (if storing locally)
tar -czf uploads_backup_$(date +%Y%m%d).tar.gz uploads/

# Restore
tar -xzf uploads_backup_20241203.tar.gz
```

### Automated Backups
```bash
# Add to crontab
0 2 * * * /path/to/backup-script.sh
```

---

## Scaling

### Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Deploy multiple app instances
- Use Redis for session storage
- CDN for static assets

### Database Scaling
- Enable read replicas
- Implement connection pooling
- Add database caching (Redis)
- Consider managed database (PlanetScale, RDS)

### Performance Optimization
- Enable gzip compression
- Configure browser caching
- Optimize images (WebP, lazy loading)
- Use CDN for assets

---

## Support

For deployment issues:
- Check logs first
- Review this documentation
- Search GitHub issues
- Contact support

---

**Last Updated:** December 2024
