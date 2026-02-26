# Website Requirements Document
## Digital Learning & Book Sales Platform

## 1. Overview
This platform allows users to purchase and access:
- Digital courses
- eBooks
- Live classes
- Physical books

The platform will be managed by a single **Instructor (Admin)** who creates, manages, and sells content.

Core capabilities include:
- Secure digital content delivery
- Payment gateway integration
- Coupon management
- Admin analytics dashboard

---

## 2. User Roles

### 2.1 Guest User
- Browse courses, eBooks, and physical books
- View previews
- Register/Login

### 2.2 Registered User
- Purchase courses, eBooks, physical books, and live classes
- Access purchased content
- Attend live classes
- Manage profile

### 2.3 Instructor (Admin)
- Upload/manage content
- Manage coupons
- View orders
- Schedule live classes
- View analytics

---

## 3. Module Requirements

### 3.1 Courses Module

#### Course Listing
- Category-wise course listing via **Menu → Submenu**
- Course detail page must include:
  - Title
  - Description
  - Curriculum
  - Preview lectures
  - Price
  - **Buy Now** button

#### Purchase Flow
1. User clicks **Buy Now**
2. User is redirected to Checkout
3. Payment is completed
4. Course appears in user account

#### Access Control
- Before purchase: only preview lectures visible
- After purchase: full course unlocked

#### Instructor Features
- Upload course curriculum
- Upload videos/lectures
- Upload quizzes
- Mark preview lectures

#### Security Requirements
- Video download disabled
- Screenshot/screen-recording protection
- DRM-enabled streaming
- Single-device login restriction

---

### 3.2 eBooks Module

#### Listing & Purchase
- Category-wise eBook listing
- Preview pages visible before purchase
- Full content available after purchase

#### Instructor Controls
- Upload eBook content
- Set preview pages

#### Download Control
Instructor can configure per eBook:
- Download enabled
- Download disabled

#### Watermarking
If download is enabled, generated PDF must include watermark with:
- User name
- Email
- Purchase date

#### Security
- Protected content viewer
- Screenshot/screen-recording restriction
- Single-device login restriction

---

### 3.3 Bookstore (Physical Books)

#### Book Listing
- Book details page with:
  - Description
  - Price
  - Availability

#### Checkout Fields
- Name
- Email
- Phone number
- Full address
- Postal PIN code

#### Delivery Validation
- Validate delivery availability via **DTDC API** using PIN code
- If service unavailable for PIN, block order placement and show message

Reference sample provided: `https://bashahoney.com/cart/`

#### Order Processing
- Payment success creates order record
- Order visible in admin panel
- Instructor can export shipping list

---

### 3.4 Live Classes Module

#### Scheduling
Instructor can:
- Create live class session
- Set date and time
- Add class description

#### Meeting Platform
- Live class meeting links generated via **Google Meet**

#### Access Control
- Only paid users receive meeting link
- Link visible in user dashboard
- Email notification sent

#### Security
- Meeting access validated against registered email
- Unauthorized users blocked, even if link is shared

---

### 3.5 Coupon Management

#### Admin Features
Instructor can create:
- Discount coupons (percentage or flat)
- Free-access coupons

#### Coupon Fields
- Coupon code
- Validity dates
- Usage limit
- Applicable modules:
  - Course
  - eBook
  - Live class
  - Bookstore

#### User Experience
- Coupon field shown at checkout
- Discount applied dynamically

---

### 3.6 Analytics Module (Admin Panel)

#### Sales Analytics
- Total revenue
- Revenue by module
- Daily/monthly sales

#### User Analytics
- Total users
- Active users
- New registrations

#### Content Analytics
- Most popular courses
- eBook downloads
- Live class attendance

#### Order Analytics
- Book orders by location
- Coupon usage statistics

---

### 3.7 User Account Dashboard
Users can:
- View purchased courses
- Access eBooks
- Join live classes
- Track physical book orders
- Update profile
- Change password

---

### 3.8 Payment Requirements
- Secure payment gateway integration
- Supported payment methods:
  - UPI
  - Credit/debit cards
  - Net banking
  - Wallets
- Payment success/failure handling
- Invoice generation

---

### 3.9 Notifications

#### Email Notifications
- Registration confirmation
- Purchase confirmation
- Live class reminders
- Order confirmation

#### Optional (Future)
- SMS notifications

---

## 4. Security Requirements
- HTTPS encryption
- Role-based access control (RBAC)
- Secure authentication
- DRM for video content
- Watermarked downloads
- Session/device restriction
- Payment data compliance

---

## 5. Non-Functional Requirements

### Performance
- Page load time under 3 seconds
- Scalable for high traffic

### Availability
- 99.5% uptime

### Compatibility
- Mobile responsive
- Cross-browser support

### Backup
- Daily database backup

---

## 6. Suggested Tech Stack (Recommended)

### Frontend
- React / Next.js

### Backend
- Node.js / Django

### Database
- PostgreSQL

### Video Hosting
- DRM-ready platform (VdoCipher / Vimeo OTT)

### Hosting
- AWS / Azure

---

## 7. Future Enhancements
- Mobile app
- WhatsApp chat for FAQs
- Community discussion forum
- Affiliate program
- Multi-instructor support
- AI-based recommendations
