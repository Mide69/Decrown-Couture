// Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// Auto slide
setInterval(nextSlide, 5000);

// Navigation buttons
document.querySelector('.next-btn').addEventListener('click', nextSlide);
document.querySelector('.prev-btn').addEventListener('click', prevSlide);

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Product Data (30 items)
const products = [
    { name: "Ankara Elegance Dress", category: "female", type: "traditional", price: "$299", image: "https://via.placeholder.com/280x250/DAA520/FFFFFF?text=Ankara+Dress" },
    { name: "Kente Royal Suit", category: "male", type: "traditional", price: "$450", image: "https://via.placeholder.com/280x250/8B4513/FFFFFF?text=Kente+Suit" },
    { name: "Modern Dashiki Shirt", category: "male", type: "modern", price: "$180", image: "https://via.placeholder.com/280x250/CD853F/FFFFFF?text=Dashiki+Shirt" },
    { name: "Adire Maxi Dress", category: "female", type: "traditional", price: "$320", image: "https://via.placeholder.com/280x250/A0522D/FFFFFF?text=Adire+Dress" },
    { name: "Contemporary Agbada", category: "male", type: "modern", price: "$380", image: "https://via.placeholder.com/280x250/DAA520/FFFFFF?text=Modern+Agbada" },
    { name: "Wax Print Jumpsuit", category: "female", type: "modern", price: "$250", image: "https://via.placeholder.com/280x250/8B4513/FFFFFF?text=Wax+Jumpsuit" },
    { name: "Traditional Boubou", category: "male", type: "traditional", price: "$420", image: "https://via.placeholder.com/280x250/CD853F/FFFFFF?text=Boubou" },
    { name: "Ankara Blazer Set", category: "female", type: "modern", price: "$350", image: "https://via.placeholder.com/280x250/A0522D/FFFFFF?text=Ankara+Blazer" },
    { name: "Mud Cloth Jacket", category: "male", type: "traditional", price: "$280", image: "https://via.placeholder.com/280x250/DAA520/FFFFFF?text=Mud+Cloth" },
    { name: "Kente Evening Gown", category: "female", type: "traditional", price: "$480", image: "https://via.placeholder.com/280x250/8B4513/FFFFFF?text=Kente+Gown" },
    { name: "Casual Ankara Shirt", category: "male", type: "modern", price: "$150", image: "https://via.placeholder.com/280x250/CD853F/FFFFFF?text=Casual+Ankara" },
    { name: "Batik Wrap Dress", category: "female", type: "traditional", price: "$220", image: "https://via.placeholder.com/280x250/A0522D/FFFFFF?text=Batik+Dress" },
    { name: "Executive Agbada", category: "male", type: "traditional", price: "$520", image: "https://via.placeholder.com/280x250/DAA520/FFFFFF?text=Executive+Agbada" },
    { name: "Ankara Pencil Skirt", category: "female", type: "modern", price: "$180", image: "https://via.placeholder.com/280x250/8B4513/FFFFFF?text=Pencil+Skirt" },
    { name: "Dashiki Polo", category: "male", type: "modern", price: "$120", image: "https://via.placeholder.com/280x250/CD853F/FFFFFF?text=Dashiki+Polo" },
    { name: "Traditional Wrapper Set", category: "female", type: "traditional", price: "$380", image: "https://via.placeholder.com/280x250/A0522D/FFFFFF?text=Wrapper+Set" },
    { name: "Kente Bow Tie Set", category: "male", type: "traditional", price: "$200", image: "https://via.placeholder.com/280x250/DAA520/FFFFFF?text=Bow+Tie+Set" },
    { name: "Ankara Crop Top", category: "female", type: "modern", price: "$90", image: "https://via.placeholder.com/280x250/8B4513/FFFFFF?text=Crop+Top" },
    { name: "Embroidered Kaftan", category: "male", type: "traditional", price: "$350", image: "https://via.placeholder.com/280x250/CD853F/FFFFFF?text=Kaftan" },
    { name: "Wax Print Midi Dress", category: "female", type: "modern", price: "$240", image: "https://via.placeholder.com/280x250/A0522D/FFFFFF?text=Midi+Dress" },
    { name: "Senator Suit", category: "male", type: "modern", price: "$400", image: "https://via.placeholder.com/280x250/DAA520/FFFFFF?text=Senator+Suit" },
    { name: "Ankara Peplum Top", category: "female", type: "modern", price: "$160", image: "https://via.placeholder.com/280x250/8B4513/FFFFFF?text=Peplum+Top" },
    { name: "Traditional Fila Hat", category: "male", type: "traditional", price: "$80", image: "https://via.placeholder.com/280x250/CD853F/FFFFFF?text=Fila+Hat" },
    { name: "Adire Kimono", category: "female", type: "traditional", price: "$280", image: "https://via.placeholder.com/280x250/A0522D/FFFFFF?text=Adire+Kimono" },
    { name: "Modern Dashiki Suit", category: "male", type: "modern", price: "$480", image: "https://via.placeholder.com/280x250/DAA520/FFFFFF?text=Dashiki+Suit" },
    { name: "Ankara Off-Shoulder", category: "female", type: "modern", price: "$200", image: "https://via.placeholder.com/280x250/8B4513/FFFFFF?text=Off+Shoulder" },
    { name: "Embroidered Agbada", category: "male", type: "traditional", price: "$600", image: "https://via.placeholder.com/280x250/CD853F/FFFFFF?text=Embroidered+Agbada" },
    { name: "Kente Headwrap Set", category: "female", type: "traditional", price: "$120", image: "https://via.placeholder.com/280x250/A0522D/FFFFFF?text=Headwrap+Set" },
    { name: "Contemporary Kaftan", category: "male", type: "modern", price: "$320", image: "https://via.placeholder.com/280x250/DAA520/FFFFFF?text=Modern+Kaftan" },
    { name: "Ankara Ball Gown", category: "female", type: "traditional", price: "$550", image: "https://via.placeholder.com/280x250/8B4513/FFFFFF?text=Ball+Gown" }
];

// Generate Products
function generateProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = `product-card ${product.category} ${product.type}`;
        productCard.innerHTML = `
            <div class="product-image" style="background-image: url('${product.image}')"></div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>Handcrafted with premium African fabrics</p>
                <div class="product-price">${product.price}</div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Filter Products
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        if (category === 'all' || card.classList.contains(category)) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// Filter Button Events
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        // Filter products
        const filter = btn.getAttribute('data-filter');
        filterProducts(filter);
    });
});

// Partners Slider Auto-scroll
function autoScrollPartners() {
    const partnersSlider = document.querySelector('.partners-slider');
    let scrollAmount = 0;
    const scrollStep = 1;
    const maxScroll = partnersSlider.scrollWidth - partnersSlider.clientWidth;
    
    setInterval(() => {
        if (scrollAmount >= maxScroll) {
            scrollAmount = 0;
        } else {
            scrollAmount += scrollStep;
        }
        partnersSlider.scrollLeft = scrollAmount;
    }, 30);
}

// Contact Form
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    e.target.reset();
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    generateProducts();
    autoScrollPartners();
});

// Scroll animations
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(139, 69, 19, 0.98)';
    } else {
        navbar.style.background = 'rgba(139, 69, 19, 0.95)';
    }
});

// CTA Button Actions
document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('#catalogue').scrollIntoView({
            behavior: 'smooth'
        });
    });
});