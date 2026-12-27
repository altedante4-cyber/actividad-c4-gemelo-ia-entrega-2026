document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.boton-menu');
  const navigation = document.querySelector('.navegacion-principal');

  if (menuButton && navigation) {
    const setMenuOpen = (isOpen) => {
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.querySelector('.solo-lectura').textContent = isOpen ? 'Cerrar menú' : 'Abrir menú';
      menuButton.classList.toggle('menu-abierto', isOpen);
      navigation.classList.toggle('menu-visible', isOpen);
    };

    menuButton.addEventListener('click', () => {
      const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isExpanded);
    });

    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenuOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuButton.focus();
      }
    });
  }

  const galleryImages = document.querySelectorAll('.rejilla-imagenes img');
  if (galleryImages.length) {
    const dialog = document.createElement('dialog');
    dialog.classList.add('visor-imagen');
    dialog.setAttribute('aria-label', 'Vista ampliada de la imagen');
    dialog.innerHTML = '<button class="visor-cerrar" type="button" aria-label="Cerrar imagen">×</button><img class="visor-foto" alt=""><p class="visor-descripcion"></p>';
    document.body.append(dialog);
    const dialogImage = dialog.querySelector('.visor-foto');
    const dialogDescription = dialog.querySelector('.visor-descripcion');
    const closeButton = dialog.querySelector('.visor-cerrar');

    galleryImages.forEach((image) => {
      image.setAttribute('tabindex', '0');
      image.setAttribute('role', 'button');
      image.setAttribute('aria-haspopup', 'dialog');
      const openImage = () => {
        dialogImage.src = image.currentSrc || image.src;
        dialogImage.alt = image.alt;
        dialogDescription.textContent = image.closest('figure')?.querySelector('figcaption')?.textContent.trim() || image.alt;
        dialog.showModal();
        dialog.classList.add('visor-abierto');
        closeButton.focus();
      };
      image.addEventListener('click', openImage);
      image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openImage();
        }
      });
    });

    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      dialog.classList.remove('visor-abierto');
      const focusedImage = [...galleryImages].find((image) => image.src === dialogImage.src);
      focusedImage?.focus();
    });
  }

  const contactForm = document.querySelector('#formulario-contacto');
  if (contactForm) {
    const email = contactForm.querySelector('#email');
    const emailError = contactForm.querySelector('#error-email');
    const message = contactForm.querySelector('#mensaje');
    const messageError = document.createElement('span');
    messageError.id = 'error-mensaje';
    messageError.setAttribute('role', 'alert');
    message.insertAdjacentElement('afterend', messageError);
    message.setAttribute('aria-describedby', 'error-mensaje');

    const validateEmail = () => {
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      emailError.textContent = valid || !email.value ? '' : 'Introduce un email válido, por ejemplo nombre@dominio.com.';
      email.setAttribute('aria-invalid', String(!valid && Boolean(email.value)));
      return valid;
    };
    const validateMessage = () => {
      const valid = message.value.trim().length >= 5;
      messageError.textContent = valid || !message.value ? '' : 'Escribe un mensaje de al menos 5 caracteres.';
      message.setAttribute('aria-invalid', String(!valid && Boolean(message.value)));
      return valid;
    };

    email.addEventListener('input', validateEmail);
    message.addEventListener('input', validateMessage);
    email.addEventListener('invalid', () => {
      emailError.textContent = email.validity.valueMissing
        ? 'Escribe tu correo electrónico.'
        : 'Introduce un email válido, por ejemplo nombre@dominio.com.';
      email.setAttribute('aria-invalid', 'true');
    });
    message.addEventListener('invalid', () => {
      messageError.textContent = message.validity.valueMissing
        ? 'Escribe un mensaje.'
        : 'Escribe un mensaje de al menos 5 caracteres.';
      message.setAttribute('aria-invalid', 'true');
    });
    contactForm.addEventListener('submit', (event) => {
      const emailValid = validateEmail();
      const messageValid = validateMessage();
      if (!emailValid || !messageValid) {
        event.preventDefault();
        (!emailValid ? email : message).focus();
      } else {
        event.preventDefault();
        let status = contactForm.querySelector('.formulario-estado');
        if (!status) {
          status = document.createElement('p');
          status.className = 'formulario-estado';
          status.setAttribute('role', 'status');
          contactForm.append(status);
        }
        status.textContent = 'Formulario validado. El envío estará disponible cuando se conecte un servicio de correo.';
      }
    });
  }
});
