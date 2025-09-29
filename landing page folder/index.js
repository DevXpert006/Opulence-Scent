        document.addEventListener('DOMContentLoaded', function() {
            // Navigation scroll effect
            const navbar = document.querySelector('.navbar');
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });

            // Mobile menu toggle
            const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            const navLinks = document.querySelector('.nav-links');
            mobileMenuBtn.addEventListener('click', function() {
                navLinks.classList.toggle('active');
            });

            // Brand story image animation
            const brandStoryImage = document.querySelector('.brand-story-image');
            const observer = new IntersectionObserver(function(entries) {
                if (entries[0].isIntersecting) {
                    brandStoryImage.classList.add('in-view');
                }
            });
            observer.observe(brandStoryImage);

            // Carousel functionality
            const carouselContainer = document.getElementById('carousel-container');
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            const carouselItems = document.querySelectorAll('.carousel-item');
            let currentIndex = 0;
            const itemWidth = carouselItems[0].offsetWidth;
            const totalItems = carouselItems.length;

            function updateCarousel() {
                carouselContainer.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
            }

            nextBtn.addEventListener('click', function() {
                currentIndex = (currentIndex + 1) % (totalItems - 3);
                updateCarousel();
            });

            prevBtn.addEventListener('click', function() {
                currentIndex = (currentIndex - 1 + (totalItems - 3)) % (totalItems - 3);
                updateCarousel();
            });

            // Filter functionality
            const filterBtns = document.querySelectorAll('.filter-btn');
            const productCards = document.querySelectorAll('.product-card');

            filterBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    // Remove active class from all buttons
                    filterBtns.forEach(b => b.classList.remove('active'));
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    const filter = this.getAttribute('data-filter');
                    
                    productCards.forEach(card => {
                        if (filter === 'all' || card.getAttribute('data-category') === filter) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });

            // Product image thumbnail switcher
            const thumbnails = document.querySelectorAll('.thumbnail img');
            const mainImage = document.getElementById('main-product-image');
            
            thumbnails.forEach(thumb => {
                thumb.addEventListener('click', function() {
                    mainImage.src = this.src;
                });
            });

            // Size selector
            const sizeOptions = document.querySelectorAll('.size-option');
            
            sizeOptions.forEach(option => {
                option.addEventListener('click', function() {
                    sizeOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });

            // Accordion functionality
            const accordionHeaders = document.querySelectorAll('.accordion-header');
            
            accordionHeaders.forEach(header => {
                header.addEventListener('click', function() {
                    const content = this.nextElementSibling;
                    const icon = this.querySelector('.material-icons');
                    
                    content.classList.toggle('active');
                    if (content.classList.contains('active')) {
                        icon.textContent = 'expand_less';
                    } else {
                        icon.textContent = 'expand_more';
                    }
                });
            });

            // Cart functionality
            const cartIcon = document.querySelector('.cart-icon');
            const cartOverlay = document.querySelector('.cart-overlay');
            const closeCart = document.querySelector('.close-cart');
            const addToCartBtns = document.querySelectorAll('.add-to-cart');
            const cartItemsContainer = document.querySelector('.cart-items');
            const subtotalElement = document.querySelector('.subtotal');
            const cartCount = document.querySelector('.cart-count');
            
            let cart = [];
            
            // Open/close cart
            cartIcon.addEventListener('click', function() {
                cartOverlay.classList.add('active');
            });
            
            closeCart.addEventListener('click', function() {
                cartOverlay.classList.remove('active');
            });
            
            // Add to cart
            addToCartBtns.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    const id = this.getAttribute('data-id');
                    const productCard = this.closest('.product-card, .carousel-item');
                    const name = productCard.querySelector('.product-name').textContent;
                    const price = parseFloat(productCard.querySelector('.product-price').textContent.replace('$', ''));
                    const image = productCard.querySelector('img').src;
                    
                    // Check if item already in cart
                    const existingItem = cart.find(item => item.id === id);
                    
                    if (existingItem) {
                        existingItem.quantity += 1;
                    } else {
                        cart.push({
                            id,
                            name,
                            price,
                            image,
                            quantity: 1
                        });
                    }
                    
                    updateCart();
                    cartOverlay.classList.add('active');
                });
            });
            
            // Update cart UI
            function updateCart() {
                // Clear cart items
                cartItemsContainer.innerHTML = '';
                
                let total = 0;
                
                // Add each item to cart
                cart.forEach(item => {
                    total += item.price * item.quantity;
                    
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <div class="cart-item-image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-details">
                            <h4 class="cart-item-name">${item.name}</h4>
                            <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn minus" data-id="${item.id}">-</button>
                                <input type="text" class="quantity-input" value="${item.quantity}" readonly>
                                <button class="quantity-btn plus" data-id="${item.id}">+</button>
                                <span class="remove-item" data-id="${item.id}">Remove</span>
                            </div>
                        </div>
                    `;
                    
                    cartItemsContainer.appendChild(cartItem);
                });
                
                // Update subtotal
                subtotalElement.textContent = `$${total.toFixed(2)}`;
                
                // Update cart count
                const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
                cartCount.textContent = totalItems;
                
                // Add event listeners to quantity buttons
                document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        const item = cart.find(item => item.id === id);
                        
                        if (item.quantity > 1) {
                            item.quantity -= 1;
                            updateCart();
                        }
                    });
                });
                
                document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        const item = cart.find(item => item.id === id);
                        
                        item.quantity += 1;
                        updateCart();
                    });
                });
                
                document.querySelectorAll('.remove-item').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        cart = cart.filter(item => item.id !== id);
                        updateCart();
                    });
                });
            }
            
            // Auth functionality
            const authLink = document.getElementById('auth-link');
            const authContainer = document.getElementById('auth-container');
            const authTitle = document.getElementById('auth-title');
            const authForm = document.getElementById('auth-form');
            const authSubmitBtn = document.getElementById('auth-submit-btn');
            const authSwitchText = document.getElementById('auth-switch-text');
            const authSwitchLink = document.getElementById('auth-switch-link');
            
            let isLogin = true;
            
            // Toggle auth container
            authLink.addEventListener('click', function(e) {
                e.preventDefault();
                document.body.style.overflow = 'hidden';
                authContainer.style.display = 'flex';
            });
            
            // Close auth container when clicking outside
            authContainer.addEventListener('click', function(e) {
                if (e.target === authContainer) {
                    document.body.style.overflow = '';
                    authContainer.style.display = 'none';
                }
            });
            
            // Switch between login and signup
            authSwitchLink.addEventListener('click', function(e) {
                e.preventDefault();
                isLogin = !isLogin;
                
                if (isLogin) {
                    authTitle.textContent = 'Sign In';
                    authSubmitBtn.textContent = 'Sign In';
                    authSwitchText.textContent = 'Don\'t have an account? ';
                    authSwitchLink.textContent = 'Sign Up';
                } else {
                    authTitle.textContent = 'Create Account';
                    authSubmitBtn.textContent = 'Sign Up';
                    authSwitchText.textContent = 'Already have an account? ';
                    authSwitchLink.textContent = 'Sign In';
                }
            });
            
            // Form submission
            authForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                
                if (isLogin) {
                    // Login logic
                    alert(`Logged in as ${email}`);
                } else {
                    // Signup logic
                    alert(`Account created for ${email}`);
                }
                
                // Close auth container
                document.body.style.overflow = '';
                authContainer.style.display = 'none';
            });
            
            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 70,
                            behavior: 'smooth'
                        });
                        
                        // Close mobile menu if open
                        navLinks.classList.remove('active');
                    }
                });
            });
        });

        // Show perfume collection when category clicked
document.querySelectorAll('.perfume-category').forEach(category => {
    category.addEventListener('click', function(e) {
        if (e.target.classList.contains('explore-btn')) return;
        
        const categoryType = this.getAttribute('data-category');
        const collectionId = `${categoryType}-collection`;
        const collection = document.getElementById(collectionId);
        
        // Hide all collections first
        document.querySelectorAll('.perfume-collection').forEach(col => {
            col.classList.remove('active');
        });
        
        // Show selected collection
        if (collection) {
            collection.classList.add('active');
            window.scrollTo({
                top: collection.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Close collections when clicking outside (optional)
document.addEventListener('click', function(e) {
    if (!e.target.closest('.perfume-category') && !e.target.closest('.perfume-collection')) {
        document.querySelectorAll('.perfume-collection').forEach(col => {
            col.classList.remove('active');
        });
    }
});









// Add this to your existing JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Duplicate marquee items for seamless looping
    const marquees = document.querySelectorAll('.marquee-inner');
    marquees.forEach(marquee => {
        marquee.innerHTML += marquee.innerHTML;
    });
    
    // Pause animation on hover
    const marqueeContainers = document.querySelectorAll('.marquee');
    marqueeContainers.forEach(container => {
        container.addEventListener('mouseenter', function() {
            this.querySelector('.marquee-inner').style.animationPlayState = 'paused';
        });
        
        container.addEventListener('mouseleave', function() {
            this.querySelector('.marquee-inner').style.animationPlayState = 'running';
        });
    });
});






