const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

document.querySelectorAll('[data-treatment]').forEach(link => link.addEventListener('click', () => {
  const select = document.getElementById('serviceSelect');
  select.value = link.dataset.treatment;
}));

// The date picker prevents selecting a date in the past.
const dateInput = document.getElementById('bookingDate');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localToday;

document.getElementById('bookingForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Spa Reservation Request - ' + data.get('name'));
  const body = encodeURIComponent(
    `Hello JKJRMF Wellness Retreat & Spa,\n\nI would like to request a reservation.\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nContact number: ${data.get('phone')}\nTreatment: ${data.get('service')}\nPreferred date: ${data.get('date')}\nPreferred time: ${data.get('time')}\nPreferred payment: ${data.get('payment')}\nAdditional notes: ${data.get('notes') || 'None'}\n\nPlease confirm availability and the final price. Thank you!`);
  document.getElementById('bookingStatus').textContent = 'Your email app should open with the reservation details. The booking is pending until the spa confirms it.';
  window.location.href = `mailto:jkjrmf@gmail.com?subject=${subject}&body=${body}`;
});

const reviewList = document.getElementById('reviewList');
function loadReviews() {
  const reviews = JSON.parse(localStorage.getItem('jkjrmfReviews') || '[]');
  reviews.forEach(review => addReviewCard(review, false));
}
function addReviewCard(review, prepend = true) {
  const card = document.createElement('article');
  card.className = 'review-card';
  const stars = document.createElement('div');
  stars.className = 'stars';
  stars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
  const comment = document.createElement('p');
  comment.textContent = `“${review.comment}”`;
  const author = document.createElement('small');
  author.textContent = `— ${review.name}`;
  card.append(stars, comment, author);
  if (prepend) reviewList.prepend(card); else reviewList.append(card);
}
document.getElementById('reviewForm').addEventListener('submit', event => {
  event.preventDefault();
  const review = {
    name: document.getElementById('reviewerName').value.trim(),
    rating: Number(document.getElementById('reviewRating').value),
    comment: document.getElementById('reviewText').value.trim()
  };
  if (!review.name || !review.comment) return;
  const reviews = JSON.parse(localStorage.getItem('jkjrmfReviews') || '[]');
  reviews.unshift(review);
  localStorage.setItem('jkjrmfReviews', JSON.stringify(reviews.slice(0, 30)));
  addReviewCard(review);
  event.currentTarget.reset();
});
document.getElementById('year').textContent = new Date().getFullYear();
loadReviews();

// Local spa chatbot: answers common questions and recommends treatments from this menu.
const chatLauncher = document.getElementById('chatLauncher');
const chatPanel = document.getElementById('chatPanel');
const chatClose = document.getElementById('chatClose');
const chatMessages = document.getElementById('chatMessages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatQuick = document.getElementById('chatQuick');

function toggleChat(open) {
  chatPanel.hidden = !open;
  chatLauncher.setAttribute('aria-expanded', String(open));
  if (open) chatInput.focus();
}
chatLauncher.addEventListener('click', () => toggleChat(chatPanel.hidden));
chatClose.addEventListener('click', () => toggleChat(false));

function addChatBubble(message, sender = 'bot') {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${sender}`;
  bubble.textContent = message;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

const spaRecommendations = [
  { keys: ['facial', 'glow', 'skin', 'face', 'hydration'], name: 'Express & Hydrating Facial', price: '₱500–₱1,500', reason: 'A refreshing facial focused on cleansing and hydration.' },
  { keys: ['hair', 'scalp', 'conditioning'], name: 'Hair Spa & Conditioning', price: '₱400–₱1,500', reason: 'A nourishing hair-care session for softer-feeling, conditioned hair.' },
  { keys: ['foot', 'feet', 'reflexology'], name: 'Foot Reflexology', price: '₱300–₱900', reason: 'A focused foot treatment for a restful break.' },
  { keys: ['neck', 'shoulder', 'back', 'tension'], name: 'Back, Neck & Shoulder', price: '₱300–₱600', reason: 'A focused massage for the back, neck, and shoulder area.' },
  { keys: ['relax', 'stress', 'massage', 'calm', 'unwind'], name: 'Swedish Relaxation Massage', price: '₱450–₱1,200', reason: 'A classic relaxation massage using smooth, flowing techniques.' },
  { keys: ['package', 'full', 'pamper', 'whole body', 'treat myself'], name: 'Head-to-Toe Saver Package', price: '₱800–₱1,500', reason: 'A value package combining selected care from head to toe.' },
  { keys: ['couple', 'friend', 'bestie', 'two people'], name: 'Couple & Bestie Promo', price: '₱1,000–₱2,500', reason: 'A shared spa experience for two friends or a couple.' }
];

function addTreatmentSuggestion(item) {
  const card = document.createElement('div');
  card.className = 'chat-suggestion';
  const title = document.createElement('strong');
  title.textContent = item.name;
  const detail = document.createElement('span');
  detail.textContent = `${item.reason} Estimated menu price: ${item.price}.`;
  const link = document.createElement('a');
  link.href = '#reservation';
  link.textContent = 'Choose this treatment';
  link.addEventListener('click', () => {
    document.getElementById('serviceSelect').value = item.name;
    toggleChat(false);
  });
  card.append(title, detail, link);
  chatMessages.appendChild(card);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function replyToChat(rawMessage) {
  const message = rawMessage.toLowerCase();
  if (/(hour|open|close|time|schedule)/.test(message)) {
    addChatBubble('We are open Monday to Sunday, 10:00 AM to 10:00 PM. You can request your preferred appointment using the reservation form.');
    return;
  }
  if (/(phone|number|call|contact|email|facebook|where|location|address)/.test(message)) {
    addChatBubble('You can reach JKJRMF at +63 9948241727 or jkjrmf@gmail.com. We are in Tagbina, Surigao del Sur. You can also visit our Facebook page from the Contact section.');
    return;
  }
  if (/(price|cost|how much|budget)/.test(message)) {
    addChatBubble('Our menu prices depend on the treatment. For example, Foot Reflexology is ₱300–₱900, Swedish Relaxation Massage is ₱450–₱1,200, and Express & Hydrating Facial is ₱500–₱1,500. Which treatment are you interested in?');
    return;
  }
  if (/(book|reserve|reservation|order|availab|appointment)/.test(message)) {
    addChatBubble('I can help you choose a treatment. Tell me what you would like to focus on—relaxation, facial care, hair care, foot care, or a spa package. To request a booking, use the Reservation section. Staff must confirm availability.');
    return;
  }
  const recommendation = spaRecommendations.find(item => item.keys.some(key => message.includes(key)));
  if (recommendation) {
    addChatBubble('Based on what you described, here is a treatment you may like:');
    addTreatmentSuggestion(recommendation);
    addChatBubble('Would you like another suggestion? You can also ask about prices, opening hours, or reservations.');
    return;
  }
  addChatBubble('I can help with treatment suggestions, menu prices, opening hours, contact details, and reservation steps. What kind of spa experience are you looking for?');
}

function sendChatMessage(message) {
  const cleanMessage = message.trim();
  if (!cleanMessage) return;
  addChatBubble(cleanMessage, 'user');
  replyToChat(cleanMessage);
}
chatForm.addEventListener('submit', event => {
  event.preventDefault();
  sendChatMessage(chatInput.value);
  chatInput.value = '';
});
chatQuick.addEventListener('click', event => {
  const button = event.target.closest('button[data-chat]');
  if (button) sendChatMessage(button.dataset.chat);
});


// Autoplay the spa video (muted, as browsers require); play when visible, pause when scrolled away.
const spaVideo = document.getElementById('spaVideo');
if (spaVideo) {
  spaVideo.muted = true;
  const tryPlay = () => { const p = spaVideo.play(); if (p && p.catch) p.catch(() => {}); };
  tryPlay();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? tryPlay() : spaVideo.pause());
    }, { threshold: 0.35 }).observe(spaVideo);
  }
  // Fallback: if the browser blocked autoplay, start on the first touch/click/scroll.
  ['click', 'touchstart', 'scroll'].forEach(ev =>
    window.addEventListener(ev, () => { if (spaVideo.paused) tryPlay(); }, { once: true, passive: true }));
}
