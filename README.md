# SpicePatrao Website

A modern, responsive e-commerce website for selling premium Indian spices online.

## Features

- 🛒 **Shopping Cart** - Add spices to cart with quantity management
- ❤️ **Wishlist** - Save favorite spices for later
- 🔍 **Search & Filter** - Search by English/Hindi names, filter by category
- 📸 **Image Gallery** - Multiple photos per spice with carousel navigation
- 💰 **Transparent Pricing** - Prices shown per kg and per 100g
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎨 **Modern UI** - Custom dark theme with warm amber accents

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom styles with TailwindCSS
- **JavaScript (Vanilla)** - No frameworks, pure JS for performance
- **TailwindCSS** - Utility-first CSS framework (via CDN)

## Project Structure

```
SpicePatrao Website/
├── index.html          # Main HTML file
├── script.js           # JavaScript functionality
├── styles.css          # Custom CSS styles
├── images/            # Spice product images
└── README.md          # This file
```

## Getting Started

### Local Development

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd "SpicePatrao Website"
   ```

2. Open `index.html` in your web browser, or use a local server:
   ```bash
   # Using Python
   python3 -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   ```

3. Navigate to `http://localhost:8000` in your browser

### Features Overview

- **Product Catalog**: Browse 20+ premium Indian spices
- **Bilingual Support**: English and Hindi names for all spices
- **Category Filters**: Filter by Whole Spices, Powdered, Blends, or view All
- **Cart Management**: Add items, adjust quantities, remove items
- **Wishlist**: Save favorites and move them to cart when ready
- **Order Flow**: Demo checkout experience (ready for payment integration)

## Spice Categories

- **Whole Spices**: Cumin, Mustard, Fenugreek, Black Pepper, Cloves, Cardamom, Cinnamon, Bay Leaf, and more
- **Powdered Spices**: Turmeric, Red Chilli, Kashmiri Chilli, Coriander, Asafoetida, Dry Ginger
- **Blends**: Garam Masala, Chole Masala, Sambar Masala, Pav Bhaji Masala, Chaat Masala

## Customization

### Adding New Spices

Edit `script.js` and add a new object to the `spices` array:

```javascript
{
  id: "spice-id",
  nameEn: "English Name",
  nameHi: "हिंदी नाम",
  pricePerKg: 500,
  category: "whole", // or "powder" or "blend"
  heat: "mild", // or "medium" or "hot" or "none"
  bestseller: false, // optional
  images: ["path/to/image1.png", "path/to/image2.png"]
}
```

### Styling

- Main styles: `styles.css`
- TailwindCSS classes: Used throughout `index.html`
- Color scheme: Custom dark theme with amber/orange accents

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Payment gateway integration
- [ ] User authentication
- [ ] Order tracking
- [ ] Product reviews and ratings
- [ ] Admin dashboard
- [ ] Backend API integration
- [ ] Database for product management

## License

This project is open source and available for personal and commercial use.

## Contact

For questions or suggestions, please open an issue on GitHub.

---

**SpicePatrao** - Handpicked Indian Masalas 🧡

