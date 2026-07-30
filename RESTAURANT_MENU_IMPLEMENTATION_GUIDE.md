# Restaurant Menu Implementation Guide

This document outlines all the required components and unified implementations for creating restaurant menus using the MenuAR system.

## Table of Contents
1. [Database Setup](#database-setup)
2. [API Integration](#api-integration)
3. [Analytics Tracking](#analytics-tracking)
4. [Frontend Implementation](#frontend-implementation)
5. [Configuration](#configuration)
6. [Data Structure](#data-structure)
7. [Required Attributes](#required-attributes)
8. [Best Practices](#best-practices)

---

## Database Setup

### Required Models

#### Restaurant
```typescript
{
  id: string (cuid)
  name: string
  slug: string (unique)
  description?: string
  logoUrl?: string
  theme?: Theme
  categories: Category[]
  moods: Mood[]
  pairings: Pairing[]
  createdAt: DateTime
  updatedAt: DateTime
}
```

#### Category
```typescript
{
  id: number (autoincrement)
  restaurantId: string
  parentId?: number
  name: string
  emoji?: string
  displayOrder: number
  dishes: Dish[]
  createdAt: DateTime
  updatedAt: DateTime
}
```

#### Dish
```typescript
{
  id: number (autoincrement)
  categoryId: number
  name: string
  description?: string
  price: Decimal
  sizeVariant?: string
  emoji?: string
  imageUrl?: string
  modelUrl?: string (for 3D/AR)
  displayOrder: number
  createdAt: DateTime
  updatedAt: DateTime
}
```

#### Theme
```typescript
{
  id: string
  restaurantId: string (unique)
  primaryColor: string
  secondaryColor: string
  backgroundColor: string
  textColor: string
  fontFamily: string
  borderRadius: number
}
```

#### Mood
```typescript
{
  id: number
  restaurantId: string
  name: string
  emoji?: string
  description?: string
  dishIds: number[]
}
```

#### Pairing
```typescript
{
  id: number
  restaurantId: string
  name: string
  description?: string
  dishIds: number[]
}
```

---

## API Integration

### Base API Endpoints

#### Get Restaurant Menu
```
GET /api/menu/[restaurantId]
```

Returns complete menu data including:
- Restaurant info and theme
- Categories with dishes
- Moods and pairings
- Display order configuration

#### Create Restaurant
```
POST /api/restaurants
```

Required fields:
- `name`: string
- `slug`: string (unique)
- `description`: string (optional)
- `logoUrl`: string (optional)

#### Update Restaurant
```
PATCH /api/restaurants/[id]
```

#### Delete Restaurant
```
DELETE /api/restaurants/[id]
```

### tRPC Procedures

#### Restaurant Router
- `restaurant.getAll` - Get all restaurants
- `restaurant.getBySlug` - Get restaurant by slug

#### Menu Router
- `menu.getByRestaurantId` - Get complete menu by restaurant ID
- `menu.getCategoriesByRestaurant` - Get categories with dishes
- `menu.createCategory` - Create new category
- `menu.updateCategory` - Update category
- `menu.deleteCategory` - Delete category
- `menu.createDish` - Create new dish
- `menu.updateDish` - Update dish
- `menu.deleteDish` - Delete dish

#### Analytics Router
- `analytics.trackMenuView` - Track menu scan
- `analytics.updateMenuViewDuration` - Track time on menu
- `analytics.trackDishView` - Track dish interaction
- `analytics.trackCategoryView` - Track category view
- `analytics.getRestaurantAnalytics` - Get analytics data
- `analytics.getPopularItems` - Get top viewed dishes
- `analytics.getLeastInteractedItems` - Get least viewed dishes
- `analytics.getCategoryPerformance` - Get category rankings
- `analytics.getPeakTimes` - Get peak viewing hours

---

## Analytics Tracking

### Required Script Inclusion

Add this to every restaurant menu page:

```html
<script>
  window.RESTAURANT_ID = 'your-restaurant-id';
</script>
<script src="/analytics-tracker.js"></script>
```

### Required Data Attributes

#### For Dish Elements
```html
<div 
  data-dish-id="123"
  data-dish-name="Spicy Pizza"
  data-category-id="5"
  data-category-name="Main Course"
  data-added-to-cart="false"
>
  <!-- Dish content -->
</div>
```

#### For Category Elements
```html
<div 
  data-category-id="5"
  data-category-name="Main Course"
>
  <!-- Category content -->
</div>
```

#### For Cart Additions
```html
<button 
  data-dish-id="123"
  data-dish-name="Spicy Pizza"
  data-category-id="5"
  data-category-name="Main Course"
  data-added-to-cart="true"
>
  Add to Cart
</button>
```

### Automatic Tracking

The analytics tracker automatically:
- Tracks menu views on page load
- Tracks time spent on menu
- Tracks dish clicks when elements with `data-dish-id` are clicked
- Tracks category views when elements with `data-category-id` are clicked
- Tracks cart additions when `data-added-to-cart="true"`
- Sends data when user leaves the page

### Manual Tracking (Optional)

```javascript
// Track dish view manually
window.MenuARAnalytics.trackDishView(
  dishId, 
  dishName, 
  categoryId, 
  categoryName, 
  addedToCart
);

// Track category view manually
window.MenuARAnalytics.trackCategoryView(
  categoryId, 
  categoryName
);

// Get session ID
const sessionId = window.MenuARAnalytics.getSessionId();
```

---

## Frontend Implementation

### Required Components

#### 1. Menu Display Page
- Load restaurant data via API
- Apply theme colors and styling
- Display categories in order
- Show dishes within categories
- Include mood filters (optional)
- Show pairings suggestions (optional)

#### 2. Category Navigation
- Display category list with emojis
- Allow filtering by category
- Show category view counts (optional)

#### 3. Dish Cards
- Display dish name, description, price
- Show dish image or 3D model
- Include emoji if available
- Show size variants if applicable
- Add to cart button (if cart enabled)

#### 4. Theme Application
Apply restaurant theme:
```css
:root {
  --primary-color: {theme.primaryColor};
  --secondary-color: {theme.secondaryColor};
  --background-color: {theme.backgroundColor};
  --text-color: {theme.textColor};
  --font-family: {theme.fontFamily};
  --border-radius: {theme.borderRadius}px;
}
```

---

## Configuration

### Environment Variables

Required in `.env`:
```env
DATABASE_URL=your-database-url
DIRECT_URL=your-direct-database-url
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
```

### Restaurant Configuration

When creating a restaurant, configure:
1. **Basic Info**: Name, slug, description, logo
2. **Theme**: Colors, fonts, styling
3. **Categories**: Menu structure with display order
4. **Dishes**: Items with prices, images, descriptions
5. **Moods**: Optional mood-based groupings
6. **Pairings**: Optional dish pairings

### Display Order

Categories and dishes support `displayOrder` field:
- Lower numbers appear first
- Default is 0
- Use for custom ordering

---

## Data Structure

### Complete Menu Response

```typescript
{
  restaurant: {
    id: string
    name: string
    description: string
    logoUrl: string
    theme: Theme
  }
  categories: Category[]
  moods: Mood[]
  pairings: Pairing[]
}
```

### Category with Dishes

```typescript
{
  id: number
  name: string
  emoji?: string
  displayOrder: number
  dishes: Dish[]
  children?: Category[]
}
```

### Dish

```typescript
{
  id: number
  name: string
  description?: string
  price: number
  sizeVariant?: string
  emoji?: string
  imageUrl?: string
  modelUrl?: string
  displayOrder: number
}
```

---

## Required Attributes Summary

### For Analytics Tracking
- `data-dish-id` - Dish ID (number)
- `data-dish-name` - Dish name (string)
- `data-category-id` - Category ID (number)
- `data-category-name` - Category name (string)
- `data-added-to-cart` - Boolean for cart tracking

### For Theme Application
- `--primary-color` - Main brand color
- `--secondary-color` - Accent color
- `--background-color` - Page background
- `--text-color` - Text color
- `--font-family` - Font family
- `--border-radius` - Border radius in pixels

---

## Best Practices

### 1. Restaurant Setup
- Use unique, URL-friendly slugs
- Upload high-quality logo images
- Configure theme colors for brand consistency
- Set up clear category structure

### 2. Menu Organization
- Use logical category groupings
- Set appropriate display orders
- Add descriptive dish names
- Include appetizing descriptions
- Use high-quality dish images
- Add 3D models for premium items

### 3. Analytics Implementation
- Add tracking script to all menu pages
- Use consistent data attributes
- Test cart tracking if enabled
- Monitor analytics dashboard regularly

### 4. Performance
- Optimize image sizes
- Lazy load 3D models
- Use CDN for static assets
- Implement caching strategies

### 5. User Experience
- Make menu mobile-responsive
- Ensure fast load times
- Provide clear navigation
- Include search functionality
- Show prices prominently

### 6. SEO
- Use descriptive restaurant names
- Add meta descriptions
- Include alt text for images
- Use semantic HTML structure

---

## Implementation Checklist

### Database Setup
- [ ] Create restaurant record
- [ ] Configure theme
- [ ] Set up categories
- [ ] Add dishes with images
- [ ] Configure display orders
- [ ] Add moods (optional)
- [ ] Add pairings (optional)

### Frontend Integration
- [ ] Include analytics tracker script
- [ ] Set RESTAURANT_ID
- [ ] Add data attributes to dishes
- [ ] Add data attributes to categories
- [ ] Apply theme CSS variables
- [ ] Test menu display
- [ ] Test analytics tracking

### API Integration
- [ ] Test menu API endpoint
- [ ] Test category CRUD operations
- [ ] Test dish CRUD operations
- [ ] Test analytics endpoints
- [ ] Verify data structure

### Testing
- [ ] Test on mobile devices
- [ ] Test on different browsers
- [ ] Verify analytics tracking
- [ ] Test theme application
- [ ] Performance testing
- [ ] Accessibility testing

---

## Troubleshooting

### Analytics Not Tracking
- Verify `window.RESTAURANT_ID` is set
- Check analytics script is loaded
- Ensure data attributes are present
- Check browser console for errors

### Theme Not Applying
- Verify theme data is loaded
- Check CSS variable names
- Ensure CSS is properly scoped
- Test in different browsers

### Menu Not Loading
- Verify restaurant ID is correct
- Check API endpoint is accessible
- Verify database connection
- Check for CORS issues

---

## Support

For implementation support:
1. Check this documentation
2. Review API responses
3. Check browser console
4. Verify database records
5. Test with sample data

---

## Version History

- **v1.0** - Initial implementation guide
  - Database schema
  - API endpoints
  - Analytics tracking
  - Frontend integration
