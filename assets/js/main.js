const getcategories = async () => {
    try {
        const response = await axios.get('https://dummyjson.com/products/category-list');
        console.log(response.data.categories);
    } catch (error) {
        console.error("Error fetching categories:", error);
    }
};

const categories = document.querySelectorAll(".category-card");


categories.forEach((card)=>{
card.addEventListener('click',()=>{
    const category=card.querySelector(".category-title").textContent;
    window.location.href=`product.html?category=${(category)}`;
})
})
 getcategories();
const loader = document.getElementById("loader");
const featuredContainer = document.getElementById("featuredContainer");

const showLoader = () => loader.style.display = "block";
const hideLoader = () => loader.style.display = "none";

const getFeaturedProducts = async () => {
  try {
    showLoader(); 

    const response = await axios.get("https://dummyjson.com/products?limit=100");
    const products = response.data.products;

    const uniqueCategories = {};
    const featured = [];

    for (let product of products) {
      if (!uniqueCategories[product.category]) {
        uniqueCategories[product.category] = true;
        featured.push(product);
      }
      if (featured.length === 8) break;
    }

    featuredContainer.innerHTML = featured.map(product => `
      <div class="col-md-3 col-sm-6">
        <div class="card product-card h-100">
          <img src="${product.thumbnail}" class="product-img" alt="${product.title}">
          <div class="card-body">
            <span class="product-category">${product.category}</span>
            <h6 class="mt-2">${product.title}</h6>
            <p class="text-warning mb-1">⭐ ${product.rating} (${product.stock})</p>
            <p class="text-primary fw-bold">$${product.price}</p>
            <a href="product-details.html?id=${product.id}" class="btn btn-details w-100">View Details</a>
          </div>
        </div>
      </div>
    `).join("");

  } catch (error) {
    console.error("Error loading featured products:", error);
    featuredContainer.innerHTML = `<p class="text-danger text-center">Failed to load products.</p>`;
  } finally {
    hideLoader(); 
  }
};

getFeaturedProducts();
