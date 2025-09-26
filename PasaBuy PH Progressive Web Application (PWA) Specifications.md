# PasaBuy PH Progressive Web Application (PWA) Specifications

## 1. Application Overview
*   **Application Name:** PasaBuy PH
*   **Subtitle:** A Peer-to-Peer Marketplace for Local & International Shopping
*   **Tagline:** "Anything. Anywhere. By Anyone."
*   **Core Concept:** Connects Pasabuy-er (requesters) and Shop-er (fulfillers) for local errands and international shopping. Shop-er can post upcoming trips to receive requests.

## 2. User Roles
*   **Pasabuy-er:** Posts item requests (local/international), browses upcoming trips, confirms delivery.
*   **Shop-er:** Fulfills requests (local/international), posts upcoming trips, earns rewards/tips.

## 3. Key Features (MVP)

### 3.1. User Accounts
*   Sign-up/Login (email, mobile, social auth)
*   Verified identity & user profile
*   Guest user can browse in read-only mode
*   Role toggle: Shop-er / Pasabuy-er / Both
*   Ratings & reviews (basic)

### 3.2. Posting Requests (Pasabuy-er)
*   Title, item description, photo, estimated price, remarks
*   Choose between Local (with store/pickup info) or International (with country/city tag)
*   Delivery method: Meet-up or courier
*   Deadline for needed item
*   Optional tip or budget add-on
*   Commission or Reward

### 3.3. Posting Trips (Shop-er)
*   Destination, travel dates, available luggage space, trip visibility (public/friends only)
*   Notifications when matching requests are posted

### 3.4. Offers & Communication
*   Shop-er browse open requests and submit offers (proposed fee/tip, delivery ETA)
*   Pasabuy-er can accept, decline, or message
*   In-app chat for negotiation and updates

### 3.5. Real-Time Notifications
*   New offers, trip matches, status updates
*   Delivery and pickup reminders

### 3.6. Order Tracking (Manual Status Updates)
*   New, Matched, Confirmed, Item Bought, Back in PH, Ready for Delivery, Delivered, Closed

### 3.7. Trust & Safety (Basic)
*   Verified IDs
*   Admin support for disputes
*   Ratings, reports, and user reliability scores

### 3.8. Interface Requirements
*   Clean, user-friendly input forms with validation
*   Display a feed of posted requests and upcoming trips
*   Simple design with clear hierarchy
*   Visual emphasis on "Post Request" and "Post Trip" actions

## 4. Non-Functional Requirements
*   **Technology-Agnostic:** Works with any modern frontend/backend stack.
*   **Modular Architecture:** Each feature as a self-contained module.
*   **Performance Optimized:** Fast load times, efficient caching, minimal latency.
*   **Mobile-Responsive:** Adapts seamlessly to mobile, tablet, and desktop screens.
*   **PWA Features:** Offline support, installability, app-like behavior.
*   **Future-Ready:** Structured for easy future enhancements.
*   No persistent backend storage required at this stage (optional enhancement).

## 5. Acceptance Criteria
*   Form validations are enforced.
*   Submissions trigger a visible confirmation.
*   Layout is mobile-friendly and functional across modern browsers.
*   Code is organized and clean for easy handoff or iteration.

## 6. Future Enhancements (Not for MVP)
*   Mobile App (iOS and Android)
*   Payment/Escrow integration
*   GPS tracking of orders
*   Smart Matching between trip posts and item requests
*   AI recommendations
*   Group Buying options
*   Loyalty Program
*   Smart Luggage Estimator
*   Automated Pick-Up Lockers
*   Advanced Monetization Model (commission, premium memberships, boosting)
*   Location-based notifications for Shop-er
*   Group delivery tracking
*   Dispute resolution center
*   Referral rewards
*   Seller View additional features (Inventory Management, Professional Seller Profile, GPS-Powered Shopping & Delivery Planner, Order dashboard, in-app messaging)
*   Buyer View additional features (Seamless Item Requests, Trust & Transparency, Smart Delivery Tracking, In-app chat, Review & feedback system, Secure escrow payments, Notifications for order status, special pasabuy runs, and promos)

