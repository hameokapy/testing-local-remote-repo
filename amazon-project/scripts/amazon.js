// const products = [
//     {
//         image: "images/products/athletic-cotton-socks-6-pairs.jpg",
//         name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
//         rating: {
//             stars: 4.5,
//             count: 87
//         },
//         priceCents: 1099
//     },
//     {
//         image: "images/products/intermediate-composite-basketball.jpg",
//         name: "Intermediate Size Basketball",
//         rating: {
//             stars: 4.0,
//             count: 127
//         },
//         priceCents: 2095
//     },
//     {
//         image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
//         name: "Adults Plain Cotton T-Shirt - 2 Pack",
//         rating: {
//             stars: 4.5,
//             count: 56
//         },
//         priceCents: 799
//     }
// ];

import {cart} from '../data/cart.js';
// module chỉ work nếu bật live server, còn double click amazon.html để browser popup thì ko đc
// import {cart as myCart} from '../data/cart.js'; //rename cart thành myCart: 1st benefit
//2nd benefit: not need to worry about order of script file in amazon.html
import {products} from '../data/products.js';

let productsHTML = "";
products.forEach((product) => {
    productsHTML += `
        <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents / 100).toFixed(2)}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>
    `;
});
document.querySelector('.js-products-grid').innerHTML = productsHTML;

let messageClock;
document.querySelectorAll('.js-add-to-cart').forEach((button) => {
    button.addEventListener('click', () => {
        const {productId} = button.dataset;
        const productQuantity = Number(document.querySelector(`.js-quantity-selector-${productId}`).value);
        
        let matchingItem;
        cart.forEach((item) => {
            if(productId === item.productId)
                matchingItem = item; //item la object, nen la luu reference
        })
        
        if(matchingItem){
            matchingItem.productQuantity += productQuantity;
        } else {
            cart.push({
                productId,
                productQuantity
            });
        }
        console.log(cart);

        let cartQuantity = 0;
        cart.forEach((item) => {
            cartQuantity += item.productQuantity;
        });
        document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
        
        // cách này để tách biệt logic CSS và JS, chứ ko dùng
        // trực tiếp ntn: document.querySelector(`.js-added-to-cart-${productId}`).style.opacity=1;
        const message = document.querySelector(`.js-added-to-cart-${productId}`);
        message.classList.add('added-to-cart-visible');
        
        clearTimeout(messageClock);
        messageClock = setTimeout(() => message.classList.remove('added-to-cart-visible'), 2000);
    });
});