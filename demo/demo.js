// Browser-only data for the original storefront. No requests go to PHP.
const catalog = {
  'fruits.php': [['Mango',250,1],['Banana',160,2]],
  'vegetables.php': [['Carrot',180,3],['Beetroot',140,4]],
  'dairy.php': [['Cheese',750,5],['Curd',400,6]]
}
const readDemo = key => JSON.parse(sessionStorage.getItem(key) || '[]')
const saveDemo = (key,value) => sessionStorage.setItem(key,JSON.stringify(value))
function endSession() {
  for (const key of ['username','role','isLoggedIn','customerId','cart','totalAmount','deliveryAddress']) sessionStorage.removeItem(key)
}
async function digest(value) {
  const hash = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))
  return Array.from(new Uint8Array(hash)).join('-')
}
function escapeText(text) {
  const span = document.createElement('span')
  span.textContent = text
  return span.innerHTML
}
async function demoRequest(url, {body} = {}) {
  const route = url.split('?')[0]
  const reply = Response.json.bind(Response)
  const fail = message => reply({success:false,message})
  const ok = message => reply({success:true,message})
  const users = readDemo('profiles')
  const user = users.find(u => u.username === sessionStorage.username)
  const orders = readDemo('orders')
  const reviews = readDemo('reviews')
  if (catalog[route]) {
    return reply(catalog[route].map(([PRODUCT_NAME,PRICE,ID]) => ({
      PRODUCT_NAME, PRICE, ID, STOCK_QUANTITY:20, PRODUCT_IMAGE:PRODUCT_NAME.toLowerCase()+'.jpeg'
    })))
  }
  switch (route) {
    case 'register.php': {
      const username = body.get('username').trim()
      if (!username || users.some(u=>u.username===username)) return fail('Choose another username.')
      users.push({id:users.length+1,username,full_name:body.get('full-name'),email:body.get('email'),
        contact:body.get('contact'),hash:await digest(body.get('password'))})
      saveDemo('profiles',users)
      return ok('Demo profile created in this tab.')
    }
    case 'login.php': {
      const account = users.find(u=>u.username===body.get('username').trim())
      if (!account || account.hash!==await digest(body.get('password'))) return fail('Check your demo username and password.')
      endSession()
      return reply({success:true,username:account.username,role:'customer',message:'Welcome to UrbanFood'})
    }
    case 'fetch_feedback.php': return reply(reviews)
  }
  if (!user) return fail('Please sign in first.')
  switch (route) {
    case 'get_customer_ids.php': return reply({status:'success',customer_id:user.id})
    case 'profile.php': return reply({success:true,data:{...user,password:''}})
    case 'update_profile.php': {
      const {full_name,email,contact,username,password} = JSON.parse(body)
      if (!username.trim() || users.some(u=>u!==user && u.username===username)) return fail('Choose another username.')
      Object.assign(user,{full_name,email,contact,username})
      if (password) user.hash=await digest(password)
      saveDemo('profiles',users)
      return ok('Demo profile updated.')
    }
    case 'place_order.php': {
      const cart = readDemo('cart')
      if (!cart.length) return fail('Empty cart')
      const order = {ORDER_ID:orders.length+1,CUSTOMER_ID:user.id,ORDER_DATE:new Date(),
        TOTAL_AMOUNT:cart.reduce((sum,i)=>sum+i.quantity*i.price,0).toFixed(2),
        STATUS:'Your order will be shipped on '+new Date().toLocaleDateString()+' (demo)'}
      for (const item of cart) orders.push({...order,PRODUCT_ID:Number(item.id),QUANTITY:Number(item.quantity)})
      saveDemo('orders',orders)
      return reply({status:'success'})
    }
    case 'MyOrders.php': return reply(orders.filter(o=>o.CUSTOMER_ID===user.id))
    case 'CustomerOrder.php':
      for (const item of orders) {
        if(item.CUSTOMER_ID===user.id && item.ORDER_ID===Number(body.get('orderId'))) item.STATUS='Received'
      }
      saveDemo('orders',orders)
      return reply({statusUpdated:true})
    case 'save_feedback.php':
      reviews.push({orderId:Number(body.get('orderId')),feedback:escapeText(body.get('feedback')),feedbackDate:new Date().toLocaleDateString()})
      saveDemo('reviews',reviews)
      return ok('Feedback saved.')
    default: throw Error('Unsupported demo route '+route)
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  document.querySelector('[data-logout]')?.addEventListener('click',endSession)
  if (document.querySelector('#login-form') || document.querySelector('#register-form')) {
    if (!sessionStorage.profiles) saveDemo('profiles',[{id:1,username:'demo',hash:await digest('demo'),
      full_name:'Demo Customer',contact:'0000000000',email:'demo@example.com'}])
  }
  if (document.querySelector('#placeOrderBtn')) {
    document.querySelector('#card-name').value='Demo Customer'
    document.querySelector('#card-number').value='0000000000000000'
    document.querySelector('#expiry-date').value='2030-12'
    document.querySelector('#cvv').value='000'
  }
})
