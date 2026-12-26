import { mkdirSync, copyFileSync, cpSync } from 'node:fs'
mkdirSync('dist', { recursive: true })
for (const file of ['index.html', 'rung-1.html', 'rung-2.html', 'rung-3.html', 'rung-4.html', 'rung-5.html', 'styles.css', 'main.js', 'enquiry.js']) {
  copyFileSync(file, 'dist/' + file)
}
cpSync('public', 'dist/public', {
  recursive: true,
  filter: path => !path.split('/').some(name => name.startsWith('.')) &&
    (!path.includes('.') || /\.(?:jpg|jpeg|woff2|css|svg|webp|png|pdf|txt)$/i.test(path))
})
