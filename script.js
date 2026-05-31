const defaultProducts = [
  { name: 'Samsung Galaxy S24 Ultra', series: 'S Series', memory: '256GB', color: 'Black', price: 1450000 },
  { name: 'Samsung Galaxy S23', series: 'S Series', memory: '128GB', color: 'Blue', price: 980000 },
  { name: 'Samsung Galaxy Note 20 Ultra', series: 'Note Series', memory: '512GB', color: 'Silver', price: 870000 },
  { name: 'Samsung Galaxy Z Fold 5', series: 'Fold Series', memory: '1TB', color: 'Black', price: 2150000 },
  { name: 'Samsung Galaxy Z Flip 5', series: 'Flip Series', memory: '256GB', color: 'Gold', price: 1250000 },
  { name: 'Samsung Galaxy A14', series: 'S-compatible stock', memory: '64GB', color: 'Silver', price: 255000 }
];

const products = JSON.parse(localStorage.getItem('lillexProducts') || 'null') || defaultProducts;
const isAdmin = new URLSearchParams(window.location.search).has('admin');
const customerPage = document.getElementById('customerPage');
const adminPage = document.getElementById('adminPage');
const grid = document.getElementById('productGrid');

function toNaira(value) {
  return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(value);
}

function renderProducts() {
  grid.innerHTML = '';
  products.forEach((p) => {
    const item = document.createElement('article');
    item.className = 'product';
    item.innerHTML = `<h4>${p.name}</h4>
      <p>${p.series}</p>
      <p>Memory: ${p.memory}</p>
      <p>Color: ${p.color}</p>
      <strong>${toNaira(p.price)}</strong>`;
    grid.appendChild(item);
  });
  const total = document.getElementById('totalProducts');
  if (total) total.textContent = String(products.length);
}

function switchPage() {
  customerPage.classList.toggle('hidden', isAdmin);
  adminPage.classList.toggle('hidden', !isAdmin);
}

function saveProducts() {
  localStorage.setItem('lillexProducts', JSON.stringify(products));
}

document.getElementById('signInForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Sign in demo successful. Connect backend for real authentication.');
});

document.getElementById('googleLogin')?.addEventListener('click', () => {
  alert('Google login requires backend OAuth credentials and callback endpoint.');
});

document.getElementById('forgotPassword')?.addEventListener('click', (e) => {
  e.preventDefault();
  alert('Forgot password needs backend email reset flow.');
});

document.getElementById('adminLoginForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Admin login form submitted. Validate credentials from SQLite in backend.');
});

document.getElementById('addProductForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  products.push({
    name: formData.get('name'),
    series: formData.get('series'),
    memory: formData.get('memory'),
    color: formData.get('color'),
    price: Number(formData.get('price'))
  });
  saveProducts();
  renderProducts();
  form.reset();
});

switchPage();
renderProducts();
