

document.addEventListener('DOMContentLoaded', function() {
   
    const categoryFilters = document.getElementById('categoryFilters');
    const minPriceInput = document.getElementById('minPrice');
    const maxPriceInput = document.getElementById('maxPrice');
    const minPriceValue = document.getElementById('minPriceValue');
    const maxPriceValue = document.getElementById('maxPriceValue');
    const sortSelect = document.getElementById('sortSelect');
    const resetFilters = document.getElementById('resetFilters');
    const productsGrid = document.getElementById('productsGrid');
    const productCount = document.getElementById('productCount');
    
    
    const products = [
        { id: 1, name: 'Wireless Headphones', price: 129.99, rating: 4.5, category: 'Electronics' },
        { id: 2, name: 'Running Shoes', price: 89.99, rating: 4.2, category: 'Sports' },
        { id: 3, name: 'Smart Watch', price: 199.99, rating: 4.7, category: 'Electronics' },
        { id: 4, name: 'Backpack', price: 49.99, rating: 4.0, category: 'Accessories' },
        { id: 5, name: 'Coffee Maker', price: 79.99, rating: 4.3, category: 'Home' },
        { id: 6, name: 'Desk Lamp', price: 39.99, rating: 4.1, category: 'Home' },
        { id: 7, name: 'Yoga Mat', price: 29.99, rating: 4.4, category: 'Sports' },
        { id: 8, name: 'Bluetooth Speaker', price: 59.99, rating: 4.6, category: 'Electronics' },
        { id: 9, name: 'Water Bottle', price: 19.99, rating: 4.0, category: 'Sports' },
        { id: 10, name: 'Notebook Set', price: 14.99, rating: 4.2, category: 'Office' },
        { id: 11, name: 'Desk Organizer', price: 24.99, rating: 4.1, category: 'Office' },
        { id: 12, name: 'Fitness Tracker', price: 79.99, rating: 4.5, category: 'Electronics' }
    ];
    
    
    const categories = [...new Set(products.map(product => product.category))];
    
    
    let filters = JSON.parse(localStorage.getItem('productFilters')) || {
        categories: [],
        minPrice: 0,
        maxPrice: 1000
    };
    
    let sortOption = localStorage.getItem('productSort') || 'name-asc';
    
   
    function init() {
        renderCategoryFilters();
        setupEventListeners();
        applyFiltersAndSort();
    }
    
    
    function renderCategoryFilters() {
        categoryFilters.innerHTML = '';
        
        categories.forEach(category => {
            const filterOption = document.createElement('div');
            filterOption.className = `filter-option ${filters.categories.includes(category) ? 'active' : ''}`;
            filterOption.textContent = category;
            filterOption.dataset.category = category;
            
            categoryFilters.appendChild(filterOption);
        });
    }
    
   
    function setupEventListeners() {
        
        categoryFilters.addEventListener('click', function(e) {
            if (e.target.classList.contains('filter-option')) {
                const category = e.target.dataset.category;
                toggleCategoryFilter(category);
            }
        });
        
        
        minPriceInput.addEventListener('input', function() {
            filters.minPrice = parseInt(this.value);
            minPriceValue.textContent = filters.minPrice;
            saveFilters();
            applyFiltersAndSort();
        });
        
        maxPriceInput.addEventListener('input', function() {
            filters.maxPrice = parseInt(this.value);
            maxPriceValue.textContent = filters.maxPrice;
            saveFilters();
            applyFiltersAndSort();
        });
        
      
        sortSelect.addEventListener('change', function() {
            sortOption = this.value;
            localStorage.setItem('productSort', sortOption);
            applyFiltersAndSort();
        });
        
        
        resetFilters.addEventListener('click', resetAllFilters);
        
        
        minPriceInput.value = filters.minPrice;
        maxPriceInput.value = filters.maxPrice;
        minPriceValue.textContent = filters.minPrice;
        maxPriceValue.textContent = filters.maxPrice;
        
        
        sortSelect.value = sortOption;
    }
    
    
    function toggleCategoryFilter(category) {
        const index = filters.categories.indexOf(category);
        
        if (index === -1) {
            filters.categories.push(category);
        } else {
            filters.categories.splice(index, 1);
        }
        
        saveFilters();
        renderCategoryFilters();
        applyFiltersAndSort();
    }
    
   
    function applyFiltersAndSort() {
        let filteredProducts = [...products];
        
        
        if (filters.categories.length > 0) {
            filteredProducts = filteredProducts.filter(product => 
                filters.categories.includes(product.category)
            );
        }
        
      
        filteredProducts = filteredProducts.filter(product => 
            product.price >= filters.minPrice && product.price <= filters.maxPrice
        );
        
        
        filteredProducts = sortProducts(filteredProducts, sortOption);
        
        
        renderProducts(filteredProducts);
        
        
        productCount.textContent = `${filteredProducts.length} ${filteredProducts.length === 1 ? 'product' : 'products'} found`;
    }
    
    
    function sortProducts(products, option) {
        return [...products].sort((a, b) => {
            switch (option) {
                case 'name-asc':
                    return a.name.localeCompare(b.name);
                case 'name-desc':
                    return b.name.localeCompare(a.name);
                case 'price-asc':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                case 'rating-asc':
                    return a.rating - b.rating;
                case 'rating-desc':
                    return b.rating - a.rating;
                default:
                    return 0;
            }
        });
    }
    
    
    function renderProducts(products) {
        productsGrid.innerHTML = '';
        
        if (products.length === 0) {
            productsGrid.innerHTML = '<p class="no-products">No products found matching your filters.</p>';
            return;
        }
        
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image">Product Image</div>
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-rating">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))} (${product.rating})</div>
                    <div class="product-category">${product.category}</div>
                </div>
            `;
            
            productsGrid.appendChild(productCard);
        });
    }
    
   
    function saveFilters() {
        localStorage.setItem('productFilters', JSON.stringify(filters));
    }
    
    
    function resetAllFilters() {
        filters = {
            categories: [],
            minPrice: 0,
            maxPrice: 1000
        };
        
        saveFilters();
        renderCategoryFilters();
        
        minPriceInput.value = 0;
        maxPriceInput.value = 1000;
        minPriceValue.textContent = '0';
        maxPriceValue.textContent = '1000';
        
        sortSelect.value = 'name-asc';
        sortOption = 'name-asc';
        localStorage.setItem('productSort', sortOption);
        
        applyFiltersAndSort();
    }
    
    
    init();
});
