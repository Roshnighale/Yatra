const WISHLIST_KEY = 'yatra_wishlist';

function getWishlist() {
    try {
        return JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
    } catch (error) {
        console.error('Wishlist parse error', error);
        return [];
    }
}

function saveWishlist(items) {
    const unique = Array.isArray(items) ? items : [];
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(unique));
}

function isInWishlist(id) {
    const list = getWishlist();
    return list.some(item => Number(item.id) === Number(id));
}

function addToWishlist(item) {
    if (!item || item.id == null) return;

    const list = getWishlist();
    if (list.some(v => Number(v.id) === Number(item.id))) return;

    const payload = {
        id: Number(item.id),
        name: item.name || '',
        description: item.description || '',
        image: item.image || '',
    };
    list.push(payload);
    saveWishlist(list);
    return payload;
}

function removeFromWishlist(id) {
    const list = getWishlist().filter(item => Number(item.id) !== Number(id));
    saveWishlist(list);
    return list;
}

function toggleWishlist(item) {
    if (isInWishlist(item.id)) {
        removeFromWishlist(item.id);
        return false;
    }
    addToWishlist(item);
    return true;
}

function updateWishlistButton(button, trekId) {
    if (!button) return;

    if (isInWishlist(trekId)) {
        button.classList.remove('text-gray-500');
        button.classList.add('text-red-500');
        button.innerHTML = '<i class="fas fa-heart"></i> Saved';
    } else {
        button.classList.remove('text-red-500');
        button.classList.add('text-gray-500');
        button.innerHTML = '<i class="far fa-heart"></i> Save';
    }
}

function renderWishlistList(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const list = getWishlist();
    container.innerHTML = '';

    if (!list.length) {
        container.innerHTML = '<div class="text-center py-16 text-gray-500">No saved treks yet. Use the ❤️ button on any trek to save it.</div>';
        return;
    }

    const grid = document.createElement('div');
    grid.className = 'grid grid-cols-1 md:grid-cols-3 gap-8';

    list.forEach(item => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-lg shadow-md overflow-hidden';

        card.innerHTML = `
            <div class="h-44 overflow-hidden">
                <img src="${item.image || 'https://via.placeholder.com/400x250?text=No+Image'}" alt="${item.name}" class="w-full h-full object-cover">
            </div>
            <div class="p-6">
                <h3 class="text-xl font-bold text-gray-800 mb-2">${item.name}</h3>
                <p class="text-gray-600 mb-4">${item.description || 'Saved trek destination.'}</p>
                <div class="flex justify-between items-center">
                    <a href="details.html?id=${item.id}" class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-300">Details</a>
                    <button class="wishlist-remove-btn text-red-500 font-semibold hover:text-red-700" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });

    container.appendChild(grid);

    container.querySelectorAll('.wishlist-remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            removeFromWishlist(id);
            renderWishlistList(containerId);
        });
    });
}
