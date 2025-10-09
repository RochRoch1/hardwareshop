document.addEventListener('DOMContentLoaded', function() {
    console.log('=== ORDER PAGE LOADED ===');
    
    const urlParams = new URLSearchParams(window.location.search);
    const productName = urlParams.get('name');
    const productPrice = parseFloat(urlParams.get('price'));
    const productId = urlParams.get('product');

    console.log('Product Info:', {
        name: productName,
        price: productPrice,
        id: productId
    });

    const productNameElement = document.getElementById('productName');
    if (productName && productNameElement) {
        productNameElement.textContent = productName;
    } else {
        if (productNameElement) {
            productNameElement.textContent = 'Product not found';
        }
        console.error('Product name missing!');
    }

    const orderForm = document.getElementById('order-form');
    const quantityInput = document.getElementById('quantity');
    const errorMessage = document.querySelector('.error-message');
    
    if (!orderForm) {
        console.error('Order form not found!');
        return;
    }
    
    if (errorMessage) {
        errorMessage.style.display = 'none';
    }
    
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Form submitted');
        
        const quantity = parseInt(quantityInput.value);
        console.log('Quantity:', quantity);
        
        if (quantity < 1 || quantity > 10 || isNaN(quantity)) {
            console.log('Invalid quantity');
            if (errorMessage) {
                errorMessage.style.display = 'block';
                errorMessage.textContent = 'Please enter a quantity between 1 and 10.';
            }
            return;
        }
        
        if (errorMessage) {
            errorMessage.style.display = 'none';
        }
        
        const cartItem = {
            id: `${productId}-${Date.now()}`,
            productId: productId,
            productName: productName,
            price: productPrice,
            quantity: quantity
        };
        
        console.log('Cart item created:', cartItem);
        
        let cart = [];
        const existingCart = localStorage.getItem('jlmShopCart');
        
        if (existingCart) {
            try {
                cart = JSON.parse(existingCart);
                console.log('Existing cart loaded:', cart);
            } catch (e) {
                console.error('Error parsing cart:', e);
                cart = [];
            }
        }
        
        cart.push(cartItem);
        console.log('Updated cart:', cart);
        
        localStorage.setItem('jlmShopCart', JSON.stringify(cart));
        console.log('Cart saved to localStorage');
        
        const savedCart = localStorage.getItem('jlmShopCart');
        console.log('Verification - saved cart:', savedCart);
        
        alert(`✓ ${productName} (Quantity: ${quantity}) added to cart!\n\nPrice: $${(productPrice * quantity).toFixed(2)}`);
        
        console.log('Redirecting to cart.html...');
        window.location.href = 'cart.html';
    });
    
    if (quantityInput) {
        quantityInput.addEventListener('input', function() {
            const quantity = parseInt(this.value);
            if (quantity < 1 || quantity > 10 || isNaN(quantity)) {
                if (errorMessage) {
                    errorMessage.style.display = 'block';
                }
            } else {
                if (errorMessage) {
                    errorMessage.style.display = 'none';
                }
            }
        });
    }
    
    console.log('=== ORDER PAGE SETUP COMPLETE ===');
});