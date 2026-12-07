/**
 * DATA SERVICE
 * Carga archivos JSON desde la carpeta data/ y los guarda en cache.
 * La ruta es relativa a index.html.
 */

export class DataService {
    static cache = new Map();

    static async get(name) {
        if (this.cache.has(name)) return this.cache.get(name);

        const response = await fetch(`data/${name}.json`);
        if (!response.ok) {
            throw new Error(`No se encontró data/${name}.json (HTTP ${response.status})`);
        }

        const data = await response.json();
        this.cache.set(name, data);
        return data;
    }
}