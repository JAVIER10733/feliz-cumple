/**
 * ═══════════════════════════════════════════════════════
 * HELPERS - Funciones auxiliares generales
 * ═══════════════════════════════════════════════════════
 */

/**
 * Debounce - Limita la ejecución de una función
 */
export const debounce = (func, wait = 300) => {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
};

/**
 * Throttle - Ejecuta una función cada X ms
 */
export const throttle = (func, limit = 300) => {
    let inThrottle;
    return (...args) => {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

/**
 * Genera un número aleatorio entre min y max
 */
export const random = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Selecciona un elemento aleatorio de un array
 */
export const randomItem = (array) => {
    return array[Math.floor(Math.random() * array.length)];
};

/**
 * Formatea un número con ceros a la izquierda
 */
export const padZero = (num, digits = 2) => {
    return String(num).padStart(digits, '0');
};

/**
 * Capitaliza la primera letra
 */
export const capitalize = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Trunca un texto
 */
export const truncate = (str, length = 100) => {
    if (str.length <= length) return str;
    return str.slice(0, length) + '...';
};

/**
 * Detecta si es móvil
 */
export const isMobile = () => {
    return window.innerWidth <= 768;
};

/**
 * Copia texto al portapapeles
 */
export const copyToClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error('Error al copiar:', err);
        return false;
    }
};