
const form = document.getElementById("product-form");
const messageDiv = document.getElementById("message");


const textRegex = /^[A-Za-z0-9\s]{3,100}$/;
const numberRegex = /^\d+(\.\d{1,2})?$/;
const stockRegex = /^\d+$/;
const urlRegex = /^https?:\/\/.+\..+/;


function showError(input, message) {
  let error = input.nextElementSibling;
  if (!error || !error.classList.contains("text-danger")) {
    error = document.createElement("div");
    error.classList.add("text-danger", "mt-1");
    input.parentNode.appendChild(error);
  }
  error.textContent = message;
  input.classList.add("is-invalid");
}

function clearError(input) {
  const error = input.nextElementSibling;
  if (error && error.classList.contains("text-danger")) {
    error.remove();
  }
  input.classList.remove("is-invalid");
}


document.querySelectorAll("#product-form input, #product-form textarea").forEach(input => {
  input.addEventListener("input", () => {
    clearError(input);

    const value = input.value.trim();
    const id = input.id;

    if (id === "title" && (!value || !textRegex.test(value))) {
      showError(input, "Title must be 3-100 characters, letters/numbers only.");
    }
    if (id === "description" && (!value || value.length < 10)) {
      showError(input, "Description must be at least 10 characters.");
    }
    if (id === "category" && (!value || !textRegex.test(value))) {
      showError(input, "Category must be 3-50 characters, letters/numbers only.");
    }
    if (id === "price" && (!numberRegex.test(value) || parseFloat(value) <= 0)) {
      showError(input, "Price must be a positive number.");
    }
    if (id === "stock" && (!stockRegex.test(value) || parseInt(value) < 0)) {
      showError(input, "Stock must be a non-negative integer.");
    }
    if (id === "thumbnail" && value && !urlRegex.test(value)) {
      showError(input, "Thumbnail must be a valid URL.");
    }
  });
});


form.addEventListener("submit", function(e) {
  e.preventDefault();
  messageDiv.innerHTML = "";

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const category = document.getElementById("category").value.trim();
  const price = document.getElementById("price").value.trim();
  const stock = document.getElementById("stock").value.trim();
  const brand = document.getElementById("brand").value.trim();
  const thumbnail = document.getElementById("thumbnail").value.trim();

  let errors = [];

  if (!textRegex.test(title)) errors.push("Title is invalid.");
  if (description.length < 10) errors.push("Description is too short.");
  if (!textRegex.test(category)) errors.push("Category is invalid.");
  if (!numberRegex.test(price) || parseFloat(price) <= 0) errors.push("Price is invalid.");
  if (!stockRegex.test(stock) || parseInt(stock) < 0) errors.push("Stock is invalid.");
  if (thumbnail && !urlRegex.test(thumbnail)) errors.push("Thumbnail URL is invalid.");

  if (errors.length > 0) {
    messageDiv.innerHTML = errors.map(e => `<p class="text-danger">${e}</p>`).join('');
    return;
  }

  const newProduct = { 
    title, description, category, price: parseFloat(price), 
    stock: parseInt(stock), brand, thumbnail 
  };

  let products = JSON.parse(localStorage.getItem("products")) || [];
  products.push(newProduct);
  localStorage.setItem("products", JSON.stringify(products));

  messageDiv.innerHTML = `<span class="text-success">Product "${title}" added successfully!</span>`;
  form.reset();

  document.querySelectorAll("#product-form input, #product-form textarea").forEach(clearError);
});
