

  const hamburger = document.querySelector("#hamburger");
  const navOdkazy = document.querySelector("#nav-odkazy");

  hamburger.addEventListener('click',()=>{
    const otevreno = navOdkazy.classList.toggle("is-open");
    hamburger.setAttribute("aria-expanded", String(otevreno));
  });
