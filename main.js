const OPTIONS = [
    { id: 'opt-1', label: 'Anjing laut' },
    { id: 'opt-2', label: 'Ulet bulu' },
    { id: 'opt-3', label: 'burung beo' },
    { id: 'opt-4', label: 'Bulu babi' },
    { id: 'opt-5', label: 'Kraken' },
    { id: 'opt-6', label: 'Lintah' },
    { id: 'opt-7', label: 'Kaki seribu' }
];

const dropdown = document.getElementById('myDropdown');
const control = document.getElementById('dropdownControl');
const menu = document.getElementById('dropdownMenu');
const label = document.getElementById('dropdownLabel');

let isOpen = false;
let selectedId = null;
let focusIndex = -1; 

function renderOptions() {
    menu.innerHTML = '';
    OPTIONS.forEach((opt, idx) => {
    const el = document.createElement('div');
    el.className = 'dropdown__option';
    el.setAttribute('role', 'option');
    el.setAttribute('data-id', opt.id);
    el.setAttribute('data-idx', idx);
    el.tabIndex = -1; 
    el.textContent = opt.label;
    if (opt.id === selectedId) {
        el.classList.add('dropdown__option--selected');
        el.setAttribute('aria-selected', 'true');
    } else {
        el.setAttribute('aria-selected', 'false');
    }

    el.addEventListener('click', (e) => {
        e.stopPropagation();
        selectOptionById(opt.id);
        closeDropdown();
    });

    el.addEventListener('mouseenter', () => {
        clearFocusFromOptions();
        focusIndex = idx;
        el.classList.add('dropdown__option--focus');
    });

    menu.appendChild(el);
    });
}

function openDropdown() {
    isOpen = true;
    dropdown.classList.add('open');
    dropdown.setAttribute('aria-expanded', 'true');
    const indexToFocus = OPTIONS.findIndex(o => o.id === selectedId);
    focusIndex = indexToFocus >= 0 ? indexToFocus : 0;
    focusOptionByIndex(focusIndex);
}

function closeDropdown() {
    isOpen = false;
    dropdown.classList.remove('open');
    dropdown.setAttribute('aria-expanded', 'false');
    clearFocusFromOptions();
    focusIndex = -1;
}

function toggleDropdown() {
    if (isOpen) closeDropdown();
    else openDropdown();
}

function selectOptionById(id) {
    selectedId = id;
    const item = OPTIONS.find(o => o.id === id);
    if (item) {
    label.className = 'dropdown__value';
    label.textContent = item.label;
    }
    renderOptions();
}

function focusOptionByIndex(idx) {
    clearFocusFromOptions();
    const optionEls = menu.querySelectorAll('.dropdown__option');
    if (optionEls[idx]) {
    optionEls[idx].classList.add('dropdown__option--focus');
    optionEls[idx].focus();
    focusIndex = idx;
    const el = optionEls[idx];
    const rect = el.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    if (rect.top < menuRect.top) el.scrollIntoView({ block: 'nearest' });
    if (rect.bottom > menuRect.bottom) el.scrollIntoView({ block: 'nearest' });
    }
}

function clearFocusFromOptions() {
    menu.querySelectorAll('.dropdown__option--focus')
    .forEach(x => x.classList.remove('dropdown__option--focus'));
}

control.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDropdown();
});

document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
    closeDropdown();
    }
});

dropdown.addEventListener('keydown', (e) => {
    const key = e.key;
    const optionCount = OPTIONS.length;

    if (key === 'ArrowDown') {
    e.preventDefault();
    if (!isOpen) {
        openDropdown();
    } else {
        focusIndex = (focusIndex + 1) % optionCount;
        focusOptionByIndex(focusIndex);
    }
    } else if (key === 'ArrowUp') {
    e.preventDefault();
    if (!isOpen) {
        openDropdown();
    } else {
        focusIndex = (focusIndex - 1 + optionCount) % optionCount;
        focusOptionByIndex(focusIndex);
    }
    } else if (key === 'Enter') {
    e.preventDefault();
    if (!isOpen) {
        openDropdown();
    } else if (focusIndex >= 0) {
        const id = OPTIONS[focusIndex].id;
        selectOptionById(id);
        closeDropdown();
    }
    } else if (key === 'Escape') {
    if (isOpen) {
        e.preventDefault();
        closeDropdown();
    }
    } else if (key.length === 1 && /^[a-zA-Z0-9]$/.test(key)) {
    const q = key.toLowerCase();
    const idx = OPTIONS.findIndex(o => o.label.toLowerCase().startsWith(q));
    if (idx >= 0) {
        focusOptionByIndex(idx);
    }
    }
});

renderOptions();

dropdown.setAttribute('aria-label', 'Custom dropdown: pilih item');