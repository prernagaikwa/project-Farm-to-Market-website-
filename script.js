<script>
  document.addEventListener('DOMContentLoaded', () => {
    // Handle "Add to Cart" button (future functionality)
    const addToCartButton = document.querySelector('.btn');
    if (addToCartButton) {
      addToCartButton.addEventListener('click', () => {
        alert('Added to cart!');
      });
    }

    // Popup close logic
    const popup = document.getElementById('popup');
    const popupClose = document.getElementById('popup-close');

    if (popupClose) {
      popupClose.addEventListener('click', () => {
        popup.style.display = 'none';
      });
    }

    window.addEventListener('click', (e) => {
      if (e.target.id === 'popup') {
        popup.style.display = 'none';
      }
    });
  });

  // Function for showing popup when link is clicked
  function showPopup(page) {
    const title = document.getElementById('popup-title');
    const message = document.getElementById('popup-message');
    const popup = document.getElementById('popup');

    if (title && message && popup) {
      title.textContent = page + ' Section';
      message.textContent = 'You clicked on the ' + page + ' link. Add your preview or action here.';
      popup.style.display = 'flex';
    }
  }
</script>
