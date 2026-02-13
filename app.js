// Load dan render products dari JSON
async function loadProducts() {
  try {
    const response = await fetch('./data/products.json');
    const data = await response.json();
    renderProducts(data.items);
    setupFilters(data.items);
  } catch (error) {
    console.error('Error loading products:', error);
  }
}

// Render products ke grid
function renderProducts(products) {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  
  grid.innerHTML = products.map((product, index) => {
    const delay = (index % 3) + 1; // 1, 2, 3 pattern untuk animation
    const colorMap = {
      'magenta': { bg: 'shadow-magenta/5', text: 'text-magenta', bgTag: 'bg-magenta/10', hover: 'hover:bg-magenta' },
      'cyan': { bg: 'shadow-cyan/5', text: 'text-cyan', bgTag: 'bg-cyan/10', hover: 'hover:bg-cyan' },
      'yellow': { bg: 'shadow-yellow/5', text: 'text-yellow-600', bgTag: 'bg-yellow/20 text-yellow-700', hover: 'hover:bg-yellow' }
    };
    
    const colors = colorMap[product.warna] || colorMap['magenta'];
    const formattedPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(product.harga);
    
    const categoryLabel = {
      'gantungan': 'Gantungan Kunci',
      'banner': 'Banner',
      'desain': 'Desain',
      'merchandise': 'Merchandise'
    }[product.kategori] || product.kategori;
    
    return `
      <div class="product-card bg-white rounded-3xl overflow-hidden shadow-lg ${colors.bg} reveal reveal-delay-${delay}" data-category="${product.kategori}">
        <div class="aspect-square bg-gradient-to-br from-${product.warna}/20 to-${product.warna === 'yellow' ? 'magenta' : 'cyan'}/20 relative overflow-hidden">
          ${product.gambar ? 
            `<img src="${product.gambar}" alt="${product.nama}" class="w-full h-full object-cover">` :
            `<div class="absolute inset-0 flex items-center justify-center">${product.icon || ''}</div>`
          }
        </div>
        <div class="p-5">
          <div class="inline-block px-3 py-1 ${colors.bgTag} ${colors.text} text-xs font-semibold rounded-full mb-2">${categoryLabel}</div>
          <h3 class="font-display font-semibold text-lg text-dark mb-1">${product.nama}</h3>
          <p class="text-gray text-sm mb-3">${product.deskripsi}</p>
          <div class="flex items-center justify-between">
            <span class="font-display font-bold text-xl ${colors.text}">${formattedPrice}</span>
            <button class="w-10 h-10 ${colors.bgTag.split(' ')[0]} ${colors.hover} ${colors.text} hover:text-white rounded-xl flex items-center justify-center transition-all" onclick="alert('Hubungi kami untuk order: ${product.nama}')">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  // Trigger reveal animation
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
  }, 100);
}

// Setup filter functionality
function setupFilters(products) {
  const filterBtns = document.querySelectorAll('.filter-btn');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.dataset.filter;
      
      // Filter products
      if (filter === 'semua') {
        renderProducts(products);
      } else {
        const filtered = products.filter(p => p.kategori === filter);
        renderProducts(filtered);
      }
    });
  });
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadProducts);
} else {
  loadProducts();
}
