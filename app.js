// Art Gallery Application JavaScript

// Sample artworks data
const artworks = [
    {
        id: 1,
        title: "Mona Lisa",
        artist: "Leonardo da Vinci",
        year: 1503,
        category: "Renaissance",
        description: "The most famous portrait in the world, depicting a woman with an enigmatic smile. Housed in the Louvre Museum in Paris.",
        image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/800px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg",
        similar_works: ["The Last Supper", "Ginevra de' Benci", "Lady with an Ermine"]
    },
    {
        id: 2,
        title: "The Starry Night",
        artist: "Vincent van Gogh",
        year: 1889,
        category: "Post-Impressionism",
        description: "An iconic painting showing a swirling night sky over a village, painted from memory during van Gogh's stay at an asylum in Saint-Rémy.",
        image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1200px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
        similar_works: ["Sunflowers", "Irises", "Café Terrace at Night"]
    },
    {
        id: 3,
        title: "The Kiss",
        artist: "Gustav Klimt",
        year: 1908,
        category: "Art Nouveau",
        description: "A masterpiece of the Vienna Secession movement, depicting a couple embracing in elaborate gold-colored robes with geometric patterns.",
        image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Gustav_Klimt_016.jpg/800px-Gustav_Klimt_016.jpg",
        similar_works: ["The Tree of Life", "Portrait of Adele Bloch-Bauer I", "Judith and the Head of Holofernes"]
    },
    {
        id: 4,
        title: "Girl with a Pearl Earring",
        artist: "Johannes Vermeer",
        year: 1665,
        category: "Dutch Golden Age",
        description: "Often called the 'Mona Lisa of the North,' this intimate portrait features a girl wearing an exotic dress and a large pearl earring.",
        image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/1665_Girl_with_a_Pearl_Earring.jpg/800px-1665_Girl_with_a_Pearl_Earring.jpg",
        similar_works: ["The Milkmaid", "View of Delft", "The Concert"]
    },
    {
        id: 5,
        title: "The Scream",
        artist: "Edvard Munch",
        year: 1893,
        category: "Expressionism",
        description: "An iconic image of modern anxiety and alienation, showing a figure with an agonized expression against a tumultuous orange sky.",
        image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg/800px-Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg",
        similar_works: ["The Madonna", "Vampire", "The Dance of Life"]
    },
    {
        id: 6,
        title: "The Birth of Venus",
        artist: "Sandro Botticelli",
        year: 1486,
        category: "Renaissance",
        description: "A masterpiece depicting the goddess Venus emerging from the sea as a fully grown woman, arriving at the shore after her birth.",
        image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg/1200px-Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg",
        similar_works: ["Primavera", "The Annunciation", "Madonna of the Magnificat"]
    },
    {
        id: 7,
        title: "Water Lilies",
        artist: "Claude Monet",
        year: 1919,
        category: "Impressionism",
        description: "Part of a series of approximately 250 oil paintings depicting Monet's flower garden at Giverny, capturing the play of light on water.",
        image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Claude_Monet_-_Water_Lilies_-_1906%2C_Ryerson.jpg/1200px-Claude_Monet_-_Water_Lilies_-_1906%2C_Ryerson.jpg",
        similar_works: ["Impression, Sunrise", "Woman with a Parasol", "The Japanese Bridge"]
    },
    {
        id: 8,
        title: "The Persistence of Memory",
        artist: "Salvador Dalí",
        year: 1931,
        category: "Surrealism",
        description: "One of the most recognizable works of Surrealism, featuring melting clocks in a dreamlike landscape, exploring concepts of time and reality.",
        image_url: "https://upload.wikimedia.org/wikipedia/en/d/dd/The_Persistence_of_Memory.jpg",
        similar_works: ["The Elephants", "Swans Reflecting Elephants", "The Burning Giraffe"]
    },
    {
        id: 9,
        title: "The Creation of Adam",
        artist: "Michelangelo",
        year: 1512,
        category: "Renaissance",
        description: "A fresco painting on the ceiling of the Sistine Chapel, depicting God giving life to Adam, the first man, with their fingers nearly touching.",
        image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg/1200px-Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg",
        similar_works: ["The Last Judgment", "David", "Pietà"]
    },
    {
        id: 10,
        title: "Guernica",
        artist: "Pablo Picasso",
        year: 1937,
        category: "Cubism",
        description: "A powerful anti-war painting created in response to the bombing of Guernica during the Spanish Civil War, showing the tragedies of war.",
        image_url: "https://upload.wikimedia.org/wikipedia/en/thumb/7/74/PicassoGuernica.jpg/1200px-PicassoGuernica.jpg",
        similar_works: ["Les Demoiselles d'Avignon", "The Weeping Woman", "The Old Guitarist"]
    }
];

// Application state (in-memory storage)
const appState = {
    currentUser: null,
    users: [], // Store registered users
    currentArtwork: null,
    filteredArtworks: artworks.slice(),
    currentPage: 'login'
};

// DOM Elements
const pages = {
    login: document.getElementById('loginPage'),
    signup: document.getElementById('signupPage'),
    home: document.getElementById('homePage'),
    gallery: document.getElementById('galleryPage'),
    artDetail: document.getElementById('artDetailPage')
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    handleRouting();
});

// Initialize application
function initializeApp() {
    // Hide all pages initially
    Object.values(pages).forEach(page => {
        if (page) page.style.display = 'none';
    });
    
    // Show login page by default
    showPage('login');
    
    // Handle initial route
    const hash = window.location.hash.slice(1) || 'login';
    handleRoute(hash);
}

// Setup event listeners
function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const categoryFilter = document.getElementById('categoryFilter');
    
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }
    if (categoryFilter) {
        categoryFilter.addEventListener('change', handleFilter);
    }
    
    // Hash change event for routing
    window.addEventListener('hashchange', handleRouting);
    
    // Prevent default link behavior and handle routing
    document.addEventListener('click', function(e) {
        if (e.target.matches('a[href^="#"]')) {
            e.preventDefault();
            const hash = e.target.getAttribute('href').slice(1);
            navigateToPage(hash);
        }
    });
}

// Handle routing
function handleRouting() {
    const hash = window.location.hash.slice(1) || 'login';
    handleRoute(hash);
}

function handleRoute(hash) {
    const parts = hash.split('/');
    const page = parts[0];
    
    // Check if user is authenticated for protected routes
    if (!appState.currentUser && ['home', 'gallery', 'art'].includes(page)) {
        navigateToPage('login');
        showToast('Please login to access the gallery', 'warning');
        return;
    }
    
    switch (page) {
        case 'login':
            showPage('login');
            break;
        case 'signup':
            showPage('signup');
            break;
        case 'home':
            showPage('home');
            updateNavigation();
            break;
        case 'gallery':
            showPage('gallery');
            renderArtworks();
            updateNavigation();
            break;
        case 'art':
            if (parts[1]) {
                const artId = parseInt(parts[1]);
                showArtDetail(artId);
                updateNavigation();
            } else {
                navigateToPage('gallery');
            }
            break;
        default:
            if (appState.currentUser) {
                navigateToPage('home');
            } else {
                navigateToPage('login');
            }
    }
}

// Show specific page
function showPage(pageKey) {
    showLoading(true);
    
    setTimeout(() => {
        // Hide all pages
        Object.values(pages).forEach(page => {
            if (page) {
                page.style.display = 'none';
                page.classList.remove('active');
            }
        });
        
        // Show requested page
        const page = pages[pageKey];
        if (page) {
            page.style.display = 'block';
            setTimeout(() => page.classList.add('active'), 50);
        }
        
        // Show/hide navigation and footer
        const nav = document.getElementById('mainNav');
        const footer = document.getElementById('mainFooter');
        
        if (['home', 'gallery', 'artDetail'].includes(pageKey) && appState.currentUser) {
            nav.style.display = 'block';
            footer.style.display = 'block';
        } else {
            nav.style.display = 'none';
            footer.style.display = 'none';
        }
        
        appState.currentPage = pageKey;
        showLoading(false);
    }, 300);
}

// Navigation functions
function navigateToPage(page) {
    window.location.hash = page;
}

function updateNavigation() {
    const navUsername = document.getElementById('navUsername');
    if (navUsername && appState.currentUser) {
        navUsername.textContent = appState.currentUser.fullName || appState.currentUser.username;
    }
}

// Authentication functions
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const alertDiv = document.getElementById('loginAlert');
    
    // Basic validation
    if (!username || !password) {
        showAlert(alertDiv, 'Please fill in all fields', 'danger');
        return;
    }
    
    // Check if user exists (for demo purposes, accept any non-empty credentials)
    const user = appState.users.find(u => u.username === username && u.password === password) || {
        username: username,
        fullName: username,
        email: username + '@demo.com'
    };
    
    if (user) {
        appState.currentUser = user;
        showToast('Login successful!', 'success');
        navigateToPage('home');
        
        // Clear form
        document.getElementById('loginForm').reset();
        hideAlert(alertDiv);
    } else {
        showAlert(alertDiv, 'Invalid credentials', 'danger');
    }
}

function handleSignup(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('signupFullName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const username = document.getElementById('signupUsername').value.trim();
    const password = document.getElementById('signupPassword').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
    const alertDiv = document.getElementById('signupAlert');
    
    // Validation
    if (!fullName || !email || !username || !password || !confirmPassword) {
        showAlert(alertDiv, 'Please fill in all fields', 'danger');
        return;
    }
    
    if (password !== confirmPassword) {
        showAlert(alertDiv, 'Passwords do not match', 'danger');
        return;
    }
    
    if (password.length < 6) {
        showAlert(alertDiv, 'Password must be at least 6 characters long', 'danger');
        return;
    }
    
    // Check if user already exists
    if (appState.users.some(u => u.username === username || u.email === email)) {
        showAlert(alertDiv, 'Username or email already exists', 'danger');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        fullName,
        email,
        username,
        password
    };
    
    appState.users.push(newUser);
    
    showToast('Account created successfully! Please login.', 'success');
    navigateToPage('login');
    
    // Clear form
    document.getElementById('signupForm').reset();
    hideAlert(alertDiv);
}

function logout() {
    appState.currentUser = null;
    navigateToPage('login');
    showToast('You have been logged out', 'info');
}

// Gallery functions
function renderArtworks(artworksToRender = appState.filteredArtworks) {
    const grid = document.getElementById('artworksGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (artworksToRender.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center py-5"><h3>No artworks found</h3><p>Try adjusting your search or filter.</p></div>';
        return;
    }
    
    artworksToRender.forEach(artwork => {
        const artworkCard = createArtworkCard(artwork);
        grid.appendChild(artworkCard);
    });
}

function createArtworkCard(artwork) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6';
    
    col.innerHTML = `
        <div class="artwork-card fade-in-up">
            <img src="${artwork.image_url}" alt="${artwork.title}" class="artwork-image" loading="lazy">
            <div class="card-body">
                <h5 class="artwork-title">${artwork.title}</h5>
                <p class="artwork-artist mb-2">${artwork.artist}</p>
                <p class="artwork-year mb-3">${artwork.year}</p>
                <span class="badge bg-primary mb-3">${artwork.category}</span>
                <div class="d-grid">
                    <a href="#art/${artwork.id}" class="btn btn-outline-primary">
                        <i class="fas fa-eye me-2"></i>View Details
                    </a>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

// Search and filter functions
function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    const categoryFilter = document.getElementById('categoryFilter').value;
    
    let filtered = artworks;
    
    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(artwork => 
            artwork.title.toLowerCase().includes(searchTerm) ||
            artwork.artist.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply category filter
    if (categoryFilter && categoryFilter !== 'all') {
        filtered = filtered.filter(artwork => artwork.category === categoryFilter);
    }
    
    appState.filteredArtworks = filtered;
    renderArtworks();
}

function handleFilter() {
    handleSearch(); // Reuse search logic
}

// Art detail functions
function showArtDetail(artId) {
    const artwork = artworks.find(art => art.id === artId);
    if (!artwork) {
        navigateToPage('gallery');
        return;
    }
    
    appState.currentArtwork = artwork;
    
    // Update page content
    document.getElementById('artDetailImage').src = artwork.image_url;
    document.getElementById('artDetailImage').alt = artwork.title;
    document.getElementById('artDetailTitle').textContent = artwork.title;
    document.getElementById('artDetailArtist').textContent = artwork.artist;
    document.getElementById('artDetailYear').textContent = artwork.year;
    document.getElementById('artDetailCategory').textContent = artwork.category;
    document.getElementById('artDetailDescription').textContent = artwork.description;
    document.getElementById('breadcrumbTitle').textContent = artwork.title;
    
    // Update navigation buttons
    updateArtNavigation(artId);
    
    // Render similar artworks
    renderSimilarArtworks(artwork);
    
    showPage('artDetail');
}

function updateArtNavigation(currentId) {
    const currentIndex = artworks.findIndex(art => art.id === currentId);
    const prevBtn = document.getElementById('prevArtBtn');
    const nextBtn = document.getElementById('nextArtBtn');
    
    if (prevBtn) {
        if (currentIndex > 0) {
            prevBtn.style.display = 'inline-block';
            prevBtn.onclick = () => navigateToPage(`art/${artworks[currentIndex - 1].id}`);
        } else {
            prevBtn.style.display = 'none';
        }
    }
    
    if (nextBtn) {
        if (currentIndex < artworks.length - 1) {
            nextBtn.style.display = 'inline-block';
            nextBtn.onclick = () => navigateToPage(`art/${artworks[currentIndex + 1].id}`);
        } else {
            nextBtn.style.display = 'none';
        }
    }
}

function navigateArt(direction) {
    if (!appState.currentArtwork) return;
    
    const currentIndex = artworks.findIndex(art => art.id === appState.currentArtwork.id);
    let newIndex;
    
    if (direction === 'prev') {
        newIndex = currentIndex - 1;
    } else if (direction === 'next') {
        newIndex = currentIndex + 1;
    }
    
    if (newIndex >= 0 && newIndex < artworks.length) {
        navigateToPage(`art/${artworks[newIndex].id}`);
    }
}

function renderSimilarArtworks(currentArtwork) {
    const container = document.getElementById('similarArtworks');
    if (!container) return;
    
    // Find artworks in the same category (excluding current)
    const similarArtworks = artworks
        .filter(art => art.category === currentArtwork.category && art.id !== currentArtwork.id)
        .slice(0, 3);
    
    if (similarArtworks.length === 0) {
        container.innerHTML = '<div class="col-12"><p class="text-muted">No similar artworks found in this category.</p></div>';
        return;
    }
    
    container.innerHTML = '';
    
    similarArtworks.forEach(artwork => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-sm-6';
        
        col.innerHTML = `
            <a href="#art/${artwork.id}" class="similar-artwork text-decoration-none">
                <img src="${artwork.image_url}" alt="${artwork.title}" loading="lazy">
                <h6 class="fw-bold">${artwork.title}</h6>
                <p class="text-muted small mb-0">${artwork.artist}, ${artwork.year}</p>
            </a>
        `;
        
        container.appendChild(col);
    });
}

// Utility functions
function showAlert(element, message, type) {
    if (!element) return;
    
    element.className = `alert alert-${type}`;
    element.textContent = message;
    element.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(() => hideAlert(element), 5000);
}

function hideAlert(element) {
    if (element) {
        element.style.display = 'none';
    }
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast || !toastMessage) return;
    
    // Update toast content
    toastMessage.textContent = message;
    
    // Update toast header based on type
    const toastHeader = toast.querySelector('.toast-header');
    const icon = toastHeader.querySelector('i');
    
    // Reset classes
    icon.className = 'me-2';
    
    switch (type) {
        case 'success':
            icon.className += ' fas fa-check-circle text-success';
            break;
        case 'error':
        case 'danger':
            icon.className += ' fas fa-exclamation-circle text-danger';
            break;
        case 'warning':
            icon.className += ' fas fa-exclamation-triangle text-warning';
            break;
        default:
            icon.className += ' fas fa-info-circle text-primary';
    }
    
    // Show toast
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
}

function showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = show ? 'flex' : 'none';
    }
}

// Initialize search functionality on page load
window.addEventListener('load', function() {
    // Set up search input event listeners
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSearch();
            }
        });
    }
});

// Export functions for global access (if needed)
window.logout = logout;
window.navigateArt = navigateArt;