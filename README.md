# Arukthi Silks – Elegance Woven with Tradition

A beautifully designed, fully responsive e-commerce website for a premium Indian saree brand, built with pure HTML, CSS, and JavaScript.

---

## 🌟 Completed Features

### Navigation & UX
- Sticky header with scroll shadow effect
- Responsive mobile drawer navigation
- Announcement top-bar with free shipping info
- Smooth scroll + active section indicator
- Search bar with live product search by name, fabric, category, or tags

### Hero Section
- Full-screen hero with elegant crimson/gold gradient
- Animated brand statistics (customers, designs, years)
- Hero image panel with premium saree photo
- CTAs linking to collections and brand story

### Product Catalog
- 12 handcrafted product cards with photos, badges, ratings, pricing, and discount %
- Category filter tabs: All / Silk / Cotton / Designer / Festive
- Load More pagination (4 products per page)
- Product hover effects with quick-view and wishlist shortcuts

### Product Interaction
- **Quick View Modal**: Full product detail popup with specs, description, and actions
- **Add to Cart**: Cart drawer with quantity controls, remove, and subtotal calculation
- **Wishlist**: Wishlist drawer with move-to-cart feature
- **Cart Persistence**: Cart and wishlist saved to `localStorage`
- **Toast Notifications**: Feedback for all actions

### Category Showcase
- 4 visually rich category cards (Silk, Cotton, Designer, Festive)
- Hover overlay with shop button
- Links from all category references across the page

### Brand Story (About)
- Split-layout section with imagery and text
- Heritage highlights, artisan stats, eco-conscious messaging

### Why Choose Us
- 6 feature cards (Authenticity, Delivery, Returns, Support, Security, Certification)
- Rich gradient background with animated cards

### Customer Reviews
- Overall rating summary with star breakdown bar chart
- 6 detailed customer review cards with avatars

### Newsletter & Contact
- Email subscription form with validation
- Full contact form (name, email, phone, message) with validation
- Store address, phone, email contact info
- Social media links (Instagram, Facebook, Pinterest, YouTube, WhatsApp)

### Footer
- Multi-column layout with brand info, navigation, collections, and support links
- Social icons and payment method icons (Visa, Mastercard, RuPay, UPI)

### Animations
- IntersectionObserver-powered fade-up animations for all cards and sections

---

## 📁 File Structure

```
index.html            Main page
css/
  style.css           Complete styles (responsive, themed)
js/
  products.js         Product & review data arrays
  main.js             All JavaScript interactivity
README.md
```

---

## 🔗 Entry Points

| Path       | Description               |
|------------|---------------------------|
| `index.html` | Main landing/e-commerce page |
| `#hero` | Hero section |
| `#categories` | Category showcase |
| `#collections` | Product grid with filters |
| `#about` | Brand story |
| `#reviews` | Customer testimonials |
| `#newsletter` | Email subscription |
| `#contact` | Contact form & info |

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Brand Maroon | `#6B1A1A` |
| Rich Gold | `#C9A84C` |
| Ivory Background | `#FAF6F0` |
| Font Serif | Playfair Display |
| Font Elegant | Cormorant Garamond |
| Font Body | Lato |

---

## 🚧 Features Not Yet Implemented

- Real backend / order management
- User authentication & accounts
- Product detail pages (individual URLs)
- Real payment gateway integration
- Order tracking
- Personalized recommendations engine
- Size guide / draping tutorials
- Blog / style inspiration section
- Multi-language support

---

## 🔧 Recommended Next Steps

1. **Backend integration** — Connect to a real API for products and orders
2. **Checkout flow** — Add address, payment, and confirmation steps
3. **Product pages** — Individual saree detail pages with URL routing
4. **User accounts** — Login, order history, saved addresses
5. **CMS** — Admin panel for managing products, orders, and inventory
6. **SEO optimization** — Meta tags, structured data, sitemap
7. **Analytics** — Google Analytics or similar event tracking
