const fs = require('fs');
let content = fs.readFileSync('src/app/globals.css', 'utf8');
content = content.replace('.glass-card {\n  background: var(--white);\n  border: 1px solid var(--border-subtle);\n  border-radius: var(--radius-lg);\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-base);\n  padding: 1.5rem;\n}', '.glass-card {\n  background: var(--white);\n  border: 1px solid var(--border-subtle);\n  border-radius: var(--radius-lg);\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-base);\n}');
fs.writeFileSync('src/app/globals.css', content);
console.log("Glass card padding reverted!");
