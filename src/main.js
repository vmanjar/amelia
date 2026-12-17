import './styles/tokens.css';
import './styles/main.css';
import { BOOKS, SERIES_TITLE } from './data/books.js';

const DEFAULT_HEADLINE = 'Ambientes sonoros en preparación';
const DEFAULT_DETAIL =
  'Muy pronto podrás iniciar la lectura aquí mismo y recorrer los 9 ambientes sonoros de la trilogía, página a página.';

const bookButtons = Array.from(document.querySelectorAll('.book-pill'));
const statusHeadline = document.getElementById('status-headline');
const statusDetail = document.getElementById('status-detail');

let selectedBook = null;

function parseBookFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const raw = Number.parseInt(params.get('libro') ?? '', 10);
  if (raw >= 1 && raw <= BOOKS.length) {
    return raw;
  }
  return null;
}

function updateBookSelection(bookNumber, { syncUrl = false } = {}) {
  selectedBook = bookNumber;

  for (const button of bookButtons) {
    const num = Number.parseInt(button.dataset.book ?? '', 10);
    const isActive = num === selectedBook;
    button.setAttribute('aria-pressed', String(isActive));
  }

  if (selectedBook) {
    const book = BOOKS.find((item) => item.number === selectedBook);
    if (book && statusHeadline && statusDetail) {
      statusHeadline.textContent = `${book.label} · ${book.spreadsCount} ambientes en preparación`;
      statusDetail.textContent = book.placeholderMessage;
      document.title = `${book.label} | ${SERIES_TITLE}`;
    }
  } else if (statusHeadline && statusDetail) {
    statusHeadline.textContent = DEFAULT_HEADLINE;
    statusDetail.textContent = DEFAULT_DETAIL;
    document.title = `${SERIES_TITLE} · Experiencia Sonora`;
  }

  if (syncUrl && window.history?.replaceState) {
    const url = new URL(window.location.href);
    if (selectedBook) {
      url.searchParams.set('libro', String(selectedBook));
    } else {
      url.searchParams.delete('libro');
    }
    window.history.replaceState({}, '', url);
  }
}

for (const button of bookButtons) {
  button.addEventListener('click', () => {
    const num = Number.parseInt(button.dataset.book ?? '', 10);
    const next = selectedBook === num ? null : num;
    updateBookSelection(next, { syncUrl: true });
  });
}

// Soporte de atajos de teclado (1, 2, 3 y flechas) desde la Fase 1
window.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;

  if (event.key === '1' || event.key === '2' || event.key === '3') {
    updateBookSelection(Number.parseInt(event.key, 10), { syncUrl: true });
  } else if (event.key === 'ArrowRight') {
    const next = selectedBook ? (selectedBook % BOOKS.length) + 1 : 1;
    updateBookSelection(next, { syncUrl: true });
  } else if (event.key === 'ArrowLeft') {
    const prev = selectedBook
      ? ((selectedBook - 2 + BOOKS.length) % BOOKS.length) + 1
      : BOOKS.length;
    updateBookSelection(prev, { syncUrl: true });
  }
});

// Inicializar según ?libro=1|2|3 si viene de un QR específico por libro
const initialBook = parseBookFromUrl();
if (initialBook) {
  updateBookSelection(initialBook, { syncUrl: false });
}
