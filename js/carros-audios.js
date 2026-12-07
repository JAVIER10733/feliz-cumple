/**
 * Sistema de Audio para Carros
 * Cada carro tiene su sonido de motor único
 * ✅ Sin límite de duración - se reproduce completo
 */
(function() {
  'use strict';

  const AudioCarros = {
    // Configuración de cada carro con su audio
    CARS_AUDIO: {
      'corvette-c7': {
        file: 'audio/audios-carros/corvette-c7.mp3',
        name: 'Corvette C7',
        volume: 0.7
      },
      'nissan-370z': {
        file: 'audio/audios-carros/nissan-370z.mp3',
        name: 'Nissan 370Z',
        volume: 0.7
      },
      'mustang-s550': {
        file: 'audio/audios-carros/mustang-s550.mp3',
        name: 'Mustang S550',
        volume: 0.7
      },
      'mazda-rx7': {
        file: 'audio/audios-carros/mazda-rx7.mp3',
        name: 'Mazda RX-7',
        volume: 0.7
      },
      'mustang-5-0': {
        file: 'audio/audios-carros/mustang-5-0.mp3',
        name: 'Mustang Ford 5.0',
        volume: 0.7
      },
      'mustang-gt350': {
        file: 'audio/audios-carros/mustang-gt350.mp3',
        name: 'GT350 Mustang',
        volume: 0.7
      },
      'charger-hellcat': {
        file: 'audio/audios-carros/charger-hellcat.mp3',
        name: 'Charger SRT Hellcat Redeye',
        volume: 0.7
      },
      'bmw-m4': {
        file: 'audio/audios-carros/bmw-m4.mp3',
        name: 'BMW M4 G80',
        volume: 0.7
      },
      'bmw-m3': {
        file: 'audio/audios-carros/bmw-m3.mp3',
        name: 'BMW M3 G80',
        volume: 0.7
      }
    },

    // Cache de audios precargados
    audioCache: new Map(),
    currentPlaying: null,
    currentElement: null,

    /**
     * Precarga todos los audios
     */
    preloadAll() {
      console.log('🔊 Precargando audios de carros...');
      
      Object.entries(this.CARS_AUDIO).forEach(([key, config]) => {
        const audio = new Audio(config.file);
        audio.volume = config.volume;
        audio.preload = 'auto';
        this.audioCache.set(key, audio);
      });

      console.log('✅ Audios precargados:', this.audioCache.size);
    },

    /**
     * Reproduce el sonido de un carro específico
     * ✅ SIN LÍMITE DE DURACIÓN - se reproduce completo
     * @param {string} carKey - Identificador del carro
     * @param {HTMLElement} element - Elemento DOM del carro (para animación)
     */
    playCarSound(carKey, element = null) {
      const config = this.CARS_AUDIO[carKey];
      if (!config) {
        console.warn('⚠️ Audio no encontrado para:', carKey);
        return;
      }

      // Detener audio anterior si está sonando
      if (this.currentPlaying) {
        this.stopCurrentSound();
      }

      const audio = this.audioCache.get(carKey);
      if (!audio) {
        console.error('❌ Audio no precargado:', carKey);
        return;
      }

      // Reiniciar audio desde el inicio
      audio.currentTime = 0;
      
      // Reproducir
      const playPromise = audio.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            this.currentPlaying = { key: carKey, audio };
            this.currentElement = element;
            console.log(`🏎️ Reproduciendo: ${config.name} (${this.getDuration(audio)}s)`);
            
            // Agregar clase de animación al elemento
            if (element) {
              element.classList.add('playing-sound');
            }

            // ✅ Cuando termine el audio NATURALMENTE (sin importar duración)
            audio.onended = () => {
              this.currentPlaying = null;
              this.currentElement = null;
              if (element) {
                element.classList.remove('playing-sound');
              }
              console.log(`⏹️ Audio terminado: ${config.name}`);
            };

            // ✅ Si hay error, limpiar estado
            audio.onerror = () => {
              this.currentPlaying = null;
              this.currentElement = null;
              if (element) {
                element.classList.remove('playing-sound');
              }
              console.error(`❌ Error en audio: ${config.name}`);
            };
          })
          .catch(error => {
            console.error('❌ Error al reproducir audio:', error);
            this.currentPlaying = null;
            this.currentElement = null;
            if (element) {
              element.classList.remove('playing-sound');
            }
          });
      }
    },

    /**
     * Obtiene la duración del audio formateada
     * @param {HTMLAudioElement} audio
     * @returns {string}
     */
    getDuration(audio) {
      if (audio.duration && !isNaN(audio.duration)) {
        return audio.duration.toFixed(1);
      }
      return '?';
    },

    /**
     * Detiene el sonido actual
     */
    stopCurrentSound() {
      if (this.currentPlaying) {
        this.currentPlaying.audio.pause();
        this.currentPlaying.audio.currentTime = 0;
        
        if (this.currentElement) {
          this.currentElement.classList.remove('playing-sound');
        }
        
        this.currentPlaying = null;
        this.currentElement = null;
        console.log('⏹️ Audio detenido manualmente');
      }
    },

    /**
     * Obtiene el nombre del archivo de audio para un carro
     * @param {string} carName - Nombre del carro
     * @returns {string} - Nombre del archivo
     */
    getAudioFileName(carName) {
      const nameMap = {
        'Corvette C7': 'corvette-c7',
        'Nissan 370Z': 'nissan-370z',
        'Mustang S550': 'mustang-s550',
        'Mazda RX-7': 'mazda-rx7',
        'Mustang Ford 5.0': 'mustang-5-0',
        'GT350 Mustang': 'mustang-gt350',
        'Charger SRT Hellcat Redeye': 'charger-hellcat',
        'BMW M4 G80': 'bmw-m4',
        'BMW M3 G80': 'bmw-m3'
      };
      return nameMap[carName] || carName.toLowerCase().replace(/\s+/g, '-');
    },

    /**
     * Inicializa el sistema de audio
     */
    init() {
      this.preloadAll();
      console.log('🎵 Sistema de audio de carros inicializado (sin límite de duración)');
    }
  };

  // Exportar para uso global
  window.AudioCarros = AudioCarros;

  // Auto-inicializar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => AudioCarros.init());
  } else {
    AudioCarros.init();
  }

})();