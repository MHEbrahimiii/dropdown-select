Advanced Dropdown App

This is a Next.js
 project bootstrapped with create-next-app
 and features an advanced dropdown component with multi-select, search, and virtualized rendering for large datasets.

Getting Started

First, install dependencies and run the development server:

# Install dependencies
npm install
# or
yarn install
# or
pnpm install

# Run development server
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev


Open http://localhost:3000
 with your browser to see the result.

You can start editing the page by modifying app/page.tsx or components/select/DropDown.tsx. The dropdown component auto-updates as you edit the files.

Required Packages

This project uses the following main packages:

React & Next.js: Framework and rendering.

TypeScript: Type safety.

TailwindCSS: Utility-first styling.

@headlessui/react: Accessible unstyled UI components (Listbox).

lucide-react: Icons for dropdown and check marks.

@tanstack/react-virtual: Virtualized list for high-performance rendering.

You can install them manually if needed:

npm install next react react-dom typescript tailwindcss @headlessui/react lucide-react @tanstack/react-virtual
# or using yarn
yarn add next react react-dom typescript tailwindcss @headlessui/react lucide-react @tanstack/react-virtual

Features

Multi-Select: Select multiple items at once.

Searchable Dropdown: Filter items as you type.

Select / Deselect All: Quickly select or clear all visible items.

Virtualized List: Efficient rendering for thousands of items.

Accessible: Built using Headless UI
 for accessibility.

Custom Styling: TailwindCSS and CSS variables for easy theming.

Learn More

To learn more about the libraries used in this project, check out the following resources:

Next.js Documentation

TailwindCSS Documentation

Headless UI

TanStack Virtual

Deploy on Vercel

The easiest way to deploy your Next.js app is to use the Vercel Platform
.

Check out Next.js deployment documentation
 for more details.