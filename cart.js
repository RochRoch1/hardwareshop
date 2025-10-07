document.addEventListener('DOMContentLoaded', function() {
    const cart = JSON.parse(localStorage.getItem('jlmTeeShopCart')) || [];
    const cartTableBody = document.querySelector('.cart-table tbody');
    const emptyCartDiv = document.querySelector('.empty-cart');
    const cartContainer = document.querySelector('.cart-container');

    if (cart.length === 0) {
        cartContainer.style.display = 'none';
        emptyCartDiv.style.display = 'block';
    } else {
        cartContainer.style.display = 'block';
        emptyCartDiv.style.display = 'none';

        cartTableBody.innerHTML = '';
        let totalPrice = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;
            
            const row = document.createElement('tr');
            const colorClass = item.color.toLowerCase();
            
            row.innerHTML = `
                <td>
                    <div class="cart-item-details">
                        <span>${item.productName}</span>
                    </div>
                </td>
                <td>${item.size}</td>
                <td>
                    <span class="color-display ${colorClass}"></span>
                    ${item.color}
                </td>
                <td class="cart-quantity">${item.quantity}</td>
                <td>$${(itemTotal).toFixed(2)}</td>
                <td><span class="remove-item" data-id="${item.id}">DELETE</span></td>
            `;
            
            cartTableBody.appendChild(row);
        });

        document.getElementById('cart-total-price').textContent = `$${totalPrice.toFixed(2)}`;

        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                const itemId = this.getAttribute('data-id');
                removeCartItem(itemId);
            });
        });
    }
    
    function removeCartItem(itemId) {
        let cart = JSON.parse(localStorage.getItem('jlmTeeShopCart')) || [];
        cart = cart.filter(item => item.id !== itemId);
        localStorage.setItem('jlmTeeShopCart', JSON.stringify(cart));
        location.reload();
    }
});