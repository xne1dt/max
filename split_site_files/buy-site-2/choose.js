function increaseQuantity(type) {
    let df = parseInt(document.getElementById('df-quantity').textContent) || 0;
    let fz = parseInt(document.getElementById('fz-quantity').textContent) || 0;
    
    if (type === 'df' && df < 6) {
        if (df + 1 + fz <= 6) {
            df++;
            document.getElementById('df-quantity').textContent = df;
            updateTotal();
        }
    } else if (type === 'fz' && fz < 4) {
        if (df + fz + 1 <= 6) {
            fz++;
            document.getElementById('fz-quantity').textContent = fz;
            updateTotal();
        }
    }
}

function decreaseQuantity(type) {
    let element;
    switch(type) {
        case 'df':
            element = document.getElementById('df-quantity');
            break;
        case 'fz':
            element = document.getElementById('fz-quantity');
            break;
        default:
            return;
    }
    
    let current = parseInt(element.textContent);
    if (current > 0) {
        element.textContent = current - 1;
        updateTotal();
    }
}

function updateTotal() {
    let df = parseInt(document.getElementById('df-quantity').textContent) || 0;
    let fz = parseInt(document.getElementById('fz-quantity').textContent) || 0;
    let total = (df * 117) + (fz * 123);
    document.getElementById('total').textContent = total;
}

function proceedToPayment() {
    let total = document.getElementById('total').textContent;
    sessionStorage.setItem('totalAmount', total);
    window.location.href = '../buy-site-3/pay.html';
}