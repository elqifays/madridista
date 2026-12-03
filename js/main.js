document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    const tabBtns = document.querySelectorAll('.tab-btn');
    const productCards = document.querySelectorAll('.product-card');
    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const category = btn.getAttribute('data-filter');
                productCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        const jerseySelect = document.getElementById('jerseySelect');
        const qtyInput = document.getElementById('qty');
        const patchSelect = document.getElementById('patchSelect');
        const customCheck = document.getElementById('customNameset');
        const customFields = document.getElementById('customFields');

        const params = new URLSearchParams(window.location.search);
        const itemParam = params.get('item');
        if (itemParam && jerseySelect) {
            for (let i = 0; i < jerseySelect.options.length; i++) {
                if (jerseySelect.options[i].value === itemParam) {
                    jerseySelect.selectedIndex = i;
                    break;
                }
            }
        }

        function recalculate() {
            const opt = jerseySelect.options[jerseySelect.selectedIndex];
            const basePrice = parseInt(opt.getAttribute('data-price')) || 0;
            const qty = parseInt(qtyInput.value) || 1;
            const patchPrice = parseInt(patchSelect.options[patchSelect.selectedIndex].getAttribute('data-price')) || 0;
            const namesetPrice = customCheck.checked ? 150000 : 0;

            const total = (basePrice + patchPrice + namesetPrice) * qty;

            document.getElementById('sumProduct').textContent = opt.text.split(' — ')[0];
            document.getElementById('sumQty').textContent = qty + ' PCS';
            document.getElementById('sumPatch').textContent = patchPrice > 0 ? 'Rp ' + patchPrice.toLocaleString('id-ID') + ' / pcs' : 'Tanpa Patch';
            document.getElementById('sumNameset').textContent = customCheck.checked ? 'Rp 150.000 / pcs' : 'Polos';
            document.getElementById('sumTotal').textContent = 'Rp ' + total.toLocaleString('id-ID');
        }

        customCheck.addEventListener('change', () => {
            customFields.style.display = customCheck.checked ? 'block' : 'none';
            recalculate();
        });

        jerseySelect.addEventListener('change', recalculate);
        qtyInput.addEventListener('input', recalculate);
        patchSelect.addEventListener('change', recalculate);

        recalculate();

        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nama = document.getElementById('nama').value;
            const produk = jerseySelect.options[jerseySelect.selectedIndex].text.split(' — ')[0];
            const size = document.getElementById('sizeSelect').value;
            const qty = qtyInput.value;
            const total = document.getElementById('sumTotal').textContent;

            let customDetail = '';
            if (customCheck.checked) {
                const cName = document.getElementById('customName').value || '-';
                const cNum = document.getElementById('customNumber').value || '-';
                customDetail = `%0A- Custom Nameset: ${cName.toUpperCase()} #${cNum}`;
            }

            const text = `HALO! SAYA INGIN MEMESAN JERSEY REAL MADRID:%0A` +
                         `- Nama: ${nama}%0A` +
                         `- Jersey: ${produk}%0A` +
                         `- Ukuran: ${size}%0A` +
                         `- Jumlah: ${qty} pcs${customDetail}%0A` +
                         `- Total Estimasi: ${total}`;

            alert(`Terima kasih ${nama}! Pesanan jersey Real Madrid Anda telah disiapkan. Anda akan diarahkan ke WhatsApp untuk konfirmasi.`);
            window.open(`https://wa.me/6289685049450?text=${text}`, '_blank');
        });
    }
});



// Shopping cart + marketplace-style checkout
const CART_KEY = 'madridista_cart_v1';
const PRODUCT_DATA = {
 'rm-home-auth': {name:'Real Madrid Home Authentic', price:1499000, image:'assets/products/jersey-home.webp'},
 'rm-home-rep': {name:'Real Madrid Home Stadium', price:1150000, image:'assets/products/jersey-pink.jpg'},
 'rm-away': {name:'Real Madrid Away Jersey', price:1199000, image:'assets/products/jersey-dark.jpg'},
 'rm-third': {name:'Real Madrid Third Jersey', price:1199000, image:'assets/products/jersey-third.webp'},
 'rm-ucl': {name:'Real Madrid 15 UCL Winners Jersey', price:1650000, image:'assets/products/jersey-ucl.webp'},
 'rm-retro': {name:'Real Madrid 1999/2000 Retro Jersey', price:1350000, image:'assets/products/jersey-retro.png'},
 'rm-black': {name:'Real Madrid Black Jersey', price:1299000, image:'assets/products/jersey-black.webp'},
 'rm-away-2425': {name:'Real Madrid Away Jersey 24/25', price:1249000, image:'assets/products/jersey-away-24-25-orange.webp'},
 'rm-away-2526': {name:'Real Madrid Away Authentic 25/26', price:1599000, image:'assets/products/jersey-away-auth-25-26-blue.webp'},
 'rm-retro-purple': {name:'Real Madrid Retro Purple 2017 Jersey', price:1399000, image:'assets/products/jersey-retro-purple-2017.webp'},
 'rm-blue-pattern': {name:'Real Madrid Blue Pattern Jersey', price:1299000, image:'assets/products/jersey-blue-pattern.webp'},
 'rm-white-stripes': {name:'Real Madrid Classic White Stripes Jersey', price:1349000, image:'assets/products/jersey-white-stripes.webp'},
 'rm-lfstlr-purple': {name:'Real Madrid LFSTLR Purple Jersey', price:1299000, image:'assets/products/jersey-lfstlr-purple.webp'},
 'rm-originals-blue': {name:'Real Madrid Originals Blue T-Shirt', price:999000, image:'assets/products/tshirt-originals-blue.webp'},
 'rm-originals-purple': {name:'Real Madrid Originals Purple T-Shirt', price:999000, image:'assets/products/tshirt-originals-purple.webp'}
};
function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY)||'[]')}catch(e){return []}}
function saveCart(c){localStorage.setItem(CART_KEY,JSON.stringify(c));updateCartCount()}
function updateCartCount(){const n=getCart().reduce((s,i)=>s+i.qty,0);document.querySelectorAll('.cart-count').forEach(el=>el.textContent=n)}
function addToCart(id){const p=PRODUCT_DATA[id];if(!p)return;let c=getCart(), item=c.find(x=>x.id===id);if(item)item.qty++;else c.push({id,qty:1,size:'M'});saveCart(c);alert(p.name+' ditambahkan ke keranjang.');}
function formatRp(n){return 'Rp '+Number(n).toLocaleString('id-ID')}
function renderCart(){const box=document.getElementById('cartItems');if(!box)return;let c=getCart();const empty=document.getElementById('cartEmpty'),content=document.getElementById('cartContent');if(!c.length){empty.style.display='block';content.style.display='none';return}empty.style.display='none';content.style.display='grid';let sub=0;box.innerHTML=c.map((i,idx)=>{const p=PRODUCT_DATA[i.id];sub+=p.price*i.qty;return `<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${formatRp(p.price)} / pcs</p><div class="qty-control"><button type="button" data-cart-action="minus" data-index="${idx}">−</button><span>${i.qty}</span><button type="button" data-cart-action="plus" data-index="${idx}">+</button></div><br><button type="button" class="remove-cart" data-cart-action="remove" data-index="${idx}">Hapus</button></div><div class="cart-price">${formatRp(p.price*i.qty)}</div></div>`}).join('');document.getElementById('cartSubtotal').textContent=formatRp(sub);document.getElementById('cartShipping').textContent='Rp 18.000';document.getElementById('cartTotal').textContent=formatRp(sub+18000)}
function renderCheckout(){const box=document.getElementById('checkoutItems');if(!box)return;let c=getCart();if(!c.length){box.innerHTML='<p>Keranjang kosong. Silakan kembali ke produk.</p>';return}let sub=0;box.innerHTML=c.map(i=>{const p=PRODUCT_DATA[i.id];sub+=p.price*i.qty;return `<div class="checkout-item"><span>${p.name} <small>× ${i.qty}</small></span><strong>${formatRp(p.price*i.qty)}</strong></div>`}).join('');const ship=Number(document.querySelector('input[name="shipping"]:checked')?.value||18000);document.getElementById('coSubtotal').textContent=formatRp(sub);document.getElementById('coShipping').textContent=formatRp(ship);document.getElementById('coTotal').textContent=formatRp(sub+ship)}
document.addEventListener('click',e=>{const add=e.target.closest('.add-cart');if(add){addToCart(add.dataset.id);return}const action=e.target.closest('[data-cart-action]');if(action){let c=getCart(),i=Number(action.dataset.index),a=action.dataset.cartAction;if(!c[i])return;if(a==='plus')c[i].qty++;if(a==='minus'){c[i].qty--;if(c[i].qty<1)c.splice(i,1)}if(a==='remove')c.splice(i,1);saveCart(c);renderCart();renderCheckout()}});
document.addEventListener('DOMContentLoaded',()=>{updateCartCount();renderCart();renderCheckout();document.querySelectorAll('input[name="shipping"]').forEach(r=>r.addEventListener('change',renderCheckout));const form=document.getElementById('checkoutForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();const c=getCart();if(!c.length){alert('Keranjang masih kosong.');return}let lines=c.map(i=>`- ${PRODUCT_DATA[i.id].name} x${i.qty}`).join('%0A');const ship=document.querySelector('input[name="shipping"]:checked');const pay=document.querySelector('input[name="payment"]:checked');const total=document.getElementById('coTotal').textContent;const text=`HALO! SAYA INGIN CHECKOUT JERSEY REAL MADRID:%0A${lines}%0A- Nama: ${document.getElementById('coName').value}%0A- WhatsApp: ${document.getElementById('coPhone').value}%0A- Alamat: ${document.getElementById('coAddress').value}%0A- Pengiriman: ${ship.dataset.label} (${formatRp(ship.value)})%0A- Pembayaran: ${pay.value}%0A- Catatan: ${document.getElementById('coNote').value||'-'}%0A- TOTAL: ${total}`;window.open(`https://wa.me/6289685049450?text=${text}`,'_blank');});});

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(function(button) {
    button.addEventListener('click', function() {
        var item = button.parentElement;
        document.querySelectorAll('.faq-item').forEach(function(other) {
            if (other !== item) other.classList.remove('open');
        });
        item.classList.toggle('open');
    });
});


// WhatsApp admin floating button
document.addEventListener('DOMContentLoaded', function(){
    if(document.querySelector('.whatsapp-float')) return;
    const wa=document.createElement('a');
    wa.className='whatsapp-float';
    wa.href='https://wa.me/6289685049450?text=Halo%20Madridista%20Jersey%20Store,%20saya%20ingin%20bertanya%20tentang%20produk%20jersey%20Real%20Madrid.';
    wa.target='_blank';
    wa.rel='noopener noreferrer';
    wa.innerHTML='<span class="wa-icon">☏</span><span class="wa-label">Chat WhatsApp</span>';
    document.body.appendChild(wa);
});
