// بيانات المنتجات: الاسم والسعر والصورة
var products = [
    {
        "name": "سامسونج إس ٢٥ ألترا",
        "price": 288900,
        "category": "هواتف",
        "image": "images/product_01.jpg"
    },
    {
        "name": "سامسونج إس ٢٤ ألترا",
        "price": 294000,
        "category": "هواتف",
        "image": "images/product_02.jpg"
    },
    {
        "name": "أوكيتيل سي ٦٢",
        "price": 67000,
        "category": "هواتف",
        "image": "images/product_03.jpg"
    },
    {
        "name": "HB-MM8",
        "price": 8500,
        "category": "سماعات",
        "image": "images/product_04.jpg"
    },
    {
        "name": "HB-MM10",
        "price": 9500,
        "category": "سماعات",
        "image": "images/product_05.jpg"
    },
    {
        "name": "HB-MM3",
        "price": 12000,
        "category": "سماعات",
        "image": "images/product_06.jpg"
    },
    {
        "name": "HB-MM5",
        "price": 7500,
        "category": "سماعات",
        "image": "images/product_07.jpg"
    },
    {
        "name": "سماعة لاسلكية بيضاء",
        "price": 6500,
        "category": "سماعات",
        "image": "images/product_08.jpg"
    },
    {
        "name": "مارشال برو ٢",
        "price": 8500,
        "category": "سماعات",
        "image": "images/product_09.jpg"
    },
    {
        "name": "شاومي 33W",
        "price": 6500,
        "category": "شواحن",
        "image": "images/product_10.jpg"
    },
    {
        "name": "شاومي 67W",
        "price": 9500,
        "category": "شواحن",
        "image": "images/product_11.jpg"
    },
    {
        "name": "شاومي 90W",
        "price": 12000,
        "category": "شواحن",
        "image": "images/product_12.jpg"
    },
    {
        "name": "شاومي 45W",
        "price": 8000,
        "category": "شواحن",
        "image": "images/product_13.jpg"
    },
    {
        "name": "إنفينيكس 45W",
        "price": 7500,
        "category": "شواحن",
        "image": "images/product_14.jpg"
    },
    {
        "name": "شاومي 120W",
        "price": 15000,
        "category": "شواحن",
        "image": "images/product_15.jpg"
    },
    {
        "name": "إنفينيكس 90W",
        "price": 11500,
        "category": "شواحن",
        "image": "images/product_16.jpg"
    },
    {
        "name": "تكنو 70W",
        "price": 9500,
        "category": "شواحن",
        "image": "images/product_17.jpg"
    },
    {
        "name": "تكنو 45W",
        "price": 7500,
        "category": "شواحن",
        "image": "images/product_18.jpg"
    },
    {
        "name": "سامسونج 45W",
        "price": 17500,
        "category": "شواحن",
        "image": "images/product_19.jpg"
    },
    {
        "name": "هونر 100W",
        "price": 14000,
        "category": "شواحن",
        "image": "images/product_20.jpg"
    },
    {
        "name": "سوبر فوك 67W",
        "price": 10000,
        "category": "شواحن",
        "image": "images/product_21.jpg"
    },
    {
        "name": "سوبر فوك 45W",
        "price": 8000,
        "category": "شواحن",
        "image": "images/product_22.jpg"
    },
    {
        "name": "سوبر فوك 80W",
        "price": 12000,
        "category": "شواحن",
        "image": "images/product_23.jpg"
    },
    {
        "name": "لاكي هوك LH-805PD",
        "price": 8500,
        "category": "توصيلات",
        "image": "images/product_24.jpg"
    },
    {
        "name": "نيو تايمز 5293",
        "price": 5500,
        "category": "توصيلات",
        "image": "images/product_25.jpg"
    },
    {
        "name": "لاكي هوك Q513U",
        "price": 6500,
        "category": "توصيلات",
        "image": "images/product_26.jpg"
    },
    {
        "name": "ON-316",
        "price": 8500,
        "category": "توصيلات",
        "image": "images/product_27.jpg"
    },
    {
        "name": "NO-313",
        "price": 6000,
        "category": "توصيلات",
        "image": "images/product_28.jpg"
    },
    {
        "name": "حماية شاشة آيفون ١٧ برو ماكس",
        "price": 2500,
        "category": "حماية",
        "image": "images/product_29.jpg"
    },
    {
        "name": "غطاء هاتف مزخرف",
        "price": 2500,
        "category": "حماية",
        "image": "images/product_30.jpg"
    },
    {
        "name": "غطاء هاتف فني",
        "price": 2500,
        "category": "حماية",
        "image": "images/product_31.jpg"
    },
    {
        "name": "غطاء هاتف ملون",
        "price": 2500,
        "category": "حماية",
        "image": "images/product_32.jpg"
    },
    {
        "name": "غطاء هاتف بتصميم خاص",
        "price": 2500,
        "category": "حماية",
        "image": "images/product_33.jpg"
    },
    {
        "name": "غطاء هاتف وردي",
        "price": 2500,
        "category": "حماية",
        "image": "images/product_34.jpg"
    },
    {
        "name": "غطاء هاتف مغناطيسي",
        "price": 3500,
        "category": "حماية",
        "image": "images/product_35.jpg"
    },
    {
        "name": "حماية كاميرا Galaxy A56",
        "price": 2000,
        "category": "حماية",
        "image": "images/product_36.jpg"
    },
    {
        "name": "حماية كاميرا فضية A56",
        "price": 2000,
        "category": "حماية",
        "image": "images/product_37.jpg"
    }
];
var selected = 0;
var cart = [];
var favorites = [];
var category = "الكل";

// اختصار للحصول على عنصر من HTML
function element(id) {
    return document.getElementById(id);
}
// إظهار صفحة واحدة وإخفاء البقية
function showPage() {
    var number = Number(location.hash.substring(1)) || 0;
    if (number < 0 || number > 13 || number % 1 !== 0) number = 0;
    for (var i = 0; i < 14; i++) {
        element("page" + i).hidden = (i !== number);
    }
    window.scrollTo(0, 0);
}
function go(number) {
    location.hash = number;
    showPage();
}
// البحث والتصنيف
function filterCategory(name) {
    category = name;
    element("search").value = "";
    searchProducts();
    go(1);
}
function searchProducts() {
    var query = element("search").value.toLowerCase();
    var cards = element("products").children;
    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var matchName = card.dataset.name.toLowerCase().includes(query);
        var matchCategory = category === "الكل" || card.dataset.category === category;
        card.hidden = !(matchName && matchCategory);
    }
}
// تفاصيل المنتج
function detail(index) {
    selected = index;
    var product = products[index];
    element("detailImage").src = product.image;
    element("detailName").textContent = product.name;
    element("detailPrice").textContent = product.price + " ر.ي";
    go(2);
}
// إضافة وحذف المنتجات من السلة
function addCart() {
    cart.push(selected);
    updateCart();
    go(4);
}
function removeCart(index) {
    cart.splice(index, 1);
    updateCart();
}
function updateCart() {
    var total = 0;
    var content = "";
    for (var i = 0; i < cart.length; i++) {
        var product = products[cart[i]];
        total += product.price;
        content += '<div class="panel">' + product.name + ' — ' + product.price + ' ر.ي <button onclick="removeCart(' + i + ')">حذف</button></div>';
    }
    element("cartList").innerHTML = content || "السلة فارغة";
    element("total").textContent = "المجموع: " + total + " ر.ي";
}
// حفظ المفضلة
function addFavorite() {
    if (!favorites.includes(selected)) favorites.push(selected);
    var content = "";
    for (var i = 0; i < favorites.length; i++) {
        content += '<p>' + products[favorites[i]].name + '</p>';
    }
    element("favorites").innerHTML = content;
    go(8);
}
// مقارنة الأسعار
function compare() {
    var first = products[Number(element("compare1").value)];
    var second = products[Number(element("compare2").value)];
    element("comparison").textContent = first.name + ": " + first.price + " ر.ي | " + second.name + ": " + second.price + " ر.ي";
}
// اقتراح الهواتف حسب الميزانية باستخدام if و for
function recommend() {
    var budget = Number(element("budget").value);
    var result = "";
    for (var i = 0; i < products.length; i++) {
        var product = products[i];
        if (product.category === "هواتف" && product.price <= budget) {
            result += '<p>' + product.name + ' — ' + product.price + ' ر.ي</p>';
        }
    }
    element("recommendation").innerHTML = result || "لا توجد أجهزة ضمن الميزانية";
}
// تشغيل الموقع عند فتحه أو تغيير الرابط
window.addEventListener("hashchange", showPage);
updateCart();
compare();
showPage();

// البحث من أعلى الموقع
function globalSearch() {
    category = "الكل";
    element("search").value = element("globalSearch").value;
    searchProducts();
    go(1);
}
// تمييز الصفحة الحالية في قائمة التنقل
function activeNavigation() {
    var links = document.querySelectorAll(".desktop-nav a, .mobile-nav a");
    for (var i = 0; i < links.length; i++) {
        links[i].classList.toggle("active", links[i].getAttribute("href") === (location.hash || "#0"));
    }
}
window.addEventListener("hashchange", activeNavigation);
activeNavigation();
