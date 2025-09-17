const products = [
  { id: 1, productName: "Men's Denim Jacket", price: 45.99, category: "Men", image: "https://img.kwcdn.com/thumbnail/s/ab9665795356bcb61e7c0b273ef89143_9c6127d16b16.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 2, productName: "Women's Floral Dress", price: 39.99, category: "Women", image: "https://img.kwcdn.com/thumbnail/s/776cae6be416d83c93f2b0db2c7f60d4_1d5abdd71eb6.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 3, productName: "Children's Hoodie", price: 25.50, category: "Children", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4pSUJd-Iu4EeyDMji808KWMfK8aXLXJGkwA&s" },
  { id: 4, productName: "Men's Slim Fit T-Shirt", price: 19.99, category: "Men", image: "https://img.kwcdn.com/garner-api/transfer/2023-7-18/fad19b8e005e6095959f48d16fe9f4ac.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 5, productName: "Women's High-Waisted Jeans", price: 49.00, category: "Women", image: "https://img.kwcdn.com/thumbnail/s/776cae6be416d83c93f2b0db2c7f60d4_1d5abdd71eb6.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 6, productName: "Boy's Cargo Shorts", price: 22.00, category: "Children", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4pSUJd-Iu4EeyDMji808KWMfK8aXLXJGkwA&s" },
  { id: 7, productName: "Men's Chinos", price: 30.75, category: "Men", image: "https://img.kwcdn.com/thumbnail/s/de61044fb0301029fd6a4b7a926f7f85_a455c404b678.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 8, productName: "Girl's Summer Dress", price: 27.30, category: "Children", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4pSUJd-Iu4EeyDMji808KWMfK8aXLXJGkwA&s" },
  { id: 9, productName: "Women's Workout Leggings", price: 35.99, category: "Women", image: "https://img.kwcdn.com/thumbnail/s/776cae6be416d83c93f2b0db2c7f60d4_1d5abdd71eb6.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 10, productName: "Men's Formal Shirt", price: 28.60, category: "Men", image: "https://img.kwcdn.com/thumbnail/s/ab9665795356bcb61e7c0b273ef89143_9c6127d16b16.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 11, productName: "Women's Blazer", price: 55.00, category: "Women", image: "https://img.kwcdn.com/thumbnail/s/776cae6be416d83c93f2b0db2c7f60d4_1d5abdd71eb6.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 12, productName: "Children's Pajama Set", price: 18.99, category: "Children", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4pSUJd-Iu4EeyDMji808KWMfK8aXLXJGkwA&s" },
  { id: 13, productName: "Men's Hoodie", price: 40.00, category: "Men", image: "https://img.kwcdn.com/garner-api/transfer/2023-7-18/fad19b8e005e6095959f48d16fe9f4ac.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 14, productName: "Women's Knit Sweater", price: 38.45, category: "Women", image: "https://img.kwcdn.com/thumbnail/s/776cae6be416d83c93f2b0db2c7f60d4_1d5abdd71eb6.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 15, productName: "Boy's Graphic Tee", price: 15.00, category: "Children", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4pSUJd-Iu4EeyDMji808KWMfK8aXLXJGkwA&s" },
  { id: 16, productName: "Men's Track Pants", price: 34.95, category: "Men", image: "https://img.kwcdn.com/garner-api/transfer/2023-7-18/fad19b8e005e6095959f48d16fe9f4ac.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 17, productName: "Women's Maxi Skirt", price: 29.99, category: "Women", image: "https://img.kwcdn.com/thumbnail/s/776cae6be416d83c93f2b0db2c7f60d4_1d5abdd71eb6.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 18, productName: "Children's Raincoat", price: 26.49, category: "Children", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4pSUJd-Iu4EeyDMji808KWMfK8aXLXJGkwA&s" },
  { id: 19, productName: "Men's Leather Jacket", price: 79.95, category: "Men", image: "https://img.kwcdn.com/thumbnail/s/ab9665795356bcb61e7c0b273ef89143_9c6127d16b16.jpg?imageView2/2/w/110/q/70/format/webp" },
  { id: 20, productName: "Girl's Denim Jacket", price: 33.60, category: "Children", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4pSUJd-Iu4EeyDMji808KWMfK8aXLXJGkwA&s" }
];

  let arrayProduct = [];
  const containerEl = document.getElementById("container");
  const slidEl = document.getElementById("slid");
  const cartNumEl = document.querySelector(".cartNum");
  const cartEl = document.getElementById("cart");
  products.forEach((ele, index) => {
    containerEl.innerHTML += `
    <div class ="tain">
    <img style="width: 15vw;" src="${ele.image}" alt="${ele.productName}">
    <h5>${ele.category}</h5>
    <h6>$${ele.price}</h6>
    <button onclick="display(${index})">Add to cart</button><br>
    </div>
    `;
  });

  const btnEl = document.getElementById("btn")

  function display(index) {
    let cartValue = products[index];
    arrayProduct.push(cartValue);
    cartNumEl.textContent = arrayProduct.length;
  };

  const toggleNum = (index) => {
    slidEl.innerHTML = ""
    arrayProduct.forEach((ele, index) => {
      slidEl.innerHTML += `
      <div class ="tain">
      <img style="width: 10vw;" src="${ele.image}" alt="${ele.productName}">
      <h3>${ele.category}</h3>
      <h6>${ele.price}</h6>
      <button onclick="deleteCart(${index})">Remove from cart</button>
      <a href="./checkout Page/checkout.html"><button style="width: 15vw; height: 8vh; margin-top: 10px; font-size: 18px;">Proceed to checkout</button></a>
      </div>
      `;
    })
    slidEl.classList.toggle("item");

  }

  cartEl.addEventListener("click", toggleNum);

  function deleteCart(index){
    arrayProduct.splice(index,1)
    cartNumEl.textContent = arrayProduct.length;
  }