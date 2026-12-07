/**
 * ═══════════════════════════════════════════════════════
 * DOM HELPERS - Funciones auxiliares del DOM
 * ═══════════════════════════════════════════════════════
 */

/**
 * Selecciona un elemento del DOM
 * @param {string} selector - Selector CSS
 * @returns {Element|null}
 */
export const $ = (selector) => document.querySelector(selector);

/**
 * Selecciona múltiples elementos
 * @param {string} selector - Selector CSS
 * @returns {NodeList}
 */
export const $$ = (selector) => document.querySelectorAll(selector);

/**
 * Crea un elemento HTML
 * @param {string} tag - Tag del elemento
 * @param {Object} attributes - Atributos
 * @param {string} content - Contenido interno
 * @returns {Element}
 */
export const createElement = (tag, attributes = {}, content = '') => {
    const el = document.createElement(tag);
    
    Object.entries(attributes).forEach(([key, value]) => {
        if (key === 'className') {
            el.className = value;
        } else if (key === 'textContent') {
            el.textContent = value;
        } else if (key === 'innerHTML') {
            el.innerHTML = value;
        } else {
            el.setAttribute(key, value);
        }
    });

    if (content && !attributes.innerHTML) {
        el.textContent = content;
    }

    return el;
};

/**
 * Añade clase a un elemento
 */
export const addClass = (el, className) => {
    if (typeof el === 'string') el = $(el);
    el?.classList.add(className);
};

/**
 * Remueve clase de un elemento
 */
export const removeClass = (el, className) => {
    if (typeof el === 'string') el = $(el);
    el?.classList.remove(className);
};

/**
 * Toggle de clase
 */
export const toggleClass = (el, className) => {
    if (typeof el === 'string') el = $(el);
    el?.classList.toggle(className);
};

/**
 * Obtiene datos de un elemento
 */
export const getData = (el, key) => {
    if (typeof el === 'string') el = $(el);
    return el?.dataset[key];
};