const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

if (productId) {
  axios.get(`https://dummyjson.com/products/${productId}`)
    .then(response => {
      const product = response.data;

      document.getElementById("product-title").textContent = product.title;
      document.getElementById("product-img").src = product.thumbnail;
      document.getElementById("product-img").alt = product.title;
      document.getElementById("product-desc").textContent = product.description;
      document.getElementById("product-category").textContent = product.category;
      document.getElementById("product-price").textContent = product.price;
      document.getElementById("product-stock").textContent = product.stock;
      document.getElementById("product-brand").textContent = product.brand;
      document.getElementById("product-rating").textContent = product.rating;
      document.getElementById("product-warranty").textContent = product.warrantyInformation;
      document.getElementById("product-return").textContent = product.returnPolicy;
      document.getElementById("product-shipping").textContent = product.shippingInformation;

      const reviewsContainer = document.getElementById("product-reviews");
      if(product.reviews.length === 0){
        reviewsContainer.innerHTML = "<p>No reviews yet.</p>";
      } else {
        product.reviews.forEach(r => {
          const div = document.createElement("div");
          div.classList.add("review-item");
          div.innerHTML = `<strong>${r.reviewerName}</strong> (${new Date(r.date).toLocaleDateString()}): 
                           <span>${r.comment}</span> - Rating: ${r.rating}/5`;
          reviewsContainer.appendChild(div);
        });
      }
    })
    .catch(error => console.error("Error fetching product:", error));
} else {
  document.body.innerHTML = "<h2>Product not found!</h2>";
}
