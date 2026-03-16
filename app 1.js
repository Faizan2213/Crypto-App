// Simple routing logic to switch between screens
function switchPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Update bottom nav active state
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));

    if (pageId === 'page-dashboard') {
        document.getElementById('nav-dash').classList.add('active');
    } else if (pageId === 'page-insights') {
        document.getElementById('nav-markets').classList.add('active');
    }
}

// Optional: Add simple interactivity to list items to feel more native
document.addEventListener('DOMContentLoaded', () => {
    const assets = document.querySelectorAll('.asset-item');
    assets.forEach(asset => {
        asset.addEventListener('mousedown', () => {
            // Add a ripple or visual click effect
            asset.style.transform = 'scale(0.98)';
        });
        asset.addEventListener('mouseup', () => {
            asset.style.transform = '';
        });
        asset.addEventListener('mouseleave', () => {
            asset.style.transform = '';
        });
    });
});

// Dynamic Coin Detail Screen
function openCoinDetail(name, symbol, price, change, isPositive) {
    // Navigate to page
    switchPage('page-coin-detail');

    // Update contents
    document.getElementById('detail-title').textContent = name;
    document.getElementById('detail-symbol').textContent = symbol;
    document.getElementById('detail-price').textContent = price;

    const changeEl = document.getElementById('detail-change');
    changeEl.textContent = change + ' (1d)';

    const chartLine = document.getElementById('chart-line-path');
    const gradStop1 = document.getElementById('gradient-stop-1');
    const gradStop2 = document.getElementById('gradient-stop-2');

    if (isPositive) {
        changeEl.className = 'asset-change positive';
        changeEl.style.fontSize = '16px';
        chartLine.setAttribute('stroke', '#00ff66');
        gradStop1.setAttribute('stop-color', '#00ff66');
        gradStop2.setAttribute('stop-color', '#00ff66');

        // Positive trending chart path
        chartLine.setAttribute('d', 'M0,100 Q40,110 80,80 T160,70 T240,40 T320,60 T400,20');
        document.querySelector('.chart-area-path').setAttribute('d', 'M0,150 L0,100 Q40,110 80,80 T160,70 T240,40 T320,60 T400,20 L400,150 Z');
    } else {
        changeEl.className = 'asset-change negative';
        changeEl.style.fontSize = '16px';
        chartLine.setAttribute('stroke', '#ff3366');
        gradStop1.setAttribute('stop-color', '#ff3366');
        gradStop2.setAttribute('stop-color', '#ff3366');

        // Negative trending chart path
        chartLine.setAttribute('d', 'M0,40 Q40,30 80,60 T160,70 T240,100 T320,80 T400,120');
        document.querySelector('.chart-area-path').setAttribute('d', 'M0,150 L0,40 Q40,30 80,60 T160,70 T240,100 T320,80 T400,120 L400,150 Z');
    }

    document.getElementById('btn-buy').textContent = 'Buy ' + symbol;
    document.getElementById('btn-sell').textContent = 'Sell ' + symbol;
}
