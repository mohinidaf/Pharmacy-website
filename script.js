
  // Smooth scroll for navigation links
  function scrollToSection(id) {
    const el = document.getElementById(id);
    if(el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Carousel functionality
  const carouselImages = document.getElementById('carousel-images');
  const totalSlides = carouselImages.children.length;
  let currentIndex = 0;

  function updatecarousel() {
    const offset = -currentIndex * 100;
    carouselImages.style.transform = `translateX(${offset}%)`;
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updatecarousel();
  }

  function prevSlide(){
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updatecarousel();
  }

  // Auto slide every 10 seconds
  setInterval(nextSlide, 10000);


  const cart = [];

  function addToCart(productName) {
    cart.push(productName);
    updateCart();
    alert(`${productName} added to cart!`);
  }

  function updateCart() {
    const cartItemsDiv = document.getElementById('cart-items');
    if (cart.length === 0) {
      cartItemsDiv.innerHTML = '<p>Your cart is empty.</p>';
    } else {
      const itemCounts = {};
      cart.forEach(item => {
        itemCounts[item] = (itemCounts[item] || 0) + 1;
      });

      cartItemsDiv.innerHTML = `
        <ul style="list-style: none; padding-left: 0;">
          ${Object.entries(itemCounts).map(([item, count]) => `
            <li style="padding: 8px 0; border-bottom: 1px solid #ddd;">
              ${item} - <strong>${count}</strong>
            </li>`).join('')}
        </ul>
        <button onclick="clearCart()" style="margin-top: 10px; padding: 8px 16px; background-color: #007c91; color: white; border: none; border-radius: 4px; cursor: pointer;">Clear Cart</button>
      `;
    }
  }

  function clearCart() {
    cart.length = 0;
    updateCart();
  }

  function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

