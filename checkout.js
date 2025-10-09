document.addEventListener('DOMContentLoaded', function() {
    console.log('=== CHECKOUT PAGE LOADED ===');  
    displayCheckoutTotal();
});

function displayCheckoutTotal() {
    console.log('--- Starting displayCheckoutTotal function ---');

    let cart = localStorage.getItem('jlmShopCart');
    console.log('Raw localStorage data:', cart);
    
    cart = cart ? JSON.parse(cart) : [];
    console.log('Parsed cart array:', cart);
    console.log('Number of items in cart:', cart.length);
    
    const totalElement = document.getElementById('cart-total-price');
    
    console.log('DOM elements found:', {
        totalElement: !!totalElement
    });
    
    let total = 0;

    cart.forEach((item, index) => {
        console.log(`Processing item ${index}:`, item);
        
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
    });

    if (totalElement) {
        totalElement.textContent = `$${total.toFixed(2)}`;
        console.log('Total price updated:', total);
    } else {
        console.error('ERROR: Total element not found!');
    }
    
    console.log('=== displayCheckoutTotal function complete ===');
    console.log('Final total:', total);
}