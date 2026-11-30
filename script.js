const roleFilter = document.getElementById('role-filter');
const playerCards = document.querySelectorAll('.album .title');

if (roleFilter) {
  function filterPlayers() {
    const selectedRole = roleFilter.value;

    playerCards.forEach(function (card) {
      const cardRole = card.getAttribute('data-role');

      if ((selectedRole === 'wszyscy' && cardRole !== 'Legendy') || cardRole === selectedRole) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }

  roleFilter.addEventListener('change', filterPlayers);

  filterPlayers();
}

const sparingForm = document.getElementById('sparing-form');
const formStatus = document.getElementById('form-status');

if (sparingForm) {
  sparingForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const teamName = document.getElementById('team-name').value;
    formStatus.textContent = 'Dziękujemy, ' + teamName + '! Twoje zgłoszenie na sparing zostało zapisane.';
    formStatus.hidden = false;

    sparingForm.reset();
  });
}


const button = document.getElementById('light-button');

if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('lightmode');
  if (button) {
    button.textContent = '🌙';
  }
}

if(button){
button.addEventListener('click',function ()  {
  document.body.classList.toggle('lightmode');
  if(document.body.classList.contains('lightmode')){
    button.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  }else{
    button.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  }
});
}