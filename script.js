function revealElements() {
 const paragraphs = document.querySelectorAll('.reveal');
 const windowHeight = window.innerHeight;
 const revealPoint = 100;

 paragraphs.forEach(paragraph => {
   const revealTop = paragraph.getBoundingClientRect().top;

   if (revealTop < windowHeight - revealPoint) {
     paragraph.classList.add('active');
   }
 });
}

// Ativa a verificação ao carregar e ao scrollar a página
window.addEventListener('DOMContentLoaded', revealElements);
window.addEventListener('scroll', revealElements);