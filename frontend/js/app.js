const views = {
    home: 'home.html', catalog: 'catalog.html', categories: 'categories.html', book: 'book.html',
    cart: 'cart.html', login: 'login.html', register: 'register.html', orders: 'orders.html',
    profile: 'profile.html', admin: 'admin.html'
};
const app = document.querySelector('#app');
const tokenKey = 'onlineBookstoreToken';
const userKey = 'onlineBookstoreUser';
const viewCache = new Map();
const basePath = window.location.pathname.replace(/frontend\/.*$/, '');
const apiBase = `${window.location.origin}${basePath}backend/`;
let books = [];
let categories = [];
const bookCovers = {
    'A Tale of Two Cities': 'assets/covers/a-tale-of-two-cities.jpg',
    'The Little Prince': 'assets/covers/the-little-prince.jpg',
    'The Da Vinci Code': 'assets/covers/the-da-vinci-code.jpg',
    'The Alchemist': 'assets/covers/the-alchemist.jpg',
    'Harry Potter and the Chamber of Secrets': 'assets/covers/harry-potter-chamber-of-secrets-user.png',
    'The Girl with the Dragon Tattoo': 'assets/covers/the-girl-with-the-dragon-tattoo.jpg',
    'The Name of the Rose': 'assets/covers/the-name-of-the-rose.jpg',
    'The Shadow of the Wind': 'assets/covers/the-shadow-of-the-wind-user.png',
    'The Girl on the Train': 'assets/covers/the-girl-on-the-train.jpg',
    'The Book Thief': 'assets/covers/the-book-thief.jpg',
    'Slumdog Millionaire': 'assets/covers/slumdog-millionaire.jpg',
    'The Great Gatsby': 'assets/covers/the-great-gatsby-goodreads.jpg',
    'A Thousand Splendid Suns': 'assets/covers/a-thousand-splendid-suns-goodreads.jpg',
    'The Stranger': 'assets/covers/the-stranger-goodreads.jpg',
    'Pride and Prejudice': 'assets/covers/pride-and-prejudice-goodreads.jpg',
    'The Thursday Murder Club': 'assets/covers/the-thursday-murder-club.jpg',
    'Joy of Cooking': 'assets/covers/joy-of-cooking.jpg',
    'In Cold Blood': 'assets/covers/in-cold-blood.jpg',
    'The Diary of a Young Girl': 'assets/covers/the-diary-of-a-young-girl.jpg',
    'Maus': 'assets/covers/maus.jpg',
    'The Language Instinct': 'assets/covers/the-language-instinct.jpg',
    'Milk and Honey': 'assets/covers/milk-and-honey.jpg',
    'The Silent Patient': 'assets/covers/the-silent-patient.jpg',
    'The Book of Joy': 'assets/covers/the-book-of-joy.jpg',
    'A Brief History of Time': 'assets/covers/a-brief-history-of-time.jpg',
    'Interpreter of Maladies': 'assets/covers/interpreter-of-maladies.jpg',
    'The Hobbit': 'assets/covers/the-hobbit.jpg',
    'Lessons in Chemistry': 'assets/covers/lessons-in-chemistry.jpg',
    'The Midnight Library': 'assets/covers/the-midnight-library.jpg',
    'It Ends with Us': 'assets/covers/it-ends-with-us.jpg',
    'Matilda': 'assets/covers/matilda.jpg',
    'The Good Housekeeping Illustrated Cookbook': 'assets/covers/good-housekeeping-cookbook.jpg',
    'Little Fires Everywhere': 'assets/covers/little-fires-everywhere.jpg',
    'The Guns of August': 'assets/covers/the-guns-of-august.jpg',
    'The Devil in the White City': 'assets/covers/the-devil-in-the-white-city.jpg',
    'Wild': 'assets/covers/wild.jpg',
    'Becoming': 'assets/covers/becoming.jpg',
    'Persepolis': 'assets/covers/persepolis.jpg',
    'Because Internet': 'assets/covers/because-internet.jpg',
    'The Sun and Her Flowers': 'assets/covers/the-sun-and-her-flowers.jpg',
    'Gone Girl': 'assets/covers/gone-girl.jpg',
    'The Art of Happiness': 'assets/covers/the-art-of-happiness.jpg',
    'Cosmos': 'assets/covers/cosmos.jpg',
    'Stories': 'assets/covers/stories-helen-garner.jpg'
};
const featuredBookTitles = new Set([
    'The Shadow of the Wind', 'A Thousand Splendid Suns', 'Slumdog Millionaire',
    'The Book Thief', 'Harry Potter and the Chamber of Secrets', 'The Little Prince',
    'The Girl with the Dragon Tattoo', 'A Tale of Two Cities', 'Pride and Prejudice',
    'The Name of the Rose'
]);
const categoryOrder = [
    'New Arrivals', 'Bestsellers', 'Biographies', "Children's", 'Classics', 'Comics',
    'Cookbooks: Food & Drinks', 'Drama', 'Fantasy', 'History', 'Historical Fiction',
    'Languages & Linguistics', 'Mystery', 'Poetry', 'Psychological',
    'Religion and Spirituality', 'Romance', 'Science & Technology', 'Short Stories',
    'Travel', 'True Crime'
];
const homeCategoryOrder = [
    'New Arrivals', 'Bestsellers', 'Classics', 'Fantasy', 'Mystery', 'Romance',
    "Children's", 'Cookbooks: Food & Drinks', 'Drama', 'History', 'True Crime', 'Travel'
];
const categoryLabel = name => name === "Children's" ? 'Children’s' : name;

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const currentUser = () => JSON.parse(localStorage.getItem(userKey) || 'null');

async function request(path, options = {}) {
    const headers = { Accept: 'application/json', ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers };
    const token = localStorage.getItem(tokenKey);
    if (token) headers.Authorization = `Bearer ${token}`;
    const response = await fetch(`${apiBase}${path}`, { ...options, headers });
    const data = response.status === 204 ? null : await response.json().catch(() => null);
    if (response.status === 401) {
        localStorage.removeItem(tokenKey);
        localStorage.removeItem(userKey);
        if (!['login', 'register'].includes(routeName())) location.hash = '#login';
    }
    if (!response.ok) {
        const error = new Error(data?.error || 'The request could not be completed.');
        error.status = response.status;
        throw error;
    }
    return data;
}

const get = path => request(path);
const send = (path, method, body) => request(path, { method, body: JSON.stringify(body) });
const routeName = () => {
    const name = location.hash.slice(1).split(/[/?]/)[0];
    return views[name] ? name : 'home';
};
const notice = (message, kind = 'error') => {
    const box = document.querySelector('[data-notice]');
    if (box) {
        box.className = `notice ${kind}`;
        box.textContent = message;
        box.hidden = false;
    } else window.alert(message);
};

async function loadView(file) {
    if (!viewCache.has(file)) {
        viewCache.set(file, fetch(`views/${file}?v=milestone4-final-20261209-catalog`).then(response => {
            if (!response.ok) throw new Error('Page could not be loaded.');
            return response.text();
        }));
    }
    try { return await viewCache.get(file); }
    catch (error) { viewCache.delete(file); throw error; }
}

function bookCard(book) {
    const cover = bookCovers[book.title];
    return `<article class="book-card">
        <a class="cover-wrap" href="#book/${book.book_id}" aria-label="View ${escapeHtml(book.title)}">${cover ? `<img class="book-cover" src="${cover}" alt="Cover of ${escapeHtml(book.title)}">` : `<div class="book-cover cover-placeholder">${escapeHtml(book.title.slice(0, 1))}</div>`}</a>
        <a href="#book/${book.book_id}" class="book-title">${escapeHtml(book.title)}</a>
        <div class="book-author">${escapeHtml(book.author)}</div>
        <div class="book-meta"><span class="book-price">$${Number(book.price).toFixed(2)}</span><span class="rating">${book.rating ? `★ ${escapeHtml(book.rating)}` : 'New'}</span></div>
        <button class="button button-outline" data-add-cart="${book.book_id}" type="button">Add to cart</button>
    </article>`;
}

async function renderCollection(view) {
    [books, categories] = await Promise.all([get('books'), get('categories')]);
    const grid = document.querySelector('[data-book-grid]');
    if (grid) {
        const categoryId = new URLSearchParams(location.hash.split('?')[1] || '').get('category');
        const listed = categoryId
            ? books.filter(book => Number(book.category_id) === Number(categoryId))
            : view === 'home'
                ? books.filter(book => featuredBookTitles.has(book.title))
                : books;
        grid.innerHTML = listed.map(bookCard).join('') || '<p>No books are available yet.</p>';
        const count = document.querySelector('[data-result-count]');
        if (count) count.textContent = `${listed.length} books`;
    }
    const categoryRanks = new Map(categoryOrder.map((name, index) => [name, index]));
    const orderedCategories = [...categories].sort((first, second) =>
        (categoryRanks.get(first.name) ?? Number.MAX_SAFE_INTEGER) -
        (categoryRanks.get(second.name) ?? Number.MAX_SAFE_INTEGER) ||
        Number(first.category_id) - Number(second.category_id)
    );
    const strip = document.querySelector('.category-strip');
    if (strip) {
        const featuredCategories = homeCategoryOrder
            .map(name => orderedCategories.find(category => category.name === name))
            .filter(Boolean);
        strip.innerHTML = featuredCategories.map(category => `<a href="#catalog?category=${category.category_id}" class="category-card"><strong>${escapeHtml(categoryLabel(category.name))}</strong><span>Browse the shelf ↗</span></a>`).join('');
    }
    const tiles = document.querySelector('.category-list');
    if (tiles) tiles.innerHTML = orderedCategories.map(category => `<a class="category-tile" href="#catalog?category=${category.category_id}"><div><h2>${escapeHtml(categoryLabel(category.name))}</h2><p>${escapeHtml(category.description || '')}</p></div><span>Browse the shelf ↗</span></a>`).join('');
}

async function renderBook() {
    [books, categories] = await Promise.all([get('books'), get('categories')]);
    const id = Number(location.hash.split('/')[1]);
    const book = books.find(item => Number(item.book_id) === id);
    if (!book) throw new Error('This book could not be found.');
    const cover = bookCovers[book.title];
    document.querySelector('[data-book-cover]').innerHTML = cover
        ? `<img class="detail-book-cover" src="${cover}" alt="Cover of ${escapeHtml(book.title)}">`
        : `<div class="detail-book-cover cover-placeholder">${escapeHtml(book.title.slice(0, 1))}</div>`;
    document.querySelector('[data-book-title]').textContent = book.title;
    document.querySelector('[data-book-author]').textContent = `by ${book.author}`;
    document.querySelector('[data-book-rating]').textContent = book.rating ? `★ ${book.rating} / 5` : 'New to the collection';
    document.querySelector('[data-book-price]').textContent = `$${Number(book.price).toFixed(2)}`;
    const addButton = document.querySelector('[data-add-cart]') || document.querySelector('.detail-actions .button-primary');
    addButton.disabled = false;
    addButton.dataset.addCart = book.book_id;
    const search = document.querySelector('[data-external-search]');
    if (search) search.dataset.query = book.title;
}

function cartItems() { return JSON.parse(localStorage.getItem('onlineBookstoreCart') || '[]'); }
function saveCart(items) {
    localStorage.setItem('onlineBookstoreCart', JSON.stringify(items));
    const count = document.querySelector('.cart-count');
    if (count) count.textContent = items.reduce((sum, item) => sum + item.quantity, 0);
}
function addToCart(bookId) {
    const cart = cartItems();
    const item = cart.find(entry => Number(entry.book_id) === Number(bookId));
    if (item) item.quantity += 1;
    else cart.push({ book_id: Number(bookId), quantity: 1 });
    saveCart(cart);
    notice('Added to your cart.', 'success');
}

async function renderCart() {
    const cart = cartItems();
    const host = document.querySelector('[data-cart-content]');
    const [allBooks] = await Promise.all([get('books')]);
    books = allBooks;
    if (!cart.length) {
        host.innerHTML = '<div class="empty-state"><p>Your cart is empty.</p><a class="button button-outline" href="#catalog">Explore the books</a></div>';
        return;
    }
    let total = 0;
    const rows = cart.map(item => {
        const book = books.find(entry => Number(entry.book_id) === Number(item.book_id));
        if (!book) return '';
        const line = Number(book.price) * item.quantity;
        total += line;
        return `<div class="cart-row"><div><strong>${escapeHtml(book.title)}</strong><p>${escapeHtml(book.author)} · $${Number(book.price).toFixed(2)}</p></div><label>Quantity <input type="number" min="1" value="${item.quantity}" data-cart-quantity="${book.book_id}"></label><button class="button button-outline" data-remove-cart="${book.book_id}">Remove</button><strong>$${line.toFixed(2)}</strong></div>`;
    }).join('');
    host.innerHTML = `<div class="cart-list">${rows}<div class="cart-total"><strong>Total</strong><strong>$${total.toFixed(2)}</strong></div><button class="button button-primary" data-checkout>Place order</button></div>`;
}

async function renderOrders() {
    const host = document.querySelector('[data-orders]');
    const orders = await get('orders');
    host.innerHTML = orders.length ? orders.map(order => `<article class="order-card"><div><strong>Order #${order.order_id}</strong><span class="status-pill">${escapeHtml(order.status)}</span><p>${escapeHtml(order.ordered_at)}</p></div><ul>${(order.items || []).map(item => `<li>${escapeHtml(item.title || `Book #${item.book_id}`)} × ${item.quantity} — $${(Number(item.unit_price) * Number(item.quantity)).toFixed(2)}</li>`).join('')}</ul></article>`).join('') : '<div class="empty-state">You have not placed any orders yet.</div>';
}

async function renderProfile() {
    const user = await get('profile');
    document.querySelector('[data-profile-name]').value = user.full_name;
    document.querySelector('[data-profile-email]').value = user.email;
    document.querySelector('[data-profile-role]').textContent = user.role;
}

const adminResources = {
    Books: { path: 'books', fields: [['title','Title'],['author','Author'],['description','Description'],['price','Price','number'],['rating','Rating','number'],['category_id','Category ID','number']] },
    Categories: { path: 'categories', fields: [['name','Name'],['description','Description']] },
    Users: { path: 'users', fields: [['full_name','Full name'],['email','Email'],['password','Password'],['role','Role']] },
    Orders: { path: 'orders', fields: [['user_id','User ID','number'],['status','Status'],['items','Items JSON']] },
    'Order items': { path: 'order-items', fields: [['order_id','Order ID','number'],['book_id','Book ID','number'],['quantity','Quantity','number']] }
};
async function renderAdmin() {
    const dashboard = await get('dashboard');
    const host = document.querySelector('[data-admin-content]');
    host.innerHTML = `<div class="stats-grid">${Object.entries(dashboard).map(([name, count]) => `<div class="stat-card"><span>${escapeHtml(name.replaceAll('_',' '))}</span><strong>${count}</strong></div>`).join('')}</div>
        <div class="admin-tabs">${Object.keys(adminResources).map((name,index) => `<button class="button ${index === 0 ? 'button-primary' : 'button-outline'}" data-admin-tab="${escapeHtml(name)}">${escapeHtml(name)}</button>`).join('')}</div>
        <section data-admin-panel></section>`;
    await loadAdminResource('Books');
}
async function loadAdminResource(name) {
    const config = adminResources[name];
    const panel = document.querySelector('[data-admin-panel]');
    const rows = await get(config.path);
    const idName = ({Books:'book_id',Categories:'category_id',Users:'user_id',Orders:'order_id','Order items':'order_item_id'})[name];
    panel.innerHTML = `<h2>${escapeHtml(name)}</h2><form data-admin-form="${escapeHtml(name)}"><input type="hidden" name="record_id"><div class="admin-fields">${config.fields.map(([key,label,type='text']) => `<label class="field"><span>${escapeHtml(label)}</span><input name="${key}" type="${type}" ${key === 'password' ? 'autocomplete="new-password"' : ''}></label>`).join('')}</div><button class="button button-primary" type="submit">Save</button><button class="button button-outline" type="reset">Clear</button></form>
        <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>ID</th>${config.fields.filter(([key])=>!['password','items'].includes(key)).map(([,label])=>`<th>${escapeHtml(label)}</th>`).join('')}<th>Actions</th></tr></thead><tbody>${rows.map(row=>`<tr data-row="${row[idName]}"><td>${row[idName]}</td>${config.fields.filter(([key])=>!['password','items'].includes(key)).map(([key])=>`<td>${escapeHtml(row[key])}</td>`).join('')}<td><button class="button button-outline" data-edit="${row[idName]}">Edit</button> <button class="button button-outline" data-delete="${row[idName]}">Delete</button></td></tr>`).join('')}</tbody></table></div>`;
    panel.dataset.resourcePath = config.path;
    panel.dataset.resourceName = name;
    panel.dataset.idName = idName;
    panel.dataset.fields = JSON.stringify(config.fields.map(([key])=>key));
    panel.dataset.rows = JSON.stringify(rows);
}

async function renderView() {
    const view = routeName();
    app.innerHTML = '<div class="loading-state">Loading…</div>';
    try {
        app.innerHTML = await loadView(views[view]);
        document.querySelectorAll('[data-nav-link]').forEach(link => {
            link.toggleAttribute('aria-current', link.getAttribute('href') === `#${view}`);
        });
        if (view === 'home' || view === 'catalog' || view === 'categories') await renderCollection(view);
        if (view === 'book') await renderBook();
        if (view === 'cart') await renderCart();
        if (view === 'orders') await renderOrders();
        if (view === 'profile') await renderProfile();
        if (view === 'admin') await renderAdmin();
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) cartCount.textContent = cartItems().reduce((sum,item)=>sum+item.quantity,0);
        app.focus({ preventScroll: true });
        document.querySelector('.primary-navigation').classList.remove('is-open');
        document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
    } catch (error) {
        app.innerHTML = `<div class="error-state"><h1>Something went wrong</h1><p>${escapeHtml(error.message || 'Please try again.')}</p><button class="button button-outline" onclick="location.reload()">Try again</button></div>`;
    }
    updateNavigation();
}

function updateNavigation() {
    const user = currentUser();
    document.querySelector('.sign-in-link').textContent = user ? 'Sign out' : 'Sign in';
    document.querySelector('.sign-in-link').href = user ? '#signout' : '#login';
    const nav = document.querySelector('.primary-navigation');
    nav.querySelector('[data-admin-link]')?.remove();
    if (user?.role === 'admin') nav.insertAdjacentHTML('beforeend', '<a href="#admin" data-admin-link data-nav-link>Admin</a>');
}

document.addEventListener('click', async event => {
    const target = event.target.closest('button, a');
    if (!target) return;
    if (target.matches('.menu-toggle')) {
        const navigation = document.querySelector('.primary-navigation');
        const open = navigation.classList.toggle('is-open');
        target.setAttribute('aria-expanded', String(open));
    }
    if (target.matches('[data-add-cart]')) addToCart(target.dataset.addCart);
    if (target.matches('[data-remove-cart]')) {
        saveCart(cartItems().filter(item => Number(item.book_id) !== Number(target.dataset.removeCart)));
        await renderCart();
    }
    if (target.matches('[data-checkout]')) {
        if (!currentUser()) { location.hash = '#login'; return; }
        try {
            const order = await send('orders','POST',{items:cartItems()});
            saveCart([]);
            notice(`Order #${order.order_id} was placed.`, 'success');
            location.hash = '#orders';
        } catch (error) { notice(error.message); }
    }
    if (target.matches('[data-admin-tab]')) {
        document.querySelectorAll('[data-admin-tab]').forEach(button => button.className = 'button button-outline');
        target.className = 'button button-primary';
        try { await loadAdminResource(target.dataset.adminTab); } catch (error) { notice(error.message); }
    }
    if (target.matches('[data-edit]')) {
        const panel = document.querySelector('[data-admin-panel]');
        const row = JSON.parse(panel.dataset.rows).find(item => String(item[panel.dataset.idName]) === target.dataset.edit);
        const form = panel.querySelector('[data-admin-form]');
        form.elements.record_id.value = row[panel.dataset.idName];
        JSON.parse(panel.dataset.fields).forEach(key => { if (form.elements[key] && !['password','items'].includes(key)) form.elements[key].value = row[key] ?? ''; });
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (target.matches('[data-delete]')) {
        const panel = document.querySelector('[data-admin-panel]');
        if (!confirm('Delete this record?')) return;
        try { await request(`${panel.dataset.resourcePath}/${target.dataset.delete}`,{method:'DELETE'}); await loadAdminResource(panel.dataset.resourceName); }
        catch (error) { notice(error.message); }
    }
    if (target.matches('[data-external-search]')) {
        event.preventDefault();
        const form = target.closest('form');
        const query = form.querySelector('input').value || target.dataset.query;
        try {
            const data = await get(`external/books?q=${encodeURIComponent(query)}`);
            form.querySelector('[data-external-results]').innerHTML = data.results.map(book=>`<article><strong>${escapeHtml(book.title)}</strong><p>${escapeHtml((book.authors||[]).join(', '))} ${book.first_publish_year ? `· ${book.first_publish_year}` : ''}</p></article>`).join('') || '<p>No matches found.</p>';
        } catch (error) { notice(error.message); }
    }
    if (target.matches('[href="#signout"]')) {
        event.preventDefault();
        localStorage.removeItem(tokenKey); localStorage.removeItem(userKey);
        location.hash = '#home'; renderView();
    }
});

document.addEventListener('change', async event => {
    if (event.target.matches('[data-cart-quantity]')) {
        const cart = cartItems();
        const item = cart.find(entry => Number(entry.book_id) === Number(event.target.dataset.cartQuantity));
        if (item) { item.quantity = Math.max(1, Number(event.target.value)); saveCart(cart); await renderCart(); }
    }
});

document.addEventListener('submit', async event => {
    const form = event.target;
    if (form.matches('[data-login-form]')) {
        event.preventDefault();
        try {
            const result = await send('auth/login','POST',Object.fromEntries(new FormData(form)));
            localStorage.setItem(tokenKey,result.token); localStorage.setItem(userKey,JSON.stringify(result.user));
            location.hash = result.user.role === 'admin' ? '#admin' : '#catalog';
        } catch (error) { notice(error.message); }
    }
    if (form.matches('[data-register-form]')) {
        event.preventDefault();
        try {
            await send('auth/register','POST',Object.fromEntries(new FormData(form)));
            notice('Account created. Please sign in.','success'); location.hash='#login';
        } catch (error) { notice(error.message); }
    }
    if (form.matches('[data-profile-form]')) {
        event.preventDefault();
        try { await send('profile','PUT',Object.fromEntries(new FormData(form))); notice('Your details have been saved.','success'); }
        catch (error) { notice(error.message); }
    }
    if (form.matches('[data-admin-form]')) {
        event.preventDefault();
        const panel = document.querySelector('[data-admin-panel]');
        const data = Object.fromEntries(new FormData(form));
        const id = data.record_id; delete data.record_id;
        Object.keys(data).forEach(key => { if (data[key] === '') delete data[key]; });
        if (data.items) {
            try { data.items = JSON.parse(data.items); }
            catch { notice('Enter order items as a JSON array, for example [{"book_id":1,"quantity":1}].'); return; }
        }
        if (id && panel.dataset.resourceName === 'Order items') {
            delete data.order_id;
            delete data.book_id;
        }
        try {
            await send(`${panel.dataset.resourcePath}${id ? `/${id}` : ''}`,id?'PUT':'POST',data);
            await loadAdminResource(panel.dataset.resourceName);
            notice('Changes saved.','success');
        } catch (error) { notice(error.message); }
    }
    if (form.matches('[data-external-form]')) {
        event.preventDefault();
        const query = form.querySelector('input').value || form.querySelector('[data-external-search]').dataset.query;
        try {
            const data = await get(`external/books?q=${encodeURIComponent(query)}`);
            form.querySelector('[data-external-results]').innerHTML = data.results.map(book=>`<article><strong>${escapeHtml(book.title)}</strong><p>${escapeHtml((book.authors||[]).join(', '))} ${book.first_publish_year ? `· ${book.first_publish_year}` : ''}</p></article>`).join('') || '<p>No matches found.</p>';
        } catch (error) { notice(error.message); }
    }
});

window.addEventListener('hashchange', renderView);
renderView();
