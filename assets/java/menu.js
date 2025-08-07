    document.addEventListener('DOMContentLoaded', function() {
            // Nomor WhatsApp untuk pemesanan (ganti dengan nomor Anda)
            const whatsappNumber = "6281344309059"; // Format internasional tanpa + atau 00
            
            // Tab functionality
            const tabs = document.querySelectorAll('.tab');
            const menuContents = document.querySelectorAll('.menu-content');
            
            tabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    // Remove active class from all tabs and contents
                    tabs.forEach(t => t.classList.remove('active'));
                    menuContents.forEach(c => c.classList.remove('active'));
                    
                    // Add active class to clicked tab
                    tab.classList.add('active');
                    
                    // Show corresponding content
                    const tabId = tab.getAttribute('data-tab');
                    document.getElementById(tabId).classList.add('active');
                });
            });
            
            // Size selection functionality
            const sizeOptions = document.querySelectorAll('.size-option');
            
            sizeOptions.forEach(option => {
                option.addEventListener('click', () => {
                    // Remove selected class from all options in the same group
                    const parent = option.parentElement;
                    parent.querySelectorAll('.size-option').forEach(opt => {
                        opt.classList.remove('selected');
                    });
                    
                    // Add selected class to clicked option
                    option.classList.add('selected');
                    
                    // Update price display
                    const price = option.getAttribute('data-price');
                    const priceElement = parent.parentElement.querySelector('.menu-item-price');
                    priceElement.textContent = `Rp ${parseInt(price).toLocaleString('id-ID')}`;
                });
            });
            
            // Order button functionality
            const orderButtons = document.querySelectorAll('.order-btn, .menu-item-btn');
            const notification = document.getElementById('notification');
            const notificationText = document.getElementById('notification-text');
            
            orderButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Get the item name and price
                    let itemName = '';
                    let itemPrice = '';
                    let selectedSize = '';
                    
                    if (button.classList.contains('order-btn')) {
                        // For featured items
                        const featuredItem = button.closest('.featured-item');
                        itemName = button.getAttribute('data-item');
                        itemPrice = button.getAttribute('data-price');
                    } else {
                        // For regular menu items
                        const menuItem = button.closest('.menu-item');
                        itemName = button.getAttribute('data-item');
                        
                        // Check if item has size options
                        const sizeOptionsContainer = menuItem.querySelector('.size-options');
                        if (sizeOptionsContainer) {
                            const selectedSizeOption = sizeOptionsContainer.querySelector('.size-option.selected');
                            selectedSize = selectedSizeOption.getAttribute('data-size');
                            itemPrice = selectedSizeOption.getAttribute('data-price');
                        } else {
                            itemPrice = button.getAttribute('data-price');
                        }
                    }
                    
                    // Create WhatsApp message
                    let message = `Halo, saya ingin memesan:\n\n`;
                    message += `*${itemName}*\n`;
                    
                    if (selectedSize) {
                        message += `Ukuran: ${selectedSize.charAt(0).toUpperCase() + selectedSize.slice(1)}\n`;
                    }
                    
                    message += `Harga: Rp ${parseInt(itemPrice).toLocaleString('id-ID')}\n\n`;
                    message += `Terima kasih.`;
                    
                    // Encode message for URL
                    const encodedMessage = encodeURIComponent(message);
                    
                    // Create WhatsApp URL
                    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
                    
                    // Open WhatsApp
                    window.open(whatsappURL, '_blank');
                    
                    // Show notification
                    notificationText.textContent = `Mengarahkan ke WhatsApp untuk memesan ${itemName}`;
                    notification.classList.add('show');
                    
                    // Hide notification after 3 seconds
                    setTimeout(() => {
                        notification.classList.remove('show');
                    }, 3000);
                });
            });
        });