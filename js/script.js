
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
    });
  }

  const slides = Array.from(document.querySelectorAll('[data-slide]'));
  const prev = document.querySelector('[data-prev]');
  const next = document.querySelector('[data-next]');
  if (slides.length && prev && next) {
    let current = 0;
    const show = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.hidden = i !== current);
    };
    prev.addEventListener('click', () => show(current - 1));
    next.addEventListener('click', () => show(current + 1));
    show(0);
  }


  const searchButton = document.querySelector('#search-restaurants');
  const searchInput = document.querySelector('#restaurant-search');
  const cuisineFilter = document.querySelector('#cuisine-filter');
  const resultCards = Array.from(document.querySelectorAll('.restaurant-result'));
  const resultCount = document.querySelector('#restaurant-count');
  const emptyState = document.querySelector('#explorer-empty');
  if (searchButton && searchInput && cuisineFilter) {
    const filterRestaurants = () => {
      const term = searchInput.value.trim().toLocaleLowerCase('ro');
      const cuisine = cuisineFilter.value;
      let visible = 0;
      resultCards.forEach(card => {
        const haystack = `${card.dataset.name} ${card.dataset.city} ${card.dataset.cuisine}`.toLocaleLowerCase('ro');
        const matchesText = !term || haystack.includes(term);
        const matchesCuisine = cuisine === 'all' || card.dataset.cuisine === cuisine;
        const show = matchesText && matchesCuisine;
        card.hidden = !show;
        if (show) visible++;
      });
      if (resultCount) resultCount.textContent = `${visible} ${visible === 1 ? 'loc recomandat' : 'locuri recomandate'}`;
      if (emptyState) emptyState.hidden = visible !== 0;
    };
    searchButton.addEventListener('click', filterRestaurants);
    searchInput.addEventListener('keydown', event => { if (event.key === 'Enter') filterRestaurants(); });
    cuisineFilter.addEventListener('change', filterRestaurants);
  }

  const chatForm = document.querySelector('#chat-form');
  const chatInput = document.querySelector('#chat-input');
  const chatMessages = document.querySelector('#chat-messages');
  if (chatForm && chatInput && chatMessages) {
    const addMessage = (text, who) => {
      const message = document.createElement('div');
      message.className = `chat-message ${who}`;
      const bubble = document.createElement('span');
      bubble.textContent = text;
      const time = document.createElement('small');
      time.textContent = 'Acum';
      message.append(bubble, time);
      chatMessages.appendChild(message);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    };
    const replyTo = (text) => {
      const q = text.toLocaleLowerCase('ro');
      if (q.includes('restaurant') || q.includes('mânc') || q.includes('manc') || q.includes('recomand')) {
        return 'Pentru recomandări, începe din Restaurant Explorer. Poți căuta după oraș sau tipul bucătăriei. Ai deja un oraș în minte?';
      }
      if (q.includes('colabor') || q.includes('partener')) {
        return 'Ne plac ideile bune! Spune-ne ce fel de colaborare ai în minte și echipa TasteTrack va ști de unde să înceapă.';
      }
      if (q.includes('problem') || q.includes('ajutor') || q.includes('funcț') || q.includes('cum')) {
        return 'Te ajutăm cu drag. TasteTrack adună într-un singur loc restaurante, detalii despre preparate și experiențe din comunitate.';
      }
      return 'Mulțumim pentru mesaj! Am notat ideea. Mai ai și un restaurant sau un preparat pe care ai vrea să-l vezi pe TasteTrack?';
    };
    chatForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      addMessage(text, 'user');
      chatInput.value = '';
      window.setTimeout(() => addMessage(replyTo(text), 'bot'), 350);
    });
  }

});
