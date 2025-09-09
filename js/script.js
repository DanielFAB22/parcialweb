const formulario = document.getElementById('form');
formulario.addEventListener('submit', function(event) {
      event.preventDefault(); 
      const nombre = document.getElementById('nombre').value;
      const email = document.getElementById('exampleInputEmail1').value;
      const apellido = document.getElementById('apellido').value;

      alert(`Nombre: ${nombre}\nApellido: ${apellido}\nEmail: ${email}`);
      
      
    });

  
  