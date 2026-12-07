/**
 * ═══════════════════════════════════════════════════════
 * DATE HELPERS - Funciones de fecha
 * ═══════════════════════════════════════════════════════
 */

/**
 * Calcula la diferencia entre dos fechas
 * @param {string} startDate - Fecha de inicio (YYYY-MM-DD)
 * @param {string} endDate - Fecha de fin (default: ahora)
 * @returns {Object} - { years, months, days, hours, minutes, seconds }
 */
export const getDateDifference = (startDate, endDate = new Date()) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();
    let hours = end.getHours() - start.getHours();
    let minutes = end.getMinutes() - start.getMinutes();
    let seconds = end.getSeconds() - start.getSeconds();

    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    if (hours < 0) {
        hours += 24;
        days--;
    }
    if (days < 0) {
        const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
    }
    if (months < 0) {
        months += 12;
        years--;
    }

    return { years, months, days, hours, minutes, seconds };
};

/**
 * Formatea una fecha en español
 */
export const formatDate = (date, options = {}) => {
    const defaultOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        ...options
    };
    
    return new Date(date).toLocaleDateString('es-ES', defaultOptions);
};

/**
 * Obtiene el saludo según la hora
 */
export const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
};

/**
 * Calcula los latidos del corazón desde una fecha
 * (Promedio: 80 latidos por minuto)
 */
export const getHeartbeats = (startDate) => {
    const start = new Date(startDate);
    const now = new Date();
    const minutes = (now - start) / (1000 * 60);
    return Math.floor(minutes * 80);
};