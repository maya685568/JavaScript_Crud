const displayBody = document.getElementById('container');
const buttonGetAll = document.getElementById('get');
const buttonGetOne = document.getElementById('one');
const buttonCreate = document.getElementById('create');
const formSubmit = document.getElementById('submit');

const URL = 'https://api.escuelajs.co/api/v1/products';
const URL_One = 'https://api.escuelajs.co/api/v1/products/59';

let isEditMode = false;
let currentProductId = null;

const getAllProduct = async () => {
  const dataRequest = await fetch(`${URL}`);
  const dataResponse = await dataRequest.json();
  displayBody.innerHTML = dataResponse.map((product) => `
    <div style="border: 1px solid #ddd; padding: 15px; margin: 10px 0; border-radius: 5px;">
      <h3>${product.title}</h3>
      <img src="${product.images[0]}" referrerpolicy="no-referrer" width="200" />
      <p><strong>ID:</strong> ${product.id}</p>
      <p><strong>Price:</strong> $${product.price}</p>
      <p><strong>Description:</strong> ${product.description.substring(0, 50)}...</p>
      <button class="btn-update" data-id="${product.id}">Update</button>
      <button class="btn-delete" data-id="${product.id}">Delete</button>
    </div>
  `).join('');
};

const getProduct = async () => {
  const dataRequest = await fetch(`${URL_One}`);
  const dataResponse = await dataRequest.json();
  displayBody.innerHTML = `
    <div style="border: 1px solid #ddd; padding: 15px; margin: 10px 0; border-radius: 5px;">
      <h3>${dataResponse.title}</h3>
      <img src="${dataResponse.images[0]}" referrerpolicy="no-referrer" width="200" />
      <p><strong>ID:</strong> ${dataResponse.id}</p>
      <p><strong>Price:</strong> $${dataResponse.price}</p>
      <p><strong>Description:</strong> ${dataResponse.description.substring(0, 50)}...</p>
      <button class="btn-update" data-id="${dataResponse.id}">Update</button>
      <button class="btn-delete" data-id="${dataResponse.id}">Delete</button> 
    </div>
  `;
}

const createProduct = async () => {
  const product = {
    title: "Nike Shoes",
    price: 100,
    categoryId: 5,
    description: "For running",
    images: ["https://static.nike.com/a/images/f_auto/dpr_3.0,cs_srgb/h_448,c_limit/db189abe-b044-45c9-aa37-446e29d95e89/fast-pack-family-running-shoes.jpg"]
  };

  const response = await fetch(URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(product)
  });
  const data = await response.json();
  console.log('Product created:', data);
  alert('Product created!');
  getAllProduct();
};

const createProductHTML = async (event) => {
  event.preventDefault();
  
  const productData = {
    title: document.getElementById('name').value,
    price: parseInt(document.getElementById('price').value),
    categoryId: parseInt(document.getElementById('categoryId').value),
    description: document.getElementById('description').value,
    images: [document.getElementById('images').value]
  };

  if (isEditMode) {
    updateProduct(currentProductId, productData);
  } else {
    try {
      const response = await fetch(URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(productData)
      });
      const data = await response.json();
      console.log('Product created:', data);
      alert('oduct created successfully!');
      formSubmit.reset();
      getAllProduct();
    } catch (error) {
      console.error('Error:', error);
      alert('Error creating product!');
    }
  }
};

displayBody.addEventListener('click', (event) => {
  if (event.target.classList.contains('btn-update')) {
    const productId = event.target.dataset.id;
    editProduct(productId);
  }
});
displayBody.addEventListener('click', (event) => {
  if (event.target.classList.contains('btn-delete')) {
    const productId = event.target.dataset.id;
    deleteProduct(productId);
  }
});

const editProduct = async (id) => {
  try {
    const response = await fetch(`${URL}/${id}`);
    const product = await response.json();
    
    isEditMode = true;
    currentProductId = id;
    
    document.getElementById('name').value = product.title;
    document.getElementById('price').value = product.price;
    document.getElementById('categoryId').value = product.category.id;
    document.getElementById('description').value = product.description;
    document.getElementById('images').value = product.images[0];
    
    const submitButton = document.querySelector('button[type="submit"]');
    submitButton.textContent = 'Update Product';
    const formTitle = document.querySelector('h2');
    formTitle.textContent = 'Update Product';
    
    document.querySelector('form').scrollIntoView({ behavior: 'smooth' });
    
    console.log('Edit mode activated for product ID:', id);
  } catch (error) {
    console.error('Error loading product:', error);
    alert('Error loading product data!');
  }
};

const updateProduct = async (id, productData) => {
  const response = await fetch(`${URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(productData)
  });
  
  const data = await response.json();
  console.log('Product updated:', data);
  alert('Product updated successfully!');
  resetForm();
  getAllProduct();
  
};

const deleteProduct = async (id) => {
  const confirmDelete = confirm(`Are you sure to delete ${id}?`);
  const response = await fetch(`${URL}/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json'
    }
  });
  alert('Product deleted successfully!');
  getAllProduct();
};

buttonGetAll.addEventListener('click', getAllProduct);
buttonGetOne.addEventListener('click', getProduct);
buttonCreate.addEventListener('click', createProduct);
formSubmit.addEventListener('submit', createProductHTML);
