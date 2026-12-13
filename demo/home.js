const modal = document.querySelector('dialog')
const form = document.querySelector('#action')
const input = form.querySelector('input')
const menu = document.querySelector('details')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.open = false
})

function show(title, message, label, submit, placeholder) {
  modal.querySelector('h2').textContent = title
  modal.querySelector('p').textContent = message
  form.hidden = !label
  form.querySelector('button').textContent = label || ''
  input.hidden = !placeholder
  input.disabled = !placeholder
  input.value = ''
  input.placeholder = placeholder || ''
  form.onsubmit = event => {
    event.preventDefault()
    if (placeholder && !input.value.trim()) return
    modal.close()
    submit(input.value.trim())
  }
  modal.showModal()
}

function signIn(name) {
  sessionStorage.setItem('signedIn', name)
  const logout = document.createElement('button')
  logout.textContent = 'Logout'
  logout.onclick = () => {
    sessionStorage.removeItem('signedIn')
    location.reload()
  }
  document.querySelector('#account').replaceChildren(logout)
}

function registerProfile() {
  show('Register', 'Create a demo profile for this tab only. Use a nickname.', 'Register', name => {
    sessionStorage.setItem('profile', name)
    signIn(name)
  }, 'Nickname')
}

document.querySelector('#register').onclick = registerProfile
document.querySelector('#login').onclick = () => {
  const name = sessionStorage.getItem('profile') || 'Guest'
  show('Login', 'This demo uses a temporary profile in this tab.', 'Continue as ' + name, () => signIn(name))
}
document.querySelector('#feedback').onclick = () => {
  const review = sessionStorage.getItem('review')
  show('What Our Customers Say', (review || 'No reviews yet.') + '\nDemo feedback stays in this tab.', 'Save feedback', text => {
    sessionStorage.setItem('review', text)
    show('Feedback saved', text)
  }, 'Your feedback')
}
if (sessionStorage.getItem('signedIn')) signIn(sessionStorage.getItem('signedIn'))
