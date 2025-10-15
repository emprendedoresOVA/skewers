// ===== MEJORAS RESPONSIVE PARA EL CARRITO =====

// Detectar dispositivo
function isMobileDevice() {
  return window.innerWidth <= 768;
}

// Función mejorada para toggle del carrito
function toggleCart() {
    const cartDropdown = document.getElementById('cart-dropdown');
    
    if (!cartDropdown) {
        console.error('Elemento cart-dropdown no encontrado');
        return;
    }
    
    const isVisible = cartDropdown.style.display === 'block';
    
    if (isVisible) {
        cartDropdown.style.display = 'none';
        document.body.style.overflow = 'auto';
    } else {
        cartDropdown.style.display = 'block';
        updateCartDropdown();
        
        // En mobile, posicionar el dropdown de forma fija y prevenir scroll
        if (isMobileDevice()) {
            cartDropdown.style.position = 'fixed';
            cartDropdown.style.top = '70px';
            cartDropdown.style.right = '10px';
            cartDropdown.style.left = '10px';
            cartDropdown.style.width = 'auto';
            document.body.style.overflow = 'hidden';
        }
    }
}

// Cerrar carrito al hacer clic fuera - mejorado para mobile
document.addEventListener('click', function(event) {
    const cartContainer = document.getElementById('cart-container');
    const cartDropdown = document.getElementById('cart-dropdown');
    
    if (cartContainer && cartDropdown && cartDropdown.style.display === 'block') {
        if (!cartContainer.contains(event.target)) {
            cartDropdown.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
});

// Las funciones existentes se mantienen igual...
let cart = [];

function showMessage(message, isError = false) {
    const messageContainer = document.getElementById('message-container');
    if (!messageContainer) {
        console.error('Elemento message-container no encontrado');
        return;
    }
    
    messageContainer.textContent = message;
    messageContainer.className = 'message-container';
    
    if (isError) {
        messageContainer.classList.add('error');
    }
    
    messageContainer.style.display = 'block';

    setTimeout(() => {
        messageContainer.style.display = 'none';
    }, 3000);
}

function addToCart(productName, price, quantityInputId) {
    const quantityInput = document.getElementById(quantityInputId);
    
    if (!quantityInput) {
        console.error(`Input con id '${quantityInputId}' no encontrado`);
        showMessage('Error al agregar producto.', true);
        return;
    }
    
    let quantity = parseInt(quantityInput.value, 10);

    if (isNaN(quantity) || quantity <= 0) {
        showMessage('Por favor, ingrese una cantidad válida (mayor a 0).', true);
        return;
    }

    const existingProductIndex = cart.findIndex(item => item.name === productName);

    if (existingProductIndex !== -1) {
        cart[existingProductIndex].quantity += quantity;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: quantity
        });
    }

    quantityInput.value = '1';
    showMessage(`${quantity} ${productName}(s) agregado(s) al carrito.`);
    updateCartDropdown();
}

function updateCartDropdown() {
    const cartItems = document.getElementById('cart-items');
    
    if (!cartItems) {
        console.error('Elemento cart-items no encontrado');
        return;
    }
    
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'El carrito está vacío';
        li.style.fontStyle = 'italic';
        li.style.color = '#999';
        cartItems.appendChild(li);
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        const li = document.createElement('li');
        const subtotal = item.price * item.quantity;
        total += subtotal;
        
        li.innerHTML = `
            <strong>${item.quantity} x ${item.name}</strong><br>
            Subtotal: $${subtotal.toFixed(2)}
        `;
        
        cartItems.appendChild(li);
    });

    const totalLi = document.createElement('li');
    totalLi.innerHTML = `<strong>TOTAL: $${total.toFixed(2)}</strong>`;
    totalLi.style.borderTop = '2px solid #800000';
    totalLi.style.paddingTop = '10px';
    totalLi.style.marginTop = '10px';
    totalLi.style.color = '#800000';
    totalLi.style.fontSize = '1.1rem';
    cartItems.appendChild(totalLi);
}

function finalizePurchase() {
    if (cart.length === 0) {
        showMessage('El carrito está vacío. Agregue productos antes de finalizar.', true);
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    console.log('Compra finalizada:', cart);
    console.log('Total:', total);
    
    cart = [];
    updateCartDropdown();
    
    const cartDropdown = document.getElementById('cart-dropdown');
    if (cartDropdown) {
        cartDropdown.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    showMessage(`¡Compra realizada con éxito! Total: $${total.toFixed(2)}`);
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página cargada correctamente - Modo Responsive');
    updateCartDropdown();
});