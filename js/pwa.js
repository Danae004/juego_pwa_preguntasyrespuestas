// Registrar Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('/sw.js')
      .then(function(registration) {
        console.log('Service Worker registrado con éxito: ', registration.scope);
      })
      .catch(function(error) {
        console.log('Error al registrar Service Worker: ', error);
      });
  });
}

// Instalar app
let deferredPrompt;
const installBtn = document.createElement('button');
installBtn.textContent = '📲 Instalar App';
installBtn.className = 'btn-install';
installBtn.style.cssText = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 12px 16px;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  z-index: 1000;
  font-size: 14px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  transition: all 0.3s ease;
`;

installBtn.addEventListener('mouseenter', () => {
  installBtn.style.transform = 'scale(1.05)';
});

installBtn.addEventListener('mouseleave', () => {
  installBtn.style.transform = 'scale(1)';
});

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  
  // Mostrar botón de instalación después de 3 segundos
  setTimeout(() => {
    if (deferredPrompt) {
      document.body.appendChild(installBtn);
    }
  }, 3000);
  
  installBtn.addEventListener('click', () => {
    installBtn.style.display = 'none';
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('Usuario instaló la app');
      } else {
        console.log('Usuario rechazó la instalación');
        // Volver a mostrar el botón después de 10 segundos
        setTimeout(() => {
          if (deferredPrompt) {
            document.body.appendChild(installBtn);
          }
        }, 10000);
      }
      deferredPrompt = null;
    });
  });
});

// Ocultar botón si la app ya está instalada
window.addEventListener('appinstalled', () => {
  console.log('App instalada');
  installBtn.style.display = 'none';
  deferredPrompt = null;
});