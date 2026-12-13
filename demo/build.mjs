import {readFileSync, writeFileSync, mkdirSync, copyFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const source = '../E-commerce/'
const read = file => readFileSync(source + file, 'utf8')
const write = (name, data) => writeFileSync('public/' + name, data)
mkdirSync('public/uploads', {recursive:true})
for (const name of ['banana','mango','cheese','curd','beetroot','carrot']) {
  const file = 'uploads/' + name + '.jpeg'
  copyFileSync(source + file, 'public/' + file)
}
for (const file of ['fruits.webp','vegetables.jpg','dairy.jpg','home-reference.jpg','home.css','demo.js']) {
  copyFileSync(file, 'public/' + file)
}
copyFileSync(source+'favicon.svg','public/favicon.svg')
const photos = {'Fruits':'fruits.webp','Vegetables':'vegetables.jpg','Dairy Products':'dairy.jpg'}
const pages = ['index','fruits','vegetables','dairy','login','register','checkout','profile','myOrders']
for (const page of pages) {
  let html = read(page+'.html')
    .replace('<head>', '<head>\n    <script src="demo.js"></script>')
    .replace('</head>', '<link rel="stylesheet" href="home.css">\n</head>')
    .replace('<body>', '<body class="page-'+page+'">')
    .replace(/<img src="https:[^"]+" alt="([^"]+)">/g, (_,alt) => '<img src="'+photos[alt]+'" alt="'+alt+'">')
    .replace('href="index.html">Logout', 'href="index.html" data-logout>Logout')
  if (page==='login' || page==='register') {
    const note = page==='login' ? 'Demo login: demo / demo' : 'Demo only. Use fictional details and a test password.'
    html = html.replace('</h2>', '</h2><p class="notice">'+note+'</p>')
  }
  if (page==='checkout') {
    html = html.replace('<form ', '<p class="notice">Demo payment only. No charge will be made.</p><form ')
      .replace(/<input (?![^>]*readonly)/g, '<input readonly ')
  }
  write(page+'.html',html)
  for (const [,file] of html.matchAll(/href="(\w+\.css)"/g)) {
    if (file==='home.css') continue
    write(file,read(file).replace(/url\('https:\/\/img.freepik[^)]+\)/g,'none'))
  }
  for (const [,file] of html.matchAll(/src="(\w+\.js)"/g)) {
    if (file==='demo.js') continue
    const js = read(file)
      .replaceAll('fetch(', 'demoRequest(')
      .replaceAll('localStorage.clear()', 'endSession()')
      .replaceAll('localStorage', 'sessionStorage')
      .replaceAll("getItem('user')", "getItem('username')")
      .replace('sessionStorage.removeItem("username");','endSession();')
      .replace('MyOrders.html','myOrders.html')
      .replace("console.error('No feedback data or empty response');", "Swal.fire('Customer feedback','No reviews yet.','info');")
      .replace("container.innerHTML = '';", "container.textContent = orders.length ? '' : 'No orders yet.';")
      .replace(/for \(let i = 0; i < sessionStorage.length; i\+\+\) \{[^]*?\n                \}/, '')
      .replace("inputPlaceholder: 'Enter your delivery address here...',", "inputValue:'Demo address', inputLabel:'Use a fictional address only.',")
    write(file,js)
  }
}
