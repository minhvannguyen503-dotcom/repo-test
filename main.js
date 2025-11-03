// Khi scroll, header có thể thay đổi style
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if(window.pageYOffset > 100) {
    header.style.backgroundColor = '#fff';
    header.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
  } else {
    header.style.backgroundColor = 'transparent';
    header.style.boxShadow = 'none';
  }
});

// Hiệu ứng hiện khi cuộn
window.addEventListener("scroll", function() {
  let reveals = document.querySelectorAll(".reveal");

  for (let i = 0; i < reveals.length; i++) {
    let windowHeight = window.innerHeight;
    let elementTop = reveals[i].getBoundingClientRect().top;
    let elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
});