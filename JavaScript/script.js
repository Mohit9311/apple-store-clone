const searchToggle = document.getElementById('searchToggle');
const searchBox = document.getElementById('searchBox');
const searchInput = document.getElementById('searchInput');
const productCards = document.querySelectorAll('.product-card');
const noResult = document.getElementById('noResult');

// Open or close search input
searchToggle.addEventListener('click', function () {
  searchBox.classList.toggle('active');
  if (searchBox.classList.contains('active')) {
    searchInput.focus();
  } else {
    searchInput.value = '';
    filterProducts('');
  }
});

// Prevent page reload on Enter key
searchBox.addEventListener('submit', function (event) {
  event.preventDefault();
});

// Filter products in real-time as user types
searchInput.addEventListener('input', function () {
  const query = searchInput.value.toLowerCase().trim();
  filterProducts(query);
});

function filterProducts(query) {
  let visibleCount = 0;

  productCards.forEach(function (card) {
    const productName = card.getAttribute('data-name').toLowerCase();
    
    if (productName.includes(query)) {
      card.style.display = 'block';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  if (visibleCount === 0) {
    noResult.style.display = 'block';
  } else {
    noResult.style.display = 'none';
  }
}

