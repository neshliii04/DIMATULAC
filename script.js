const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

function filterSelection(c) {
  const items = document.getElementsByClassName("filterDiv");
  for (let el of items) {
    el.classList.remove("show");
    if (c === "all" || el.classList.contains(c)) {
      el.classList.add("show");
    }
  }
}


document.addEventListener("DOMContentLoaded", () => {
  filterSelection("all");
});

let cartItem = {};

function openSignup(e, name, img, price) {
  e.preventDefault();
  cartItem = { name, img, price };
  document.getElementById('signupModal').style.display = 'block';
}

document.getElementById('signupForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('signupModal').style.display = 'none';
  proceedToCart(true);
});

function skipSignup() {
  document.getElementById('signupModal').style.display = 'none';
  proceedToCart(false);
}

function proceedToCart(signedUp) {
 
  const params = new URLSearchParams(cartItem);
  if (signedUp) params.append('welcome', 'true');
  window.location.href = 'page3-cart.html?' + params.toString();
}

const closeModal = document.getElementById('closeModal');
const modal = document.getElementById('loginModal');

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});







