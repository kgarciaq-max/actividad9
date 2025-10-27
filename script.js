document.addEventListener('DOMContentLoaded', function(){
  const loginSection = document.getElementById('loginSection');
  const mainApp = document.getElementById('mainApp');
  const loginBtn = document.getElementById('loginBtn');
  const demoBtn = document.getElementById('demoBtn');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const addItemBtn = document.getElementById('addItemBtn');
  const itemsContainer = document.getElementById('itemsContainer');
  const calcBtn = document.getElementById('calcBtn');
  const clearBtn = document.getElementById('clearBtn');
  const totalText = document.getElementById('totalText');
  const breakdown = document.getElementById('breakdown');
  const applyDiscount = document.getElementById('applyDiscount');
  const shipping = document.getElementById('shipping');
  const notes = document.getElementById('notes');
  const showMessage = document.getElementById('showMessage');

  // Login
  function tryLogin(user, pass){
    if(user === 'alumno' && pass === '2025'){
      loginSection.classList.add('hidden');
      mainApp.classList.remove('hidden');
      alert('Bienvenido alumno!');
      return true;
    } else {
      alert('Usuario o contraseña incorrectos');
      return false;
    }
  }

  loginBtn.addEventListener('click', function(){
    tryLogin(usernameInput.value.trim(), passwordInput.value.trim());
  });
  demoBtn.addEventListener('click', function(){
    tryLogin('alumno','2025');
  });

  // Crear fila de producto
  function createItemRow(index){
    const div = document.createElement('div');
    div.className = 'item';
    div.dataset.index = index;
    div.innerHTML = `
      <input type="text" class="productName" placeholder="Producto">
      <input type="number" class="productQty" placeholder="Cantidad" min="1" value="1" style="width:80px;">
      <input type="number" class="productPrice" placeholder="Precio Q" min="0" value="0" step="0.01" style="width:110px;">
      <select class="vat">
        <option value="0">Sin IVA</option>
        <option value="0.12">IVA 12%</option>
      </select>
      <button class="removeBtn">Eliminar</button>
    `;
    div.querySelector('.removeBtn').addEventListener('click', function(){
      div.remove();
      refreshIndices();
    });
    return div;
  }

  function refreshIndices(){
    const rows = itemsContainer.querySelectorAll('.item');
    rows.forEach((r,i)=> r.dataset.index = i);
  }

  addItemBtn.addEventListener('click', function(){
    const count = itemsContainer.querySelectorAll('.item').length;
    if(count >= 5){
      alert('Solo se permiten 5 productos.');
      return;
    }
    const row = createItemRow(count);
    itemsContainer.appendChild(row);
  });

  // Limpiar todo
  clearBtn.addEventListener('click', function(){
    itemsContainer.innerHTML = '';
    totalText.textContent = 'Q0.00';
    breakdown.innerHTML = '';
    applyDiscount.checked = false;
    shipping.value = '0';
    notes.value = '';
  });

  // Mostrar notas (message box)
  showMessage.addEventListener('click', function(){
    const text = notes.value.trim() || 'Sin notas';
    alert('Notas: ' + text);
  });

  // Calcular total
  calcBtn.addEventListener('click', function(){
    const rows = itemsContainer.querySelectorAll('.item');
    if(rows.length === 0){
      alert('Agrega al menos un producto.');
      return;
    }
    let subtotal = 0;
    let details = [];

    // estructura for
    for(let i=0; i<rows.length; i++){
      const r = rows[i];
      const name = r.querySelector('.productName').value || ('Producto '+(i+1));
      const qty = parseFloat(r.querySelector('.productQty').value) || 0;
      const price = parseFloat(r.querySelector('.productPrice').value) || 0;
      const vatRate = parseFloat(r.querySelector('.vat').value) || 0;

      if(qty <= 0){ // estructura if
        alert('Cantidad inválida en ' + name);
        return;
      }

      const line = qty * price;
      const lineVat = line * vatRate;
      const lineTotal = line + lineVat;
      subtotal += lineTotal;
      details.push({name, qty, price, vatRate, lineTotal});
    }

    const shippingCost = parseFloat(shipping.value) || 0;
    let total = subtotal + shippingCost;

    if(applyDiscount.checked){
      total *= 0.90; // 10% descuento
    }

    const pay = document.querySelector('input[name="pay"]:checked').value;
    if(pay === 'card'){
      total *= 1.02; // recargo 2%
    }

    totalText.textContent = 'Q' + total.toFixed(2);
    breakdown.innerHTML = '<strong>Desglose:</strong><br>';
    details.forEach(d=>{
      breakdown.innerHTML += `${d.qty} x ${d.name} = Q${d.lineTotal.toFixed(2)} (IVA ${(d.vatRate*100)}%)<br>`;
    });
    breakdown.innerHTML += `<br>Subtotal: Q${subtotal.toFixed(2)}<br>`;
    breakdown.innerHTML += `Envío: Q${shippingCost.toFixed(2)}<br>`;
    if(applyDiscount.checked) breakdown.innerHTML += `Descuento 10% aplicado<br>`;
    if(pay === 'card') breakdown.innerHTML += `Recargo 2% por tarjeta<br>`;
  });
});
