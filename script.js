/* navegação mobile, animações e formulário */
document.addEventListener('DOMContentLoaded', function () 
{
  
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.nav-links');

  if (mobileBtn && nav) 
    {

    mobileBtn.addEventListener('click', () => 
      {

      const isVisible = nav.style.display === 'flex';
      if (isVisible) 
        {
        nav.style.display = 'none';
      } else 
        {
          
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.gap = '10px';
        nav.style.background = 'rgba(10,10,10,0.98)';
        nav.style.padding = '12px';
        nav.style.position = 'absolute';
        nav.style.right = '16px';
        nav.style.top = '64px';
        nav.style.borderRadius = '10px';
      }
    });

    // fechar quando clicar fora (mobile)
    document.addEventListener('click', (e) => 
      {

      if (window.innerWidth < 640) 
        {

        const target = e.target;
        if (!mobileBtn.contains(target) && nav.style.display === 'flex' && !nav.contains(target)) 
          {
          nav.style.display = 'none';
        }
      }
    });
  }

  const fadeEls = document.querySelectorAll('.fade-in');
  fadeEls.forEach((el, idx) => 
    {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => {
      el.style.transition = 'opacity 420ms ease, transform 420ms ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 80 + idx * 80);
  });

  // Função contato
  const form = document.getElementById('contactForm');
  if (form) 
    {
    const feedback = document.getElementById('feedback');
    form.addEventListener('submit', function (ev) 
    {
      ev.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const mensagem = document.getElementById('mensagem').value.trim();

      if (!nome || !email || !mensagem) 
        {
        feedback.textContent = 'Por favor, preencha todos os campos.';
        feedback.style.color = '#ffb86b';
        return;
      }

      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email)) 
        {
        feedback.textContent = 'Digite um e-mail válido.';
        feedback.style.color = '#ffb86b';
        return;
      }

      feedback.textContent = 'Enviando...';
      feedback.style.color = '#9aa0a6';

      setTimeout(() => {
        feedback.textContent = 'Mensagem enviada com sucesso! Obrigado.';
        feedback.style.color = '#8ef08e';
        form.reset();
      }, 900);

    });

  }
  
});
