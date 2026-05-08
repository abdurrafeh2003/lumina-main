// Course Data
const courses = [
    {
        id: 1,
        title: "Full-Stack Web Development Masterclass",
        instructor: "Alex Rivera",
        price: 99.99,
        discount: 25,
        tag: "Development",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
        rating: 4.8
    },
    {
        id: 2,
        title: "UI/UX Design: From Zero to Pro",
        instructor: "Sarah Chen",
        price: 84.99,
        discount: 20,
        tag: "Design",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
        rating: 4.9
    },
    {
        id: 3,
        title: "Artificial Intelligence & Machine Learning",
        instructor: "Dr. James Wilson",
        price: 129.99,
        discount: 30,
        tag: "Data Science",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
        rating: 4.7
    },
    {
        id: 4,
        title: "Mobile App Development with Flutter",
        instructor: "Maria Garcia",
        price: 79.99,
        discount: 15,
        tag: "Development",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
        rating: 4.6
    },
    {
        id: 5,
        title: "Advanced Python for Automation",
        instructor: "Kevin Smith",
        price: 59.99,
        discount: 10,
        tag: "Programming",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        rating: 4.8
    },
    {
        id: 6,
        title: "Digital Marketing Strategy 2026",
        instructor: "Emma Thompson",
        price: 49.99,
        discount: 5,
        tag: "Business",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        rating: 4.5
    },
    {
        id: 7,
        title: "Cybersecurity Essentials",
        instructor: "Priya Nair",
        price: 69.99,
        discount: 18,
        tag: "Security",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
        rating: 4.7
    },
    {
        id: 8,
        title: "Cloud Engineering with AWS",
        instructor: "Jordan Lee",
        price: 119.99,
        discount: 22,
        tag: "Cloud",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
        rating: 4.9
    },
    {
        id: 9,
        title: "Product Management Accelerator",
        instructor: "Amina Yusuf",
        price: 69.99,
        discount: 12,
        tag: "Business",
        image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=800&q=80",
        rating: 4.6
    }
];

// State Management
let cart = JSON.parse(localStorage.getItem('lumina_cart')) || [];

// DOM Elements
const courseContainer = document.getElementById('course-container');
const cartToggle = document.getElementById('cart-toggle');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.getElementById('cart-count');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCourses();
    updateCartUI();
    setupEventListeners();
});

function setupEventListeners() {
    // Cart Toggle
    cartToggle.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', toggleCart);
    overlay.addEventListener('click', toggleCart);

    // Sticky Nav Effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('main-nav');
        if (window.scrollY > 50) {
            nav.style.padding = '0.5rem 0';
            nav.style.background = 'rgba(10, 10, 12, 0.95)';
        } else {
            nav.style.padding = '1rem 0';
            nav.style.background = 'rgba(10, 10, 12, 0.8)';
        }
    });
}

function toggleCart() {
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('active') ? 'hidden' : 'auto';
}

function getRatingStars(rating) {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(rating) ? '★' : '☆').join('');
}

function renderCourses() {
    courseContainer.innerHTML = courses.map(course => {
        const discountedPrice = course.discount ? course.price * (1 - course.discount / 100) : course.price;
        return `
        <div class="course-card fade-in">
            ${course.discount ? `<span class="discount-badge">${course.discount}% OFF</span>` : ''}
            <img src="${course.image}" alt="${course.title}" class="course-image">
            <div class="course-body">
                <span class="course-tag">${course.tag}</span>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">By ${course.instructor}</p>
                <div class="course-rating">
                    <span class="rating-stars">${getRatingStars(course.rating)}</span>
                    <span class="rating-value">${course.rating.toFixed(1)}</span>
                </div>
                <div class="course-meta">
                    <div class="price-block">
                        ${course.discount ? `<span class="course-price course-price-old">$${course.price.toFixed(2)}</span>` : ''}
                        <span class="course-price">$${discountedPrice.toFixed(2)}</span>
                    </div>
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${course.id})">Enroll Now</button>
                </div>
            </div>
        </div>
    `;
    }).join('');
}

window.addToCart = (id) => {
    const course = courses.find(c => c.id === id);
    if (course && !cart.find(item => item.id === id)) {
        cart.push(course);
        saveCart();
        updateCartUI();
        showNotification(`${course.title} added to cart!`);
    } else {
        showNotification('Course already in cart', 'warning');
    }
};

window.removeFromCart = (id) => {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
};

function saveCart() {
    localStorage.setItem('lumina_cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update Count
    cartCountElement.textContent = cart.length;

    // Render Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <span class="cart-item-price">$${item.price}</span>
                    <br>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `).join('');
    }

    // Update Total
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotalElement.textContent = `$${total.toFixed(2)}`;
}

function showNotification(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    // Quick style for toast
    Object.assign(toast.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: type === 'success' ? 'var(--primary)' : '#f59e0b',
        color: 'white',
        padding: '1rem 2rem',
        borderRadius: '10px',
        zIndex: '3000',
        boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
        animation: 'fadeIn 0.3s ease-out'
    });

    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.5s';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}
