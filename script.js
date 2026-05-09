// === Login form -> dashboard ===
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    window.location.href = 'dashboard.html';
  });

  const eyeBtn = document.getElementById('toggleEye');
  const passInput = document.getElementById('pass');
  if (eyeBtn && passInput) {
    eyeBtn.addEventListener('click', () => {
      passInput.type = passInput.type === 'password' ? 'text' : 'password';
    });
  }
}

// === Semester loader (consulta de calificaciones) ===
const sem1 = document.getElementById('sem1');
const loader = document.getElementById('loader');
if (sem1 && loader) {
  sem1.addEventListener('click', (e) => {
    e.preventDefault();
    loader.hidden = false;
    setTimeout(() => {
      window.location.href = sem1.getAttribute('href');
    }, 900);
  });
}
