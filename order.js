document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Try both parameter options for maximum compatibility
    const productName = urlParams.get('product') || 'T-Shirt';
    // Check both price and productPrice parameters
    const productPrice = parseFloat(urlParams.get('price')) || 
                         parseFloat(urlParams.get('productPrice')) || 19.99;
    
    // Update the product name in the page header
    document.getElementById('productName').textContent = productName;
    
    // Update the hidden input values to match the URL parameters
    document.querySelector('input[name="productName"]').value = productName;
    document.querySelector('input[name="productPrice"]').value = productPrice;

    const orderForm = document.getElementById('order-form');
    
    orderForm.addEventListener('submit', function(event) {
        event.preventDefault(); 

        const size = document.querySelector('input[name="size"]:checked');
        const color = document.querySelector('input[name="color"]:checked');
        const quantity = document.getElementById('quantity');
        
        let isValid = true;
        
        if (!size) {
            document.querySelector('.size-options + .error-message').style.display = 'block';
            isValid = false;
        } else {
            document.querySelector('.size-options + .error-message').style.display = 'none';
        }
        
        if (!color) {
            document.querySelector('.color-options + .error-message').style.display = 'block';
            isValid = false;
        } else {
            document.querySelector('.color-options + .error-message').style.display = 'none';
        }
        
        if (!quantity.value || quantity.value < 1 || quantity.value > 10) {
            quantity.nextElementSibling.style.display = 'block';
            isValid = false;
        } else {
            quantity.nextElementSibling.style.display = 'none';
        }
        
        if (isValid) {
            const cartItem = {
                id: generateUniqueId(),
                productName: productName,
                price: productPrice,
                size: size.value,
                color: color.value,
                quantity: parseInt(quantity.value)
            };

            let cart = JSON.parse(localStorage.getItem('jlmTeeShopCart')) || [];
            cart.push(cartItem);
            localStorage.setItem('jlmTeeShopCart', JSON.stringify(cart));
            window.location.href = 'cart.html';
        }
    });

    function generateUniqueId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    }
});