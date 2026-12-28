
const container = document.getElementById("product-container");
const loadingText = document.getElementById("loading");
const errorText = document.getElementById("error");
const errorMessage = document.getElementById("error-text");

const API_URL = "https://fakestoreapi.com/products";


const fetchProducts = async () => {

    try {

        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        
        const products = await response.json();

        console.log(products);

        
        displayProducts(products);

       
        loadingText.hidden = true;

        
        container.hidden = false;

    } catch (error) {

        console.log(error);

        
        loadingText.hidden = true;

        errorText.hidden = false;
        errorMessage.textContent = error.message;

    }

};



const displayProducts = (products) => {


    container.innerHTML = "";

    
    products.forEach((item) => {

       
        const card = document.createElement("div");
        card.classList.add("product-card");

        const image = document.createElement("img");
        image.classList.add("product-image");
        image.src = item.image;
        image.alt = item.title;
        image.loading = "lazy";

      
        const info = document.createElement("div");
        info.classList.add("product-info");

    
        const title = document.createElement("h3");
        title.classList.add("product-title");
        title.textContent = item.title;

      
        const category = document.createElement("p");
        category.classList.add("product-category");
        category.textContent = item.category;

        const price = document.createElement("p");
        price.classList.add("product-price");
        price.textContent = `$${item.price}`;
        const rating = document.createElement("p");
        rating.classList.add("product-rating");
        rating.textContent = `⭐ ${item.rating.rate} (${item.rating.count} reviews)`;
        info.append(title, category, price, rating);

        card.append(image, info);

        container.appendChild(card);

    });

};


fetchProducts();
