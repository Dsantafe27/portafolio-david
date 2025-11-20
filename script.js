// nav toggle (móvil)
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('navLinks');
if(navToggle){
  navToggle.addEventListener('click', ()=> {
    navLinks.classList.toggle('show');
  });
}

// Form handling (contacto.html)
// Si existe el formulario, lo conectamos.
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', async function(e){
    e.preventDefault();
    const alertEl = document.getElementById('formAlert');
    alertEl.textContent = 'Enviando...';

    const payload = {
      nombre: this.name?.value || '',
      email: this.email?.value || '',
      mensaje: this.message?.value || ''
    };

    try {
      // Envío simulado con JSONPlaceholder
      const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });

      if(res.ok){
        alertEl.textContent = 'Mensaje enviado correctamente (simulado). Gracias!';
        this.reset();
      } else {
        alertEl.textContent = 'Error al enviar. Intenta de nuevo.';
      }
    } catch(err){
      alertEl.textContent = 'Error de red: ' + err.message;
    }
  });
}
