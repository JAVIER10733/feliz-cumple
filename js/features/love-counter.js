/**
 * ═══════════════════════════════════════════════════════
 * LOVE COUNTER - Contador de tiempo juntos
 * ═══════════════════════════════════════════════════════
 */

import { getDateDifference, getHeartbeats } from '../utils/date.js';
import { padZero } from '../utils/helpers.js';

export class LoveCounter {
    constructor(selector, startDate) {
        this.container = document.querySelector(selector);
        this.startDate = startDate;
        this.values = {
            years: this.container?.querySelector('[data-unit="years"]'),
            days: this.container?.querySelector('[data-unit="days"]'),
            hours: this.container?.querySelector('[data-unit="hours"]'),
            minutes: this.container?.querySelector('[data-unit="minutes"]'),
            seconds: this.container?.querySelector('[data-unit="seconds"]'),
            heartbeats: this.container?.querySelector('[data-unit="heartbeats"]')
        };

        if (this.container) {
            this.init();
        }
    }

    init() {
        this.update();
        setInterval(() => this.update(), 1000);
    }

    update() {
        const diff = getDateDifference(this.startDate);
        const heartbeats = getHeartbeats(this.startDate);

        if (this.values.years) this.values.years.textContent = padZero(diff.years);
        if (this.values.days) this.values.days.textContent = padZero(diff.days);
        if (this.values.hours) this.values.hours.textContent = padZero(diff.hours);
        if (this.values.minutes) this.values.minutes.textContent = padZero(diff.minutes);
        if (this.values.seconds) this.values.seconds.textContent = padZero(diff.seconds);
        if (this.values.heartbeats) {
            this.values.heartbeats.textContent = heartbeats.toLocaleString('es-ES');
        }
    }
}