// DATOS EDITABLES — precios en soles
const CONFIG = {
  kitPrice: 79.90,
  separatePrice: 86.30,
  contents: [
    'Bloqueador FPS 50 x 200 ml',
    'Suero de rehidratación oral x 500 ml',
    'Repelente spray x 120 ml',
    'Gel de aloe vera x 200 g'
  ],
  surcoShipping: 5,
  surcoFreeFrom: 120,
  otherShipping: 8,
  whatsapp: '51999999999'
};

const districts = ['Santiago de Surco', 'Barranco', 'Chorrillos', 'San Borja'];
const byId = id => document.getElementById(id);
const cents = amount => Math.round(amount * 100);
const money = amountInCents => `S/ ${(amountInCents / 100).toFixed(2)}`;

function calculateOrder(quantity, delivery, district) {
  const subtotal = quantity * cents(CONFIG.kitPrice);
  let shipping = 0;
  if (delivery === 'delivery') {
    shipping = district === districts[0]
      ? (subtotal >= cents(CONFIG.surcoFreeFrom) ? 0 : cents(CONFIG.surcoShipping))
      : cents(CONFIG.otherShipping);
  }
  return { subtotal, shipping, total: subtotal + shipping };
}

byId('kit-title').textContent = `Kit Verano Protegido – ${money(cents(CONFIG.kitPrice))}`;
CONFIG.contents.forEach(item => {
  const li = document.createElement('li');
  li.textContent = item;
  byId('contents').append(li);
});
byId('savings').textContent = `Por separado: ${money(cents(CONFIG.separatePrice))}. Ahorras ${money(cents(CONFIG.separatePrice) - cents(CONFIG.kitPrice))}`;
for (let n = 1; n <= 10; n++) byId('quantity').add(new Option(String(n), String(n)));
districts.forEach(district => byId('district').add(new Option(district, district)));

function deliveryMode() {
  return document.querySelector('input[name="delivery"]:checked').value;
}

function resetPreview() {
  byId('district-field').hidden = deliveryMode() !== 'delivery';
  byId('summary').hidden = true;
  byId('whatsapp').removeAttribute('href');
}

document.querySelectorAll('input[name="delivery"], #quantity, #district')
  .forEach(control => control.addEventListener('change', resetPreview));

byId('preview').addEventListener('click', () => {
  const quantity = Number(byId('quantity').value);
  const delivery = deliveryMode();
  const district = byId('district').value;
  const order = calculateOrder(quantity, delivery, district);
  byId('sum-quantity').textContent = String(quantity);
  byId('sum-subtotal').textContent = money(order.subtotal);
  byId('sum-shipping').textContent = money(order.shipping);
  byId('sum-total').textContent = money(order.total);
  const deliveryText = delivery === 'pickup' ? 'Recojo en tienda' : `Delivery a ${district}`;
  const message = `Hola Rosa, quiero pedir ${quantity} Kit Verano Protegido. Entrega: ${deliveryText}. Total referencial: ${money(order.total)}.`;
  byId('whatsapp').href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
  byId('summary').hidden = false;
  byId('summary').focus();
});
