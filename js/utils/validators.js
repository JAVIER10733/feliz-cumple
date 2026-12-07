/**
 * ═══════════════════════════════════════════════════════
 * VALIDATORS - Validaciones de formularios
 * ═══════════════════════════════════════════════════════
 */

/**
 * Valida un email
 */
export const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

/**
 * Valida que un campo no esté vacío
 */
export const isNotEmpty = (value) => {
    return value.trim().length > 0;
};

/**
 * Valida longitud mínima
 */
export const hasMinLength = (value, min) => {
    return value.trim().length >= min;
};

/**
 * Valida longitud máxima
 */
export const hasMaxLength = (value, max) => {
    return value.trim().length <= max;
};

/**
 * Valida un teléfono (Ecuador)
 */
export const isValidPhone = (phone) => {
    const regex = /^(\+593|0)?9\d{8}$/;
    return regex.test(phone.replace(/\s/g, ''));
};

/**
 * Valida un formulario completo
 */
export const validateForm = (form) => {
    const errors = {};
    const formData = new FormData(form);

    for (let [key, value] of formData.entries()) {
        if (key === 'email' && value && !isValidEmail(value)) {
            errors[key] = 'Email no válido';
        }
        if (key === 'mensaje' && !hasMinLength(value, 10)) {
            errors[key] = 'Mínimo 10 caracteres';
        }
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};