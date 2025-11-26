function irCategorias() {
  window.location.href = "categorias.html";
}

function seleccionarCategoria(cat) {
  localStorage.setItem("categoria", cat);
  window.location.href = "juego.html";
}

// Navegación rápida con teclado (opcional)
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    if (window.location.pathname.includes('juego.html')) {
      window.location.href = 'categorias.html';
    } else if (window.location.pathname.includes('categorias.html')) {
      window.location.href = 'index.html';
    }
  }
});