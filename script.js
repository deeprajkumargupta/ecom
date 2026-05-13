document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 5, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(5, 5, 5, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Cart logic
    let cartCount = 0;
    const cartCountEl = document.getElementById('cart-count');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const toastContainer = document.getElementById('toast-container');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productName = e.target.getAttribute('data-product');
            
            // Animate button
            btn.innerHTML = 'Added!';
            btn.style.background = '#10b981';
            
            setTimeout(() => {
                btn.innerHTML = 'Add to Cart';
                btn.style.background = '';
            }, 2000);

            // Update cart count
            cartCount++;
            
            // Animate counter
            cartCountEl.style.transform = 'scale(1.5)';
            cartCountEl.textContent = cartCount;
            
            setTimeout(() => {
                cartCountEl.style.transform = 'scale(1)';
            }, 300);

            showToast(productName);
        });
    });

    // Toast Notification
    function showToast(productName) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <div class="toast-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            </div>
            <div>
                <strong>Added to cart</strong>
                <p style="margin:0; font-size: 0.85rem; color: #a0a0a0;">${productName} has been added to your cart.</p>
            </div>
        `;
        
        toastContainer.appendChild(toast);
        
        // Trigger reflow to ensure transition works
        void toast.offsetWidth;
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }
});
