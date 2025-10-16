const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');
const loader = document.getElementById("loader");

if (productId) {
 
  loader.style.display = "block";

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
      document.getElementById("product-warranty").textContent = product.warrantyInformation || "N/A";
      document.getElementById("product-return").textContent = product.returnPolicy || "N/A";
      document.getElementById("product-shipping").textContent = product.shippingInformation || "N/A";

      const reviewsContainer = document.getElementById("product-reviews");
      reviewsContainer.innerHTML = ""; 
      if (!product.reviews || product.reviews.length === 0) {
        reviewsContainer.innerHTML = "<p>No reviews yet.</p>";
      } else {
        product.reviews.forEach(r => {
          const div = document.createElement("div");
          div.classList.add("review-item", "mb-2", "p-2", "border", "rounded");
          div.innerHTML = `<strong>${r.reviewerName}</strong> (${new Date(r.date).toLocaleDateString()}): 
                           <span>${r.comment}</span> - Rating: ${r.rating}/5`;
          reviewsContainer.appendChild(div);
        });
      }
    })
    .catch(error => {
      console.error("Error fetching product:", error);
      document.body.innerHTML = "<h2>Error loading product!</h2>";
    })
    .finally(() => {
      loader.style.display = "none";
    });
} else {
  document.body.innerHTML = "<h2>Product not found!</h2>";
}
