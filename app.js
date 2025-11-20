
document.addEventListener("DOMContentLoaded", () => {
  const popupContent = document.querySelector(".popup-content");
  if (!popupContent) return;

  const emailInput = popupContent.querySelector('input[type="email"]');
  const subscribeBtn = popupContent.querySelector("button");

  
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  subscribeBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();

    
    if (email === "") {
      alert("Please enter your email address ");
      return;
    }

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    
    alert("Subscribed successfully ");
    subscribeBtn.textContent = "Subscribed";
    subscribeBtn.disabled = true;
    subscribeBtn.classList.add("subscribed");
  });
});




const faders = document.querySelectorAll('.fade-in, .fade-left, .fade-right');

const appearOptions = {
  threshold: 0.2
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry, index) => {
    if (!entry.isIntersecting) return;

  
    setTimeout(() => {
      entry.target.classList.add('visible');
    }, index * 150); 

    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(el => {
  appearOnScroll.observe(el);
});



