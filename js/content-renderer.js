/**
 * CONTENT RENDERER
 * Dibuja razones, historia, galeria y promesas desde los JSON.
 * Los nombres de clase siguen BEM. Ajustalos si tu CSS usa otros.
 */

import { DataService } from '../services/data.service.js';

// Evita que un texto con < o & rompa el HTML
const esc = (value = '') =>
    String(value).replace(/[&<>"']/g, (c) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));

const delay = (i) => `style="transition-delay:${Math.min(i * 60, 600)}ms"`;

const SECTIONS = [
    {
        file: 'razones',
        target: '#reasonsGrid',
        template: (r, i) => `
            <article class="reason-card reveal" ${delay(i)}>
                <span class="reason-card__number">${String(i + 1).padStart(2, '0')}</span>
                <div class="reason-card__icon">${esc(r.icon)}</div>
                <h3 class="reason-card__title">${esc(r.title)}</h3>
                <p class="reason-card__text">${esc(r.description)}</p>
                <p class="reason-card__metaphor">${esc(r.metaphor)}</p>
            </article>`
    },
    {
        file: 'timeline',
        target: '#timeline',
        template: (t, i) => `
            <div class="timeline__item ${i % 2 === 0 ? 'timeline__item--left' : 'timeline__item--right'} reveal">
                <div class="timeline__marker">${esc(t.icon)}</div>
                <div class="timeline__content">
                    <span class="timeline__date">${esc(t.date)}</span>
                    <h3 class="timeline__title">${esc(t.title)}</h3>
                    <p class="timeline__text">${esc(t.description)}</p>
                </div>
            </div>`
    },
    {
        file: 'galeria',
        target: '#polaroidGallery',
        template: (p) => `
            <figure class="polaroid" data-category="${esc(p.category)}" style="transform: rotate(${Number(p.rotation) || 0}deg)">
                <div class="polaroid__photo">
                    ${p.image
                        ? `<img src="${esc(p.image)}" alt="${esc(p.caption)}" loading="lazy">`
                        : `<span class="polaroid__icon">${esc(p.icon)}</span>`}
                </div>
                <figcaption class="polaroid__caption">${esc(p.caption)}</figcaption>
            </figure>`
    },
    {
        file: 'playlist',
        target: '#playlistGrid',
        template: (s, i) => `
            <article class="playlist-card reveal" ${delay(i)}>
                <div class="playlist-card__icon">${esc(s.icon)}</div>
                <div class="playlist-card__info">
                    <h3 class="playlist-card__title">${esc(s.title)}</h3>
                    <p class="playlist-card__artist">${esc(s.artist)}</p>
                    <p class="playlist-card__reason">${esc(s.reason)}</p>
                    <p class="playlist-card__metaphor">${esc(s.metaphor)}</p>
                </div>
            </article>`
    },
    {
        file: 'promesas',
        target: '#promisesList',
        template: (p, i) => `
            <div class="promise-item reveal" ${delay(i)}>
                <span class="promise-item__icon">${esc(p.icon)}</span>
                <div class="promise-item__body">
                    <p class="promise-item__text">${esc(p.text)}</p>
                    <p class="promise-item__metaphor">${esc(p.metaphor)}</p>
                </div>
            </div>`
    }
];

export async function renderContent() {
    await Promise.all(
        SECTIONS.map(async ({ file, target, template }) => {
            const container = document.querySelector(target);
            if (!container) return;

            try {
                const items = await DataService.get(file);
                container.innerHTML = items.map(template).join('');
            } catch (error) {
                console.error(`No se pudo dibujar ${file}:`, error);
            }
        })
    );
}