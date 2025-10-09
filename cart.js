document.addEventListener('DOMContentLoaded', function() {
    console.log('=== CART PAGE LOADED ===');
    displayCart();

    const clearBtn = document.getElementById('clearCartBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            if (confirm('Clear all items from cart?')) {
                localStorage.removeItem('jlmShopCart');
                displayCart();
            }
        });
    }
});

function displayCart() {
    console.log('--- Starting displayCart function ---');
    
    let cart = localStorage.getItem('jlmShopCart');
    console.log('Raw localStorage data:', cart);
    
    cart = cart ? JSON.parse(cart) : [];
    console.log('Parsed cart array:', cart);
    console.log('Number of items in cart:', cart.length);
    
    const tbody = document.querySelector('.cart-table tbody');
    const emptyCart = document.querySelector('.empty-cart');
    const cartContainer = document.querySelector('.cart-container');
    const totalElement = document.getElementById('cart-total-price');
    const clearBtn = document.getElementById('clearCartBtn');
    
    console.log('DOM elements found:', {
        tbody: !!tbody,
        emptyCart: !!emptyCart,
        cartContainer: !!cartContainer,
        totalElement: !!totalElement
    });
    
    if (cart.length === 0) {
        console.log('Cart is EMPTY - showing empty message');
        if (cartContainer) cartContainer.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        if (clearBtn) clearBtn.style.display = 'none';
        return;
    }
    
    console.log('Cart has items - displaying table');
    
    if (cartContainer) cartContainer.style.display = 'block';
    if (emptyCart) emptyCart.style.display = 'none';
    if (clearBtn) clearBtn.style.display = 'block';
    
    if (tbody) {
        tbody.innerHTML = '';
        console.log('Cleared existing table rows');
    } else {
        console.error('ERROR: tbody element not found!');
        return;
    }
    
    let total = 0;
    
    cart.forEach((item, index) => {
        console.log(`Processing item ${index}:`, item);
        
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const tr = document.createElement('tr');
        
        const tdProduct = document.createElement('td');
        tdProduct.innerHTML = `<div class="cart-item-details"><strong>${item.productName}</strong></div>`;
        
        const tdQuantity = document.createElement('td');
        tdQuantity.className = 'cart-quantity';
        tdQuantity.textContent = item.quantity;
        
        const tdPrice = document.createElement('td');
        tdPrice.innerHTML = `<strong>$${itemTotal.toFixed(2)}</strong>`;
        
        const tdAction = document.createElement('td');
        tdAction.style.textAlign = 'center';
        tdAction.innerHTML = `<span class="remove-item" data-id="${item.id}">DELETE</span>`;
        
        tr.appendChild(tdProduct);
        tr.appendChild(tdQuantity);
        tr.appendChild(tdPrice);
        tr.appendChild(tdAction);
        
        tbody.appendChild(tr);
        console.log(`Item ${index} added to table:`, item.productName);
    });
    
    console.log('All items added. Total rows:', tbody.children.length);
    
    if (totalElement) {
        totalElement.textContent = `$${total.toFixed(2)}`;
        console.log('Total price updated:', total);
    }
    
    const deleteButtons = document.querySelectorAll('.remove-item');
    console.log('Delete buttons found:', deleteButtons.length);
    
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = this.getAttribute('data-id');
            const itemName = this.closest('tr').querySelector('strong').textContent;
            
            console.log('Delete clicked for:', itemId);
            
            if (confirm(`Remove "${itemName}" from cart?`)) {
                removeItem(itemId);
            }
        });
    });
    
    console.log('=== displayCart function complete ===');
}

function removeItem(itemId) {
    console.log('Removing item:', itemId);

    let cart = JSON.parse(localStorage.getItem('jlmShopCart')) || [];
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('jlmShopCart', JSON.stringify(cart));
    
    console.log('Item removed. Remaining items:', cart.length);
    
    displayCart();
}

window.displayCart = displayCart;
window.removeItem = removeItem;