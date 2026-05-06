// Menu Data based on the provided image
const menuData = {
    "漢堡類": [
        { id: 'b1', name: "豬肉漢堡", price: 30, hasEggOption: true },
        { id: 'b2', name: "火腿漢堡", price: 30, hasEggOption: true },
        { id: 'b3', name: "培根漢堡", price: 30, hasEggOption: true },
        { id: 'b4', name: "香雞漢堡", price: 35, hasEggOption: true },
        { id: 'b5', name: "鮪魚漢堡", price: 40, hasEggOption: true },
        { id: 'b6', name: "燻雞漢堡", price: 40, hasEggOption: true },
        { id: 'b7', name: "豬柳漢堡", price: 40, hasEggOption: true },
        { id: 'b8', name: "牛肉漢堡", price: 45, hasEggOption: true },
        { id: 'b9', name: "總匯漢堡", price: 45, hasEggOption: true },
        { id: 'b10', name: "原味卡拉漢堡", price: 50, hasEggOption: true },
        { id: 'b11', name: "辣味卡拉漢堡", price: 50, hasEggOption: true }
    ],
    "蛋餅類": [
        { id: 'e1', name: "原味蛋餅", price: 20 },
        { id: 'e2', name: "起士蛋餅", price: 30 },
        { id: 'e3', name: "豬肉蛋餅", price: 30 },
        { id: 'e4', name: "玉米蛋餅", price: 30 },
        { id: 'e5', name: "肉鬆蛋餅", price: 30 },
        { id: 'e6', name: "薯餅蛋餅", price: 35 },
        { id: 'e7', name: "燻雞蛋餅", price: 40 },
        { id: 'e8', name: "牛肉蛋餅", price: 40 },
        { id: 'e9', name: "原味卡拉蛋餅", price: 50 }
    ],
    "現烤吐司": [
        { id: 't1', name: "烤吐司 (果醬/奶油)", price: 15 },
        { id: 't2', name: "烤厚片 (果醬/奶油)", price: 25 },
        { id: 't3', name: "烤起士吐司", price: 25, hasEggOption: true },
        { id: 't4', name: "烤肉排吐司", price: 25, hasEggOption: true },
        { id: 't5', name: "烤燻雞吐司", price: 35, hasEggOption: true },
        { id: 't6', name: "烤牛肉吐司", price: 35, hasEggOption: true },
        { id: 't7', name: "烤總匯吐司", price: 50 }
    ],
    "套餐類": [
        { id: 's1', name: "1 陽光活力餐", price: 55, desc: "吐司、炒蛋、熱狗、薯條、中冰奶" },
        { id: 's2', name: "2 總匯蛋漢堡", price: 60, desc: "火腿片、漢堡肉、蛋、中冰奶" },
        { id: 's3', name: "3 里肌蛋可頌", price: 65, desc: "黑胡椒里肌肉、蛋、起士、中冰奶" },
        { id: 's4', name: "4 田園沙拉餐", price: 70, desc: "蔬菜薯泥、吐司、太陽蛋、中冰柳" },
        { id: 's5', name: "8 美式套餐", price: 80, desc: "培根、薯餅、熱狗、太陽蛋、吐司" }
    ],
    "飲料類": [
        { id: 'd1', name: "紅茶", isDrink: true, prices: { "中杯": 15, "大杯": 20 } },
        { id: 'd2', name: "奶茶", isDrink: true, prices: { "中杯": 15, "大杯": 20 } },
        { id: 'd3', name: "豆漿", isDrink: true, prices: { "中杯": 15, "大杯": 20 } },
        { id: 'd4', name: "柳橙汁", isDrink: true, prices: { "中杯": 15, "大杯": 20 } },
        { id: 'd5', name: "咖啡", isDrink: true, prices: { "中杯": 20, "大杯": 25 } },
        { id: 'd6', name: "鮮奶茶", isDrink: true, prices: { "中杯": 30, "大杯": 35 } }
    ],
    "綜合類": [
        { id: 'm1', name: "薯餅", price: 15 },
        { id: 'm2', name: "熱狗/4條", price: 20 },
        { id: 'm3', name: "麥克雞塊/3塊", price: 20 },
        { id: 'm4', name: "蘿蔔糕/2片", price: 30 },
        { id: 'm5', name: "鐵板麵", price: 35 },
        { id: 'm6', name: "義大利麵", price: 70 }
    ]
};

const categoryIcons = {
    "漢堡類": "ri-instance-line",
    "蛋餅類": "ri-disc-line",
    "現烤吐司": "ri-bread-line",
    "套餐類": "ri-restaurant-2-line",
    "飲料類": "ri-cup-line",
    "綜合類": "ri-apps-2-line"
};

let currentCategory = Object.keys(menuData)[0];
let cart = [];
let currentItemForModal = null;
let currentModalQty = 1;

// DOM Elements
const categoryNav = document.getElementById('category-nav');
const itemsGrid = document.getElementById('items-grid');
const currentCategoryTitle = document.getElementById('current-category-title');
const cartItemsContainer = document.getElementById('cart-items');
const subtotalEl = document.getElementById('subtotal');
const totalEl = document.getElementById('total');

// Initialize
function init() {
    renderCategories();
    renderItems(currentCategory);
    
    // Switch order type
    const switches = document.querySelectorAll('.order-type-switch button');
    switches.forEach(btn => {
        btn.addEventListener('click', (e) => {
            switches.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
}

function renderCategories() {
    categoryNav.innerHTML = '';
    Object.keys(menuData).forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `category-btn ${cat === currentCategory ? 'active' : ''}`;
        btn.innerHTML = `<i class="${categoryIcons[cat]}"></i> ${cat}`;
        btn.onclick = () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = cat;
            renderItems(cat);
        };
        categoryNav.appendChild(btn);
    });
}

function renderItems(category) {
    currentCategoryTitle.textContent = category;
    itemsGrid.innerHTML = '';
    
    const items = menuData[category];
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'item-card';
        
        let priceText = '';
        if (item.isDrink) {
            priceText = `$${item.prices["中杯"]} 起`;
        } else {
            priceText = `$${item.price}`;
        }

        let descHtml = item.desc ? `<p style="font-size: 12px; color: var(--text-muted); margin-top: -8px;">${item.desc}</p>` : '';

        div.innerHTML = `
            <h3>${item.name}</h3>
            ${descHtml}
            <div class="price">${priceText}</div>
        `;
        
        div.onclick = () => openOptionsModal(item);
        itemsGrid.appendChild(div);
    });
}

// Modal Logic
const modal = document.getElementById('options-modal');
const modalItemName = document.getElementById('modal-item-name');
const modalOptions = document.getElementById('modal-options');
const modalQtyEl = document.getElementById('modal-qty');
const modalPriceEl = document.getElementById('modal-price');

function openOptionsModal(item) {
    currentItemForModal = item;
    currentModalQty = 1;
    modalQtyEl.textContent = currentModalQty;
    modalItemName.textContent = item.name;
    modalOptions.innerHTML = '';
    
    if (item.isDrink) {
        modalOptions.innerHTML = `
            <div class="option-group">
                <h4>選擇尺寸</h4>
                <div class="radio-group">
                    <label class="radio-label">
                        <span>中杯 (M)</span>
                        <input type="radio" name="size" value="中杯" checked onchange="updateModalPrice()">
                        <span>$${item.prices["中杯"]}</span>
                    </label>
                    <label class="radio-label">
                        <span>大杯 (L)</span>
                        <input type="radio" name="size" value="大杯" onchange="updateModalPrice()">
                        <span>$${item.prices["大杯"]}</span>
                    </label>
                </div>
            </div>
            <div class="option-group">
                <h4>溫度</h4>
                <div class="radio-group">
                    <label class="radio-label"><input type="radio" name="temp" value="冰" checked><span>冰</span></label>
                    <label class="radio-label"><input type="radio" name="temp" value="溫"><span>溫</span></label>
                    <label class="radio-label"><input type="radio" name="temp" value="熱"><span>熱</span></label>
                </div>
            </div>
        `;
    } else if (item.hasEggOption) {
        modalOptions.innerHTML = `
            <div class="option-group">
                <h4>加蛋選項</h4>
                <div class="radio-group">
                    <label class="radio-label">
                        <span>不加蛋</span>
                        <input type="radio" name="egg" value="no" checked onchange="updateModalPrice()">
                        <span>$0</span>
                    </label>
                    <label class="radio-label">
                        <span>加蛋</span>
                        <input type="radio" name="egg" value="yes" onchange="updateModalPrice()">
                        <span>+$5</span>
                    </label>
                </div>
            </div>
        `;
    } else {
        modalOptions.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 20px 0;">無其他客製化選項</p>`;
    }
    
    updateModalPrice();
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
}

function updateModalQty(change) {
    const newQty = currentModalQty + change;
    if (newQty >= 1) {
        currentModalQty = newQty;
        modalQtyEl.textContent = currentModalQty;
        updateModalPrice();
    }
}

function updateModalPrice() {
    let unitPrice = 0;
    
    if (currentItemForModal.isDrink) {
        const size = document.querySelector('input[name="size"]:checked')?.value || '中杯';
        unitPrice = currentItemForModal.prices[size];
    } else {
        unitPrice = currentItemForModal.price;
        if (currentItemForModal.hasEggOption) {
            const egg = document.querySelector('input[name="egg"]:checked')?.value;
            if (egg === 'yes') unitPrice += 5; // Egg price difference is 5 in most cases
        }
    }
    
    modalPriceEl.textContent = `$${unitPrice * currentModalQty}`;
}

function confirmAddToCart() {
    let unitPrice = 0;
    let optionsText = [];
    
    if (currentItemForModal.isDrink) {
        const size = document.querySelector('input[name="size"]:checked').value;
        const temp = document.querySelector('input[name="temp"]:checked').value;
        unitPrice = currentItemForModal.prices[size];
        optionsText.push(size, temp);
    } else {
        unitPrice = currentItemForModal.price;
        if (currentItemForModal.hasEggOption) {
            const egg = document.querySelector('input[name="egg"]:checked').value;
            if (egg === 'yes') {
                unitPrice += 5;
                optionsText.push("加蛋");
            }
        }
    }
    
    const cartItem = {
        id: Date.now().toString(),
        itemId: currentItemForModal.id,
        name: currentItemForModal.name,
        price: unitPrice,
        qty: currentModalQty,
        options: optionsText.join(' / ')
    };
    
    cart.push(cartItem);
    closeModal();
    renderCart();
}

// Cart Logic
function renderCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="ri-shopping-cart-line"></i>
                <p>購物車是空的</p>
            </div>
        `;
        subtotalEl.textContent = '$0';
        totalEl.textContent = '$0';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.qty;
        
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-header">
                <div>
                    <div class="cart-item-title">${item.name}</div>
                    ${item.options ? `<div class="cart-item-opts">${item.options}</div>` : ''}
                </div>
                <div class="cart-item-price">$${item.price * item.qty}</div>
            </div>
            <div class="cart-item-actions">
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateCartQty('${item.id}', -1)"><i class="ri-subtract-line"></i></button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateCartQty('${item.id}', 1)"><i class="ri-add-line"></i></button>
                </div>
                <button class="remove-btn" onclick="removeFromCart('${item.id}')"><i class="ri-delete-bin-line"></i></button>
            </div>
        `;
        cartItemsContainer.appendChild(div);
    });
    
    subtotalEl.textContent = `$${total}`;
    totalEl.textContent = `$${total}`;
}

function updateCartQty(cartId, change) {
    const item = cart.find(i => i.id === cartId);
    if (item) {
        const newQty = item.qty + change;
        if (newQty <= 0) {
            removeFromCart(cartId);
        } else {
            item.qty = newQty;
            renderCart();
        }
    }
}

function removeFromCart(cartId) {
    cart = cart.filter(i => i.id !== cartId);
    renderCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("購物車是空的！");
        return;
    }
    const orderType = document.querySelector('.order-type-switch button.active').textContent;
    alert(`結帳成功！\n訂單類型：${orderType}\n總金額：${totalEl.textContent}`);
    cart = [];
    renderCart();
}

// Start app
init();
