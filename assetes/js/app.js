// elements select kora
const hamburger = document.getElementById('hamburger');
const sidebar   = document.getElementById('sidebar');
const overlay   = document.getElementById('overlay');

// sidebar open/close togggle korar function
function toggleSidebar(){
  hamburger.classList.toggle('active'); // hamburger -> X icon
  sidebar.classList.toggle('open');     // sidebar slide in/out
  overlay.classList.toggle('show');     // dark overlay show/hide
}

// hamburger button e click korle sidebar open hobe
hamburger.addEventListener('click', toggleSidebar);

// overlay (bairer dark part) e click korle sidebar close hobe
overlay.addEventListener('click', toggleSidebar);

// sidebar er kono link e click korle sidebar automatically close hobe
document.querySelectorAll('.sidebar-menu a').forEach(link => {
  link.addEventListener('click', () => {
    if(sidebar.classList.contains('open')){
      toggleSidebar();
    }
  });
});