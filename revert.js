const fs = require('fs');

function replaceAll(file, changes) {
  let content = fs.readFileSync(file, 'utf8');
  for (const [from, to] of changes) {
    content = content.replace(from, to);
  }
  fs.writeFileSync(file, content);
}

// globals.css
replaceAll('src/app/globals.css', [
  ['@theme inline {', '@theme {'],
  ['padding: 0.875rem 2rem;', 'padding: 0.75rem 1.75rem;'],
  ['padding: 0.875rem 2rem;', 'padding: 0.75rem 1.75rem;'],
  [`/* ─── Typography Spacing ─── */
h1, h2, h3 {
  letter-spacing: -0.02em;
}

`, '']
]);

// PartnerLogos.tsx
replaceAll('src/components/home/PartnerLogos.tsx', [
  ['gap-8 mb-20', 'gap-6 mb-16'],
  ['p-9 md:p-10', 'p-8'],
  ['justify-between mb-5', 'justify-between mb-4'],
  ['text-center mb-10', 'text-center mb-8'],
  ['px-7 py-3.5', 'px-6 py-3'],
  ['px-4 py-1.5 text-sm', 'px-3 py-1 text-xs']
]);

// Footer.tsx
replaceAll('src/components/layout/Footer.tsx', [
  ['py-24 md:py-32', 'py-20'],
  ['gap-16 lg:gap-24', 'gap-14'],
  ['space-y-4 text-sm', 'space-y-2.5 text-sm'],
  ['ul className="space-y-4"', 'ul className="space-y-2.5"'],
  ['py-10 flex flex-col md:flex-row justify-between items-center gap-6', 'py-8 flex flex-col md:flex-row justify-between items-center gap-4']
]);

// Navbar.tsx
replaceAll('src/components/layout/Navbar.tsx', [
  ['gap-2', 'gap-1'],
  ['px-6 py-3', 'px-4 py-2'],
  ['w-56 py-3', 'w-56 py-2'],
  ['px-6 py-4', 'px-4 py-3'],
  ['gap-4', 'gap-3']
]);

// MobileMenu.tsx
replaceAll('src/components/layout/MobileMenu.tsx', [
  ['p-8 pt-24', 'p-6 pt-20'],
  ['space-y-2', 'space-y-1'],
  ['px-6 py-4', 'px-4 py-3'],
  ['space-y-1 border-l', 'space-y-0.5 border-l'],
  ['px-6 py-3.5', 'px-3 py-2.5'],
  ['mt-10 pt-8', 'mt-8 pt-6']
]);

// HeroSection.tsx
replaceAll('src/components/home/HeroSection.tsx', [
  ['py-28 md:py-36', 'py-20'],
  ['mb-10', 'mb-8'],
  ['mb-8', 'mb-6'],
  ['mb-12', 'mb-10'],
  ['mb-20', 'mb-16'],
  ['gap-5 sm:gap-8', 'gap-4 sm:gap-6'],
  ['p-5 md:p-6', 'p-4'],
  ['mb-3', 'mb-2'],
  ['mt-2', 'mt-1']
]);

// SolutionPreview.tsx
replaceAll('src/components/home/SolutionPreview.tsx', [
  ['p-8', 'p-6'],
  ['mb-5', 'mb-4'],
  ['mb-2', 'mb-1'],
  ['mb-4', 'mb-3'],
  ['mb-6', 'mb-4']
]);

// ProductHighlight.tsx
replaceAll('src/components/home/ProductHighlight.tsx', [
  ['space-y-4 mb-10', 'space-y-3 mb-8'],
  ['gap-4', 'gap-3'],
  ['gap-3 mb-10', 'gap-2 mb-8'],
  ['gap-5 mt-8', 'gap-4 mt-6'],
  ['p-4', 'p-3'],
  ['mt-2', 'mt-1']
]);

// CTABanner.tsx
replaceAll('src/components/shared/CTABanner.tsx', [
  ['p-14 md:p-20', 'p-12 md:p-16'],
  ['mb-6', 'mb-4'],
  ['mb-10', 'mb-8'],
  ['px-8 py-3.5', 'px-8 py-3']
]);

// ContactPage.tsx
replaceAll('src/app/support/contact/ContactPage.tsx', [
  ['py-3.5', 'py-3'],
  ['py-24 md:py-32', 'py-16'],
  ['pb-24', 'pb-20'],
  ['gap-10', 'gap-8'],
  ['space-y-7', 'space-y-6'],
  ['gap-5', 'gap-4'],
  ['space-y-8', 'space-y-6'],
  ['mb-5', 'mb-4'],
  ['space-y-5', 'space-y-4'],
  ['space-y-4 text-sm text-nk-gray-500', 'space-y-3 text-sm text-nk-gray-500']
]);

// ProductsPage.tsx
replaceAll('src/app/products/ProductsPage.tsx', [
  ['p-7 md:p-8 mb-10', 'p-6 mb-8'],
  ['gap-3 mb-5', 'gap-3 mb-4'],
  ['mb-5', 'mb-4'],
  ['mb-2.5', 'mb-2'],
  ['px-3.5 py-2', 'px-3 py-1.5'],
  ['gap-5', 'gap-4'],
  ['px-3 py-2.5', 'px-3 py-2'],
  ['gap-2.5', 'gap-2'],
  ['mb-8', 'mb-6']
]);

console.log("Revert complete!");
