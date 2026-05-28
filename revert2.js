const fs = require('fs');

function replaceAll(file, changes) {
  let content = fs.readFileSync(file, 'utf8');
  for (const [from, to] of changes) {
    content = content.replace(from, to);
  }
  fs.writeFileSync(file, content);
}

// ProductCard.tsx
replaceAll('src/components/products/ProductCard.tsx', [
  ['p-7', 'p-6'],
  ['mb-5 relative', 'mb-4 relative'],
  ['gap-2 mb-3', 'gap-2 mb-2'],
  ['gap-1.5 mb-4', 'gap-1.5 mb-3'],
  ['leading-relaxed mb-5', 'leading-relaxed mb-4'],
  ['space-y-2 mb-5', 'space-y-1.5 mb-4']
]);

// ProductDetailPage.tsx
replaceAll('src/app/products/[id]/ProductDetailPage.tsx', [
  ['gap-1 mb-10', 'gap-1 mb-8'],
  ['justify-between py-5', 'justify-between py-4'],
  ['grid md:grid-cols-3 gap-8', 'grid md:grid-cols-3 gap-6'],
  ['space-y-4', 'space-y-3'],
  ['text-nk-gray-900 mb-10', 'text-nk-gray-900 mb-8'],
  ['grid md:grid-cols-3 gap-8', 'grid md:grid-cols-3 gap-6']
]);

// SolutionDetailPage.tsx
replaceAll('src/app/solutions/[slug]/SolutionDetailPage.tsx', [
  ['py-6 md:py-8', 'py-4'],
  ['py-20 md:py-24', 'py-16 md:py-20'],
  ['gap-12 lg:gap-16', 'gap-12'],
  ['gap-5', 'gap-4'],
  ['mb-10', 'mb-8'],
  ['gap-5', 'gap-4'],
  ['mb-10', 'mb-8'],
  ['gap-8', 'gap-6']
]);

console.log("Revert2 complete!");
