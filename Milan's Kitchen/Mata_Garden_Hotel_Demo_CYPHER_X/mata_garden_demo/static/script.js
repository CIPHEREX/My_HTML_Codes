const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split('T')[0];
const checkin = document.getElementById('checkin');
const checkout = document.getElementById('checkout');
checkin.min = localDate;
checkout.min = localDate;

checkin.addEventListener('change', () => {
  checkout.min = checkin.value;
  if (checkout.value && checkout.value <= checkin.value) checkout.value = '';
});

document.getElementById('bookingForm').addEventListener('submit', (event) => {
  event.preventDefault();

  if (checkout.value <= checkin.value) {
    document.getElementById('formMessage').textContent = 'Please choose a check-out date after check-in.';
    return;
  }

  const data = new FormData(event.currentTarget);
  const message = [
    'Hello Mata Garden Hotel, I would like to make a booking enquiry.',
    '',
    `Name: ${data.get('name')}`,
    `Check-in: ${data.get('checkin')}`,
    `Check-out: ${data.get('checkout')}`,
    `Guests: ${data.get('guests')}`,
    `Room preference: ${data.get('room')}`,
    `Additional request: ${data.get('extra') || 'None'}`,
    '',
    'Please confirm availability and current rates. Thank you.'
  ].join('\n');

  const whatsappUrl = `https://wa.me/2347065861640?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  document.getElementById('formMessage').textContent = 'WhatsApp is opening with your enquiry. This demo does not confirm a reservation.';
});
