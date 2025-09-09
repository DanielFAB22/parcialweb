const formulario = document.getElementById('form');

    
    formulario.addEventListener('submit', function(event) {
      event.preventDefault(); 
      const usuario = document.getElementById('usuario').value;
      const contraseña = document.getElementById('exampleInputPassword1').value;
      

      
      console.log(`Usuario: ${usuario}\nContraseña: ${contraseña}`);
      
    });

