const mbgInput = document.getElementById('mbg');
const idrInput = document.getElementById('idr');

const RATE = 1200000000000; // 1 Hari MBG = 1.2 Trillion IDR

// Function to format IDR with thousands separator
function formatIDR(value) {
    if (isNaN(value)) return '0';
    return new Intl.NumberFormat('id-ID', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }).format(value);
}

// Function to parse formatted IDR back to number
function parseIDR(formattedValue) {
    // Remove dots (thousands separator) and replace comma with dot (decimal separator for parsing if any)
    const cleanValue = formattedValue.replace(/\./g, '').replace(',', '.');
    return parseFloat(cleanValue);
}

// Convert MBG to IDR
mbgInput.addEventListener('input', () => {
    const mbgValue = parseFloat(mbgInput.value);
    
    if (isNaN(mbgValue) || mbgValue === 0) {
        idrInput.value = '';
        return;
    }

    const idrValue = mbgValue * RATE;
    idrInput.value = formatIDR(idrValue);
});

// Convert IDR to MBG
idrInput.addEventListener('input', (e) => {
    // Get cursor position to maintain it after formatting
    let cursorPosition = e.target.selectionStart;
    
    const rawValue = idrInput.value;
    const numericValue = parseIDR(rawValue);

    if (isNaN(numericValue) || numericValue === 0) {
        mbgInput.value = '';
        idrInput.value = '';
        return;
    }

    // Update MBG
    const mbgValue = numericValue / RATE;
    mbgInput.value = mbgValue % 1 === 0 ? mbgValue : mbgValue.toFixed(10).replace(/\.?0+$/, '');

    // Re-format IDR input and restore cursor
    const previousLength = idrInput.value.length;
    idrInput.value = formatIDR(numericValue);
    const newLength = idrInput.value.length;
    
    // Adjust cursor position if length changed due to separator additions
    cursorPosition += (newLength - previousLength);
    idrInput.setSelectionRange(cursorPosition, cursorPosition);
});

// Allow only numbers and separators in IDR input
idrInput.addEventListener('keypress', (e) => {
    if (!/[0-9,\.]/.test(e.key)) {
        e.preventDefault();
    }
});
