# Lokdo Shop

A modern, full-stack e-commerce platform built with Next.js, featuring a sleek UI, product catalog, shopping cart, and user authentication. This project integrates with Wix for backend services and uses a responsive design with Tailwind CSS.

## 🚀 Features

- **Product Catalog**: Browse and search through a curated collection of products
- **Shopping Cart**: Add, remove, and manage items in your cart
- **User Authentication**: Secure login and profile management
- **Product Details**: Detailed product pages with images, reviews, and customization
- **Categories**: Organized product categories for easy navigation
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Search & Filters**: Advanced search and filtering options
- **Order Management**: Track orders and view order history
- **Payment Integration**: Support for multiple payment methods
- **Wix Integration**: Backend services powered by Wix APIs

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS, PostCSS
- **Backend Integration**: Wix SDK (@wix/sdk, @wix/stores)
- **State Management**: Zustand (for cart)
- **Icons & Images**: Next.js Image component
- **Package Manager**: pnpm
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
lokdo-shop/
├── public/                          # Static assets
│   ├── catalog_products.csv         # Product data
│   ├── *.png                        # Images and icons
│   └── ...
├── src/
│   ├── app/                         # Next.js app router
│   │   ├── [slug]/                  # Dynamic product pages
│   │   ├── list/                    # Product listing page
│   │   ├── login/                   # Authentication
│   │   ├── orders/[id]/             # Order details
│   │   ├── profile/                 # User profile
│   │   ├── success/                 # Order success page
│   │   ├── globals.css              # Global styles
│   │   ├── layout.tsx               # Root layout
│   │   ├── page.tsx                 # Home page
│   │   └── ...
│   ├── components/                  # Reusable UI components
│   │   ├── Add.tsx                  # Add to cart button
│   │   ├── CartModal.tsx            # Shopping cart modal
│   │   ├── CategoryList.tsx         # Product categories
│   │   ├── Filter.tsx               # Product filters
│   │   ├── Navbar.tsx               # Navigation bar
│   │   ├── ProductList.tsx          # Product grid/list
│   │   ├── SearchBar.tsx            # Search functionality
│   │   └── ...
│   ├── context/                     # React context providers
│   │   └── wixContext.tsx           # Wix client context
│   ├── hooks/                       # Custom React hooks
│   │   ├── useCartStore.ts          # Cart state management
│   │   └── useWixClient.tsx         # Wix client hook
│   └── lib/                         # Utility libraries
│       ├── actions.ts               # Server actions
│       ├── wixClientServer.ts       # Wix server client
│       └── ...
├── .env.local                       # Environment variables
├── next.config.mjs                  # Next.js configuration
├── tailwind.config.ts               # Tailwind CSS config
├── tsconfig.json                    # TypeScript config
├── package.json                     # Dependencies and scripts
└── README.md                        # This file
```

## 🏁 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- Wix account with API access

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/sisovin/lokdo-shop.git
   cd lokdo-shop
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory and add your Wix API credentials:

   ```env
   WIX_API_KEY=your_wix_api_key
   NEXT_PUBLIC_WIX_CLIENT_ID=your_wix_client_id
   FEATURED_PRODUCTS_FEATURED_CATEGORY_ID=your_featured_category_id
   FEATURED_PRODUCTS_NEW_CATEGORY_ID=your_new_category_id
   ```

4. **Add product data**

   Place your product CSV file in `public/catalog_products.csv` with the following format:
   - _id, name, slug, price, description, image_url, etc.

5. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## 🎨 Customization

### Styling

The project uses Tailwind CSS for styling. Customize colors, fonts, and layouts in `tailwind.config.ts` and component files.

### Adding Products

Products are loaded from `public/catalog_products.csv`. Update this file to add or modify products.

### Wix Integration

The app integrates with Wix for backend services. Configure your Wix site and update the API keys in `.env.local`.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- Self-hosted with Docker

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- GitHub: [https://github.com/yourusername/lokdo-shop](https://github.com/yourusername/lokdo-shop)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Wix](https://wix.com/) - Backend services
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Vercel](https://vercel.com/) - Deployment platform

---

Made with ❤️ by [Your Name]

