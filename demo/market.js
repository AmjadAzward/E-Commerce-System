const products = [
  ['Mango', 'Fruit', 250, 'each'],
  ['Carrot', 'Vegetables', 180, '500 g'],
  ['Cheese', 'Dairy', 750, '200 g'],
  ['Banana', 'Fruit', 160, '500 g'],
  ['Beetroot', 'Vegetables', 140, '500 g'],
  ['Curd', 'Dairy', 400, 'pot']
]
const quantities = JSON.parse(sessionStorage.getItem('cart')) || products.map(() => 0)
const cart = document.querySelector('dialog')
const basket = document.querySelector('#basket')
const items = document.querySelector('#items')
const checkout = document.querySelector('#checkout')

function browse(category) {
  document.querySelector('nav').innerHTML = ['All','Fruit','Vegetables','Dairy']
    .map(name => `<button aria-pressed="${name === category}" onclick="browse('${name}')">${name}</button>`).join('')
  document.querySelector('main').innerHTML = products.map(([name, group, price, unit], i) =>
    category === 'All' || group === category ?
      `<article><img src="${name.toLowerCase()}.jpeg" alt="">
       <h3>${name}</h3><footer>Rs. ${price} / ${unit}
       <button aria-label="Add ${name}" onclick="change(${i},1)">+ Add</button></footer></article>` : ''
  ).join('')
}

function updateCart() {
  sessionStorage.setItem('cart', JSON.stringify(quantities))
  const count = quantities.reduce((a,b) => a+b, 0)
  basket.textContent = `Cart (${count})`
  let total = 0
  items.innerHTML = products.map(([name, , price], i) => {
    const qty = quantities[i]
    if (!qty) return ''
    total += price * qty
    return `<strong>${name} × ${qty}
      <button aria-label="Remove one ${name}" onclick="change(${i},-1)">−</button>
      <button aria-label="Add one ${name}" onclick="change(${i},1)">+</button></strong>`
  }).join('') + (count ? `<h3>Total Rs. ${total}</h3>` : '<p>Your cart is empty.</p>')
  checkout.hidden = !count
}

function change(i, delta) {
  quantities[i] += delta
  updateCart()
}

basket.onclick = () => {
  updateCart()
  cart.showModal()
}
checkout.onclick = () => {
  quantities.fill(0)
  updateCart()
  items.innerHTML = '<p>Demo complete. No order was sent or payment taken.</p>'
}
updateCart()
browse(new URLSearchParams(location.search).get('category') || 'All')
