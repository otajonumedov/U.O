// Data
const cars = [
    { id: 1, name: 'Lamborghini Aventador', price: '$500,000', year: 2024, color: 'Qizil', engine: '6.5L V12', power: '770 hp', img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800' },
    { id: 2, name: 'Ferrari F8 Tributo', price: '$280,000', year: 2024, color: 'Qizil', engine: '3.9L V8', power: '710 hp', img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800' },
    { id: 3, name: 'Porsche 911 Turbo S', price: '$210,000', year: 2024, color: 'Yashil', engine: '3.8L Flat-6', power: '640 hp', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800' },
    { id: 4, name: 'McLaren 720S', price: '$310,000', year: 2024, color: "Ko'k", engine: '4.0L V8', power: '710 hp', img: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=800' },
    { id: 5, name: 'Bugatti Chiron', price: '$3,000,000', year: 2024, color: "Ko'k-Qora", engine: '8.0L W16', power: '1500 hp', img: 'https://tse3.mm.bing.net/th/id/OIP.zhkZjIvFZZ-0DBL56Wu6bwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3w=800' },
    { id: 6, name: 'Aston Martin DB11', price: '$215,000', year: 2024, color: 'Yashil', engine: '5.2L V12', power: '630 hp', img: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800' },
    { id: 7, name: 'BMW M8 Competition', price: '$145,000', year: 2024, color: "Ko'k", engine: '4.4L V8', power: '617 hp', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800' },
    { id: 8, name: 'Mercedes-AMG GT R', price: '$180,000', year: 2024, color: 'Yashil', engine: '4.0L V8', power: '577 hp', img: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800' },
    { id: 9, name: 'Audi R8 V10', price: '$195,000', year: 2024, color: 'Qizil', engine: '5.2L V10', power: '602 hp', img: 'https://th.bing.com/th/id/OIP.UuvH7fOhYr1PA3OT-FWgVAHaEK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3w=800' },
    { id: 10, name: 'Bentley Continental GT', price: '$230,000', year: 2024, color: 'Qora', engine: '6.0L W12', power: '626 hp', img: 'https://images.unsplash.com/photo-1547744152-14d985cb937f?w=800' }
];

const phones = [
    { id: 1, name: 'iPhone 15 Pro Max', price: '$1,199', storage: '1TB', screen: '6.7"', camera: '48MP', color: 'Titanium', img: 'https://tse1.mm.bing.net/th/id/OIP.sFyRFn02c37ucmCIXhRbGQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3w=800' },
    { id: 2, name: 'Samsung Galaxy S24 Ultra', price: '$1,299', storage: '1TB', screen: '6.8"', camera: '200MP', color: 'Qora', img: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800' },
    { id: 3, name: 'Google Pixel 8 Pro', price: '$999', storage: '512GB', screen: '6.7"', camera: '50MP', color: "Ko'k", img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800' },
    { id: 4, name: 'OnePlus 12 Pro', price: '$899', storage: '512GB', screen: '6.7"', camera: '50MP', color: 'Yashil', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800' },
    { id: 5, name: 'Xiaomi 14 Ultra', price: '$1,099', storage: '1TB', screen: '6.73"', camera: '50MP', color: 'Oq', img: 'https://tse1.mm.bing.net/th/id/OIP.68YRIMcmuEpCC_XlkMLAsQHaDr?rs=1&pid=ImgDetMain&o=7&rm=3w=800' },
    { id: 6, name: 'Sony Xperia 1 VI', price: '$1,399', storage: '512GB', screen: '6.5"', camera: '48MP', color: 'Qora', img: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=800' },
    { id: 7, name: 'OPPO Find X7 Ultra', price: '$949', storage: '512GB', screen: '6.82"', camera: '50MP', color: "Ko'k", img: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800' },
    { id: 8, name: 'Huawei Mate 60 Pro', price: '$1,199', storage: '1TB', screen: '6.82"', camera: '50MP', color: 'Qizil', img: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=800' },
    { id: 9, name: 'Asus ROG Phone 8 Pro', price: '$1,299', storage: '1TB', screen: '6.78"', camera: '50MP', color: 'Qora', img: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800' },
    { id: 10, name: 'Motorola Edge 50 Ultra', price: '$799', storage: '512GB', screen: '6.7"', camera: '50MP', color: 'Yashil', img: 'https://tse4.mm.bing.net/th/id/OIP.auzFJ1tvSd-z3q1TEDWMBwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3w=800' }
];

let currentStore = 'cars';
let selectedItem = null;

// Store descriptions
const storeDescriptions = {
    cars: "O.U Online Magazin - eng yaxshi va zamonaviy mashinalarni taqdim etadi! Biz dunyoning eng mashhur brendlaridan qimmatbaho avtomobillarni taklif qilamiz. Har bir mashina yuqori sifat va ishonchlilik bilan ajralib turadi. Bizning do'konimizda siz o'zingizga eng mos keladigan sport va hashamatli mashinani topishingiz mumkin. Hammasi rasmiy kafolat bilan!",
    phones: "O.U Online Magazin - zamonaviy smartfonlar dunyosiga xush kelibsiz! Biz eng so'nggi va eng kuchli telefonlarni taklif qilamiz. Apple, Samsung, Google va boshqa yetakchi brendlarning eng yangi modellari bizda mavjud. Yuqori sifatli kameralar, kuchli protsessorlar va chiroyli dizayn - barchasi bir joyda. Rasmiy kafolat va tez yetkazib berish xizmati!"
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    checkRegistration();
});

function checkRegistration() {
    const isRegistered = localStorage.getItem('isRegistered');
    if (isRegistered === 'true') {
        showStore();
    }
}

function handleRegister() {
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const phone = document.getElementById('userPhone').value.trim();

    if (name && email && phone) {
        const userData = { name, email, phone };
        localStorage.setItem('isRegistered', 'true');
        localStorage.setItem('userData', JSON.stringify(userData));
        
        document.getElementById('registerSection').style.display = 'none';
        
        setTimeout(() => {
            showStore();
        }, 500);
    } else {
        alert('Iltimos, barcha maydonlarni to\'ldiring!');
    }
}

function showStore() {
    document.getElementById('storeSection').style.display = 'block';
    renderProducts();
    updateStoreDescription();
}

function switchStore(store) {
    currentStore = store;
    
    // Update buttons
    document.getElementById('carsBtn').classList.remove('active');
    document.getElementById('phonesBtn').classList.remove('active');
    
    if (store === 'cars') {
        document.getElementById('carsBtn').classList.add('active');
    } else {
        document.getElementById('phonesBtn').classList.add('active');
    }
    
    renderProducts();
    updateStoreDescription();
}

function updateStoreDescription() {
    document.getElementById('storeDescription').textContent = storeDescriptions[currentStore];
}

function renderProducts() {
    const products = currentStore === 'cars' ? cars : phones;
    const grid = document.getElementById('productsGrid');
    
    grid.innerHTML = products.map(product => `
        <div class="product-card" onclick="showDetail(${product.id})">
            <div class="product-image-container">
                <img src="${product.img}" alt="${product.name}" class="product-image">
                <div class="product-overlay">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">${product.price}</p>
                </div>
            </div>
            <div class="product-body">
                <button class="detail-btn">Batafsil ma'lumot</button>
            </div>
        </div>
    `).join('');
}

function showDetail(id) {
    const products = currentStore === 'cars' ? cars : phones;
    selectedItem = products.find(p => p.id === id);
    
    if (!selectedItem) return;
    
    document.getElementById('modalImage').src = selectedItem.img;
    document.getElementById('modalTitle').textContent = selectedItem.name;
    document.getElementById('modalPrice').textContent = selectedItem.price;
    
    const detailsHTML = currentStore === 'cars' 
        ? `
            <div class="detail-item blue"><strong>Yili:</strong> ${selectedItem.year}</div>
            <div class="detail-item red"><strong>Rangi:</strong> ${selectedItem.color}</div>
            <div class="detail-item green"><strong>Dvigatel:</strong> ${selectedItem.engine}</div>
            <div class="detail-item purple"><strong>Quvvat:</strong> ${selectedItem.power}</div>
        `
        : `
            <div class="detail-item blue"><strong>Xotira:</strong> ${selectedItem.storage}</div>
            <div class="detail-item green"><strong>Ekran:</strong> ${selectedItem.screen}</div>
            <div class="detail-item red"><strong>Kamera:</strong> ${selectedItem.camera}</div>
            <div class="detail-item purple"><strong>Rang:</strong> ${selectedItem.color}</div>
        `;
    
    document.getElementById('modalDetails').innerHTML = detailsHTML;
    document.getElementById('detailModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('detailModal').style.display = 'none';
    selectedItem = null;
}

function handleExit() {
    document.getElementById('storeSection').style.display = 'none';
    document.getElementById('exitSection').style.display = 'flex';
    
    setTimeout(() => {
        localStorage.removeItem('isRegistered');
        localStorage.removeItem('userData');
        location.reload();
    }, 3000);
}

// Close modal on outside click
document.getElementById('detailModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});