# Admin Guide - Treize Horizons

Complete guide for managing your Treize Horizons event hire website.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Dashboard Overview](#dashboard-overview)
3. [Managing Bookings](#managing-bookings)
4. [Managing Products](#managing-products)
5. [Managing Categories](#managing-categories)
6. [Managing Customers](#managing-customers)
7. [Handling Enquiries](#handling-enquiries)
8. [Add-ons Management](#add-ons-management)
9. [Delivery Zones](#delivery-zones)
10. [Testimonials](#testimonials)
11. [Gallery Management](#gallery-management)
12. [Settings](#settings)
13. [AI Features](#ai-features)
14. [Best Practices](#best-practices)

---

## Getting Started

### Accessing the Admin Dashboard

1. **Log In**
   - Click "Get a Quote" or navigate to `/admin`
   - Log in with your Manus account
   - As the owner, you're automatically promoted to admin

2. **Admin Dashboard**
   - After login, you'll see the admin sidebar
   - Navigate between different management sections
   - Dashboard shows key metrics and recent activity

### Admin Interface Layout

- **Sidebar Navigation** - Quick access to all management sections
- **Top Bar** - User profile and logout
- **Main Content** - Management tables and forms
- **Action Buttons** - Create, edit, delete operations

---

## Dashboard Overview

The dashboard provides a real-time snapshot of your business.

### Key Metrics

- **Total Bookings** - All-time booking count
- **Pending Enquiries** - Unanswered customer questions
- **Active Products** - Currently available products
- **Total Revenue** - Cumulative booking value

### Charts and Graphs

- **Bookings Over Time** - Trend analysis
- **Revenue by Month** - Financial overview
- **Popular Products** - Best sellers
- **Booking Status Distribution** - Pipeline view

### Recent Activity

- Latest bookings
- Recent enquiries
- New testimonials
- Recent customer registrations

---

## Managing Bookings

Bookings are the core of your business. Manage them efficiently here.

### Viewing Bookings

1. Click **Bookings** in sidebar
2. See all bookings in a table with:
   - Customer name and contact
   - Product booked
   - Dates (start and end)
   - Status (enquiry, confirmed, paid, completed, cancelled)
   - Total price
   - Actions (view, edit, delete)

### Filtering Bookings

Use the filter dropdown to show:
- All bookings
- Enquiries only
- Confirmed bookings
- Paid bookings
- Completed bookings
- Cancelled bookings

### Searching Bookings

- Type in search box to filter by:
  - Customer name
  - Customer email
  - Product name

### Updating Booking Status

1. Find the booking in the table
2. Click the **Status** dropdown
3. Select new status:
   - **Enquiry** - Initial quote request
   - **Confirmed** - Booking confirmed by customer
   - **Paid** - Payment received
   - **Completed** - Event finished
   - **Cancelled** - Booking cancelled

4. Status updates automatically

### Booking Workflow

**Typical Flow:**
1. Customer submits booking → **Enquiry**
2. You confirm availability → **Confirmed**
3. Customer pays deposit → **Paid**
4. Event happens → **Completed**

**Cancellation:**
- Change status to **Cancelled**
- Handle refund manually
- Dates become available again

### Viewing Booking Details

Click on a booking row to see:
- Full customer information
- Product details and specifications
- Selected add-ons
- Delivery zone and fee
- Date range
- Price breakdown
- Booking notes

---

## Managing Products

Products are your bubble tents and event equipment.

### Viewing Products

1. Click **Products** in sidebar
2. See all products with:
   - Name and description
   - Category
   - Base price
   - Status (active/inactive)
   - Actions

### Adding a New Product

1. Click **Add Product** button
2. Fill in the form:
   - **Name** - Product title (e.g., "Luxury Bubble Tent")
   - **Slug** - URL-friendly name (auto-generated)
   - **Description** - Detailed description
   - **Category** - Select from dropdown
   - **Base Price** - Price per day in pence (e.g., 50000 = £500)
   - **Specifications** - JSON format technical details
   - **Image URL** - Product photo URL
   - **Is Active** - Toggle availability

3. Click **Create Product**

### Specifications Format

Specifications should be in JSON format:

```json
{
  "capacity": "2-4 people",
  "diameter": "4 meters",
  "height": "2.5 meters",
  "weight": "50kg",
  "material": "Transparent PVC",
  "features": [
    "360° panoramic views",
    "Weather resistant",
    "Easy setup",
    "LED lighting compatible"
  ],
  "includes": [
    "Inflation pump",
    "Anchoring kit",
    "Instruction manual"
  ]
}
```

### Editing a Product

1. Click **Edit** button on product row
2. Update any fields
3. Click **Save Changes**

### Deactivating a Product

1. Find the product
2. Click **Edit**
3. Uncheck **Is Active**
4. Click **Save**

Product won't appear on public website but remains in database.

### Deleting a Product

1. Click **Delete** button
2. Confirm deletion
3. Product permanently removed

⚠️ **Warning:** Cannot delete products with existing bookings.

### Product Images

**Best Practices:**
- Use high-quality photos (1200x800px minimum)
- Show product in use at events
- Multiple angles if possible
- Compress images for web (use TinyPNG)

**Uploading:**
- Upload to S3 storage
- Use the returned URL in Image URL field
- Or use external CDN

---

## Managing Categories

Organize products into categories for easy browsing.

### Viewing Categories

1. Click **Categories** in sidebar
2. See all categories with:
   - Name and description
   - Number of products
   - Status (active/inactive)
   - Actions

### Adding a Category

1. Click **Add Category**
2. Fill in:
   - **Name** - Category title (e.g., "Bubble Tents")
   - **Slug** - URL-friendly (auto-generated)
   - **Description** - Brief explanation
   - **Image URL** - Category banner image
   - **Display Order** - Sorting number (lower = first)
   - **Is Active** - Toggle visibility

3. Click **Create**

### Initial Setup

Currently showing **Bubble Tents** only. To add more:

1. Create new category (e.g., "Glamping Pods")
2. Add products to that category
3. Activate category when ready
4. Category appears on public website

### Reordering Categories

- Set **Display Order** number
- Lower numbers appear first
- Example: Bubble Tents = 1, Glamping Pods = 2

---

## Managing Customers

Track all customers who have made bookings or enquiries.

### Viewing Customers

1. Click **Customers** in sidebar
2. See customer list with:
   - Name and email
   - Phone number
   - Total bookings
   - Total spent
   - Last booking date

### Customer Details

Click on a customer to see:
- Full contact information
- Booking history
- Total revenue from customer
- Enquiry history
- Notes

### Searching Customers

- Type in search box
- Filter by name, email, or phone

### Customer Insights

- **Top Customers** - Highest spending
- **Repeat Customers** - Multiple bookings
- **Recent Customers** - New to your business

---

## Handling Enquiries

Manage customer questions and quote requests.

### Viewing Enquiries

1. Click **Enquiries** in sidebar
2. See all enquiries with:
   - Customer name and contact
   - Message preview
   - Status (pending/responded)
   - Date received
   - Actions

### Responding to Enquiries

1. Click on an enquiry
2. Read the full message
3. Click **AI Suggest Response** (optional)
4. Review AI-generated draft
5. Edit as needed
6. Copy and send via email

### Using AI Assistant

The AI assistant can:
- Draft professional responses
- Answer product questions
- Provide pricing information
- Suggest suitable products

**To use:**
1. Click **Get AI Response**
2. AI analyzes the enquiry
3. Generates personalized response
4. You review and customize
5. Send to customer

### Marking as Responded

1. After replying to customer
2. Update status to **Responded**
3. Enquiry moves to responded list

### Converting Enquiry to Booking

If customer wants to book:
1. Note their requirements
2. Create booking manually in Bookings section
3. Or send them booking link

---

## Add-ons Management

Configure additional services customers can add to bookings.

### Viewing Add-ons

1. Click **Add-ons** in sidebar
2. See all add-ons with:
   - Name and description
   - Price
   - Status
   - Actions

### Adding an Add-on

1. Click **Add Add-on**
2. Fill in:
   - **Name** - Service name (e.g., "LED Lighting Kit")
   - **Description** - What's included
   - **Price** - Additional cost in pence
   - **Is Active** - Toggle availability

3. Click **Create**

### Common Add-ons

- LED lighting kits
- Heating systems
- Furniture packages
- Decoration services
- Setup and takedown
- Extended rental periods

### Pricing Strategy

- Price add-ons competitively
- Bundle related items
- Offer package deals
- Seasonal pricing

---

## Delivery Zones

Manage delivery areas and associated fees.

### Viewing Delivery Zones

1. Click **Delivery Zones** in sidebar
2. See all zones with:
   - Zone name
   - Delivery fee
   - Status
   - Actions

### Adding a Delivery Zone

1. Click **Add Zone**
2. Fill in:
   - **Name** - Area name (e.g., "Central London")
   - **Delivery Fee** - Cost in pence
   - **Is Active** - Toggle availability

3. Click **Create**

### Zone Strategy

**Free Delivery:**
- Set fee to 0 for local areas
- Encourage nearby bookings

**Tiered Pricing:**
- Zone 1 (0-10 miles): Free
- Zone 2 (10-25 miles): £50
- Zone 3 (25-50 miles): £100
- Zone 4 (50+ miles): £200

### Updating Zones

- Edit fees seasonally
- Add new areas as you expand
- Deactivate zones you no longer serve

---

## Testimonials

Manage customer reviews and feedback.

### Viewing Testimonials

1. Click **Testimonials** in sidebar
2. See all testimonials with:
   - Customer name
   - Rating (stars)
   - Comment preview
   - Status (pending/approved)
   - Date
   - Actions

### Approving Testimonials

1. Review new testimonial
2. Check for inappropriate content
3. Click **Approve** or **Reject**
4. Approved testimonials appear on website

### Editing Testimonials

1. Click **Edit**
2. Fix typos or formatting
3. Don't change meaning
4. Save changes

### Best Practices

- Approve genuine reviews quickly
- Respond to negative feedback privately
- Feature best testimonials prominently
- Request reviews after successful events

---

## Gallery Management

Showcase your products and past events with photos.

### Viewing Gallery

1. Click **Gallery** in sidebar
2. See all images with:
   - Thumbnail preview
   - Title and description
   - Category
   - Status
   - Actions

### Adding Gallery Images

1. Click **Add Image**
2. Fill in:
   - **Title** - Image caption
   - **Description** - Context or details
   - **Image URL** - Photo URL (upload to S3 first)
   - **Category** - Product category
   - **Display Order** - Sorting
   - **Is Active** - Toggle visibility

3. Click **Create**

### Image Guidelines

**Quality:**
- High resolution (1920x1080px minimum)
- Good lighting
- Professional composition
- Show products in use

**Content:**
- Happy customers (with permission)
- Beautiful event setups
- Product details and features
- Scenic locations

**Optimization:**
- Compress images (use TinyPNG)
- Use WebP format when possible
- Lazy loading enabled automatically

### Organizing Gallery

- Use Display Order for sorting
- Group by category
- Feature best images first
- Update seasonally

---

## Settings

Configure site-wide settings and business information.

### Site Information

1. Click **Settings** in sidebar
2. Update:
   - Business name
   - Contact email
   - Phone number
   - Address
   - Business hours
   - Social media links

### Email Configuration

- Set default sender email
- Configure email templates
- Notification preferences

### Booking Settings

- Minimum booking notice (e.g., 7 days)
- Maximum booking duration
- Deposit percentage
- Cancellation policy

### Payment Settings

- Accepted payment methods
- Payment terms
- Refund policy

### SEO Settings

- Meta description
- Keywords
- Social media preview image
- Google Analytics ID

---

## AI Features

Leverage AI to enhance customer experience and automate tasks.

### AI Chatbot

**What it does:**
- Answers customer questions 24/7
- Provides product information
- Helps with booking process
- Escalates complex queries to you

**Monitoring:**
- Review chat logs periodically
- Identify common questions
- Update FAQ based on patterns
- Improve product descriptions

### Product Recommendations

**How it works:**
- Customer describes their event
- AI suggests suitable products
- Based on capacity, budget, occasion
- Increases conversion rates

**Optimization:**
- Keep product data up-to-date
- Add detailed specifications
- Include use cases in descriptions

### Smart Pricing

**Features:**
- Analyzes booking patterns
- Suggests optimal pricing
- Seasonal adjustments
- Demand-based recommendations

**Using suggestions:**
1. Review AI pricing recommendations
2. Consider your costs and margins
3. Adjust manually if needed
4. Monitor results

### Email Assistant

**Capabilities:**
- Drafts responses to enquiries
- Professional tone
- Includes relevant product info
- Saves time

**Best practice:**
- Always review AI drafts
- Personalize before sending
- Add your own touch
- Use as starting point

---

## Best Practices

### Daily Tasks

- [ ] Check new bookings
- [ ] Respond to enquiries
- [ ] Review testimonials
- [ ] Monitor chatbot conversations

### Weekly Tasks

- [ ] Update product availability
- [ ] Review pricing
- [ ] Analyze booking trends
- [ ] Update gallery with new photos

### Monthly Tasks

- [ ] Review financial reports
- [ ] Update seasonal products
- [ ] Check delivery zones
- [ ] Optimize SEO

### Customer Service

**Response Times:**
- Enquiries: Within 24 hours
- Booking confirmations: Same day
- Issues: Immediately

**Communication:**
- Professional and friendly
- Clear and concise
- Proactive updates
- Follow up after events

### Product Management

**Keep products fresh:**
- Add new items regularly
- Remove outdated products
- Update descriptions
- Refresh images

**Pricing strategy:**
- Competitive analysis
- Seasonal adjustments
- Bundle deals
- Early bird discounts

### Marketing

**Promote your business:**
- Share gallery photos on social media
- Feature testimonials
- Email past customers
- Seasonal campaigns

**SEO:**
- Update product descriptions
- Add blog posts (if implemented)
- Get customer reviews
- Build backlinks

### Data Management

**Regular backups:**
- Database weekly
- Images monthly
- Configuration files

**Security:**
- Change passwords regularly
- Review admin access
- Monitor for suspicious activity
- Keep software updated

---

## Troubleshooting

### Can't Log In
- Clear browser cache
- Check credentials
- Contact support

### Changes Not Appearing
- Clear browser cache
- Check if item is active
- Verify save was successful

### Images Not Loading
- Check image URL is correct
- Verify image is publicly accessible
- Try different image format

### Booking Not Showing
- Check filter settings
- Verify booking was saved
- Refresh page

---

## Support

Need help?
- Check this guide first
- Review FAQ
- Contact technical support
- Join community forum

---

## Keyboard Shortcuts

- `Ctrl/Cmd + S` - Save form
- `Ctrl/Cmd + K` - Search
- `Esc` - Close modal
- `Tab` - Navigate fields

---

**Last Updated:** December 2024

**Version:** 1.0.0
