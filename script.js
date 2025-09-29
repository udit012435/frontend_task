
class BundleSelector {
    constructor() {
        this.bundles = document.querySelectorAll('.bundle-box');
        this.selectedBundle = null;
        this.init();
    }

    init() {
        this.bundles.forEach(bundle => {
            bundle.addEventListener('click', (e) => {
                // Don't trigger if clicking on dropdown
                if (e.target.closest('.dropdown')) return;

                this.selectBundle(bundle);
            });

            // Handle dropdown clicks
            const dropdowns = bundle.querySelectorAll('.dropdown-btn');
            dropdowns.forEach(dropdown => {
                dropdown.addEventListener('click', (e) => {
                    e.stopPropagation();
                    // Here you could add dropdown functionality
                    console.log('Dropdown clicked:', dropdown.textContent);
                });
            });
        });
    }

    selectBundle(selectedBundle) {
        const bundleId = selectedBundle.dataset.bundle;

        // If clicking the same bundle that's already expanded, collapse it
        if (this.selectedBundle === selectedBundle && selectedBundle.classList.contains('expanded')) {
            this.collapseAll();
            this.selectedBundle = null;
            return;
        }

        // Remove active/expanded state from all bundles
        this.bundles.forEach(bundle => {
            bundle.classList.remove('active', 'expanded');
        });

        // Add active state and expand selected bundle
        selectedBundle.classList.add('active', 'expanded');
        this.selectedBundle = selectedBundle;

        // Update total based on selection
        this.updateTotal(bundleId);

        // Scroll to show expanded content
        setTimeout(() => {
            selectedBundle.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 100);
    }

    collapseAll() {
        this.bundles.forEach(bundle => {
            bundle.classList.remove('active', 'expanded');
        });
    }

    updateTotal(bundleId) {
        const totalElement = document.querySelector('.total');
        const prices = {
            '1': 'DKK 195.00',
            '2': 'DKK 345.00',
            '3': 'DKK 528.00'
        };

        totalElement.textContent = `Total : ${prices[bundleId] || 'DKK 360.00'}`;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BundleSelector();
});

// Handle Add to Cart button
document.querySelector('.add-to-cart').addEventListener('click', () => {
    const activeBundle = document.querySelector('.bundle-box.active');
    if (activeBundle) {
        const bundleType = activeBundle.querySelector('h3').textContent;
        alert(`Added ${bundleType} to cart!`);
    } else {
        alert('Please select a bundle first!');
    }
});

// Close expanded bundle when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.bundle-box')) {
        document.querySelectorAll('.bundle-box.expanded').forEach(bundle => {
            bundle.classList.remove('expanded');
            if (!bundle.classList.contains('active')) {
                // Only remove active if not the selected bundle
            }
        });
    }
});
