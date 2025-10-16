let currentSort = "title-asc";
let allProducts = [];
let currentPage = 1;

const loader = document.getElementById("loader");

const showLoader = () => loader.style.display = "block";
const hideLoader = () => loader.style.display = "none";

const getProduct = async (page = 1, sortType = currentSort) => {
  currentPage = page;
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category") || "laptops";
  const limit = 10;

  document.getElementById("categoryTitle").textContent = `${category} Products`;

  try {
    showLoader();

    const response = await axios.get(`https://dummyjson.com/products/category/${category}`);
    allProducts = response.data.products;

    // sorting
    if (sortType === "title-asc") allProducts.sort((a, b) => a.title.localeCompare(b.title));
    else if (sortType === "title-desc") allProducts.sort((a, b) => b.title.localeCompare(a.title));
    else if (sortType === "price-asc") allProducts.sort((a, b) => a.price - b.price);
    else if (sortType === "price-desc") allProducts.sort((a, b) => b.price - a.price);

    // pagination
    const start = (page - 1) * limit;
    const end = start + limit;
    const products = allProducts.slice(start, end);

    const container = document.getElementById("productsContainer");
    container.innerHTML = "";

    products.forEach((product) => {
      const productCard = document.createElement("div");
      productCard.classList.add("col-md-3", "mb-4");

      productCard.innerHTML = `
        <div class="card h-100 shadow-sm">
          <img src="${product.thumbnail}" class="card-img-top" alt="${product.title}">
          <div class="card-body d-flex flex-column">
            <h6 class="card-title">${product.title}</h6>
            <p class="text-muted small">
              ${product.description.length > 60 ? product.description.slice(0, 60) + "..." : product.description}
            </p>
            <p class="fw-bold mb-2">$${product.price}</p>
            <span class="small text-success">${product.stock} in stock</span>
            <a href="product-details.html?id=${product.id}" class="btn btn-info mt-auto">View Details</a>
            <button class="btn btn-danger w-50 btn-sm delete-btn mt-2" data-id="${product.id}">Delete</button>
          </div>
        </div>
      `;
      container.appendChild(productCard);
    });

    // delete button listeners
    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const productId = btn.getAttribute("data-id");
        deleteProduct(productId);
      });
    });

    // pagination buttons
    const paginationContainer = document.getElementById("pagination");
    paginationContainer.innerHTML = "";

    const totalPages = Math.ceil(allProducts.length / limit);
    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement("button");
      btn.textContent = i;
      btn.classList.add("btn", "btn-outline-info", "mx-1");
      if (i === page) btn.classList.add("active");
      btn.addEventListener("click", () => getProduct(i, sortType));
      paginationContainer.appendChild(btn);
    }

  } catch (error) {
    console.error("Error fetching products:", error);
  } finally {
    hideLoader();
  }
};

const deleteProduct = async (id) => {
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success mx-2",
      cancelButton: "btn btn-danger mx-2"
    },
    buttonsStyling: false
  });

  swalWithBootstrapButtons.fire({
    title: "Are you sure?",
    text: "This product will be deleted!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "No, cancel!",
    reverseButtons: true
  }).then((result) => {
    if (result.isConfirmed) {
      allProducts = allProducts.filter((p) => p.id != id);
      getProduct(currentPage, currentSort);
      swalWithBootstrapButtons.fire("Deleted!", "The product has been removed.", "success");
    }
  });
};

document.querySelectorAll(".sort-option").forEach(option => {
  option.addEventListener("click", (e) => {
    e.preventDefault();
    const sortValue = e.target.getAttribute("data-value");
    currentSort = sortValue;
    getProduct(1, currentSort);
  });
});

getProduct();
