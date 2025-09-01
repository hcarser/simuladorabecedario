   // --- VARIABLES GLOBALES ---
        const alphabet = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
        let currentLetter = '';
        let currentLesson = 0;
        let lessonData = {};
        let progress = 0;
        let totalSteps = 0;
        let spanishFemaleVoice = null;
        let activeGameItem = {}; // Variable unificada para el item de juego aleatorio
        let usedWordsTracker = {}; // Objeto para rastrear las palabras usadas por índice
        let shuffledPools = {}; // Objeto para rastrear los pools barajados para la sopa de letras

        // --- DATOS DEL JUEGO (Ampliados para aleatoriedad) ---
        const gameData = {
            'A': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con la letra "A"', type: 'findObject', items: [ { name: 'Avión', correct: true, content: '✈️' }, { name: 'Abeja', correct: true, content: '🐝' }, { name: 'Arcoíris', correct: true, content: '🌈' }, { name: 'Árbol', correct: true, content: '🌳' }, { name: 'Anillo', correct: true, content: '💍' }, { name: 'Araña', correct: true, content: '🕷️' }, { name: 'Pelota', correct: false, content: '⚽' }, { name: 'Gato', correct: false, content: '🐱' }, { name: 'Casa', correct: false, content: '🏠' }, { name: 'Sol', correct: false, content: '☀️' }, { name: 'Flor', correct: false, content: '🌸' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "A" y "a"', type: 'findLetter', letters: ['A', 'b', 'c', 'a', 'E', 'F', 'g', 'A', 'i', 'j', 'k', 'a', 'M', 'n', 'A'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'ALA', image: '🪽', syllables: ['A', 'LA'] }, { word: 'AGUA', image: '💧', syllables: ['A', 'GUA'] }, { word: 'AMOR', image: '❤️', syllables: ['A', 'MOR'] }, { word: 'ABEJA', image: '🐝', syllables: ['A', 'BE', 'JA'] }, { word: 'ANILLO', image: '💍', syllables: ['A', 'NI', 'LLO'] }, { word: 'ARAÑA', image: '🕷️', syllables: ['A', 'RA', 'ÑA'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['AMOR', 'AGUA', 'ALAS', 'ARCO', 'AÑO', 'AIRE', 'AZUL', 'ARTE', 'ABEJA', 'ANILLO', 'ARAÑA', 'AMIGO', 'ALTO'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_VIÓN', image: '✈️', correctLetter: 'A', options: ['A', 'E', 'I'] }, { word: '_RBOL', image: '🌳', correctLetter: 'A', options: ['O', 'A', 'I'] }, { word: '_BEJA', image: '🐝', correctLetter: 'A', options: ['A', 'E', 'O'] }, { word: '_NILLO', image: '💍', correctLetter: 'A', options: ['I', 'U', 'A'] } ] } ] },
            'B': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con la letra "B"', type: 'findObject', items: [ { name: 'Barco', correct: true, content: '⛵' }, { name: 'Botella', correct: true, content: '🍼' }, { name: 'Bebé', correct: true, content: '👶' }, { name: 'Beso', correct: true, content: '💋' }, { name: 'Bota', correct: true, content: '👢' }, { name: 'Sol', correct: false, content: '☀️' }, { name: 'Flor', correct: false, content: '🌸' }, { name: 'Luna', correct: false, content: '🌙' }, { name: 'Pez', correct: false, content: '🐠' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "B" y "b"', type: 'findLetter', letters: ['d', 'B', 'P', 'R', 'b', 'b', 'q', 's', 'B', 't', 'u', 'v', 'b', 'x', 'y'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'BOCA', image: '👄', syllables: ['BO', 'CA'] }, { word: 'BOTA', image: '👢', syllables: ['BO', 'TA'] }, { word: 'BEBE', image: '👶', syllables: ['BE', 'BE'] }, { word: 'BARCO', image: '⛵', syllables: ['BAR', 'CO'] }, { word: 'BOLA', image: '⚽', syllables: ['BO', 'LA'] }, { word: 'BUHO', image: '🦉', syllables: ['BU', 'HO'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['BOCA', 'BEBE', 'BOTA', 'BUHO', 'BARCO', 'BESO', 'BIEN', 'BOLA', 'BALON', 'BANCO', 'BRAVO', 'BUENO'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_ARCO', image: '⛵', correctLetter: 'B', options: ['P', 'B', 'D'] }, { word: '_ESO', image: '💋', correctLetter: 'B', options: ['B', 'V', 'P'] }, { word: '_OTA', image: '👢', correctLetter: 'B', options: ['P', 'D', 'B'] }, { word: '_EBE', image: '👶', correctLetter: 'B', options: ['D', 'B', 'V'] } ] } ] },
            'C': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "C" (sonido fuerte)', type: 'findObject', items: [ { name: 'Casa', correct: true, content: '🏠' }, { name: 'Conejo', correct: true, content: '🐰' }, { name: 'Copa', correct: true, content: '🏆' }, { name: 'Cama', correct: true, content: '🛏️' }, { name: 'Carro', correct: true, content: '🚗' }, { name: 'Luna', correct: false, content: '🌙' }, { name: 'Pez', correct: false, content: '🐠' }, { name: 'Árbol', correct: false, content: '🌳' }, { name: 'Manzana', correct: false, content: '🍎' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "C" y "c"', type: 'findLetter', letters: ['o', 'G', 'c', 'S', 'C', 'e', 'f', 'c', 'i', 'j', 'C', 'l', 'm', 'c', 'o'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'CAMA', image: '🛏️', syllables: ['CA', 'MA'] }, { word: 'COPA', image: '🏆', syllables: ['CO', 'PA'] }, { word: 'CASA', image: '🏠', syllables: ['CA', 'SA'] }, { word: 'COCO', image: '🥥', syllables: ['CO', 'CO'] }, { word: 'CUNA', image: '🧺', syllables: ['CU', 'NA'] }, { word: 'CARRO', image: '🚗', syllables: ['CA', 'RRO'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['CASA', 'COPA', 'CAMA', 'COCO', 'CUNA', 'CARA', 'CIELO', 'CINE', 'CARRO', 'COMER', 'CORTO', 'CUBO'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_ASA', image: '🏠', correctLetter: 'C', options: ['G', 'C', 'S'] }, { word: '_ONEJO', image: '🐰', correctLetter: 'C', options: ['Q', 'K', 'C'] }, { word: '_AMA', image: '🛏️', correctLetter: 'C', options: ['G', 'C', 'Q'] }, { word: '_ARRO', image: '🚗', correctLetter: 'C', options: ['C', 'K', 'Q'] } ] } ] },
            'D': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "D"', type: 'findObject', items: [ { name: 'Dinosaurio', correct: true, content: '🦖' }, { name: 'Sol', correct: false, content: '☀️' }, { name: 'Dedo', correct: true, content: '👉' }, { name: 'Corazón', correct: false, content: '❤️' }, { name: 'Diente', correct: true, content: '🦷' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "D" y "d"', type: 'findLetter', letters: ['b', 'd', 'p', 'D', 'q', 'g', 'd', 'a', 'D', 'e', 'c', 'd', 'o', 'u', 'i'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'DADO', image: '🎲', syllables: ['DA', 'DO'] }, { word: 'DEDO', image: '👉', syllables: ['DE', 'DO'] }, { word: 'DOS', image: '2️⃣', syllables: ['DOS'] }, { word: 'DAMA', image: '👸', syllables: ['DA', 'MA'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['DADO', 'DEDO', 'DIA', 'DOS', 'DUCHA', 'DAMA', 'DICE', 'DURO', 'DONDE', 'DULCE', 'DIENTE'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_ADO', image: '🎲', correctLetter: 'D', options: ['B', 'L', 'D'] }, { word: '_IENTE', image: '🦷', correctLetter: 'D', options: ['T', 'D', 'P'] }, { word: '_UCHA', image: '🚿', correctLetter: 'D', options: ['D', 'T', 'B'] }, { word: '_OS', image: '2️⃣', correctLetter: 'D', options: ['L', 'B', 'D'] } ] } ] },
            'E': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "E"', type: 'findObject', items: [ { name: 'Elefante', correct: true, content: '🐘' }, { name: 'Casa', correct: false, content: '🏠' }, { name: 'Estrella', correct: true, content: '⭐️' }, { name: 'Erizo', correct: true, content: '🦔' }, { name: 'Luna', correct: false, content: '🌙' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "E" y "e"', type: 'findLetter', letters: ['F', 'E', 'f', 'e', 'L', 'I', 'e', 'E', 't', 'z', 'e', 'a', 's', 'd', 'E'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'ENANO', image: '🧑‍🎄', syllables: ['E', 'NA', 'NO'] }, { word: 'ESPADA', image: '⚔️', syllables: ['ES', 'PA', 'DA'] }, { word: 'ESTRELLA', image: '⭐️', syllables: ['ES', 'TRE', 'LLA'] }, { word: 'ERIZO', image: '🦔', syllables: ['E', 'RI', 'ZO'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['ENANO', 'ESPADA', 'MESA', 'LEER', 'ESE', 'ECO', 'EXTRA', 'ETAPA', 'ERIZO', 'EQUIPO', 'EDAD', 'ELEFANTE'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_LEFANTE', image: '🐘', correctLetter: 'E', options: ['A', 'I', 'E'] }, { word: '_STRELLA', image: '⭐️', correctLetter: 'E', options: ['E', 'A', 'I'] }, { word: '_RIZO', image: '🦔', correctLetter: 'E', options: ['A', 'E', 'I'] }, { word: '_NANO', image: '🧑‍🎄', correctLetter: 'E', options: ['E', 'I', 'O'] } ] } ] },
            'F': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "F"', type: 'findObject', items: [ { name: 'Fantasma', correct: true, content: '👻' }, { name: 'Árbol', correct: false, content: '🌳' }, { name: 'Fuego', correct: true, content: '🔥' }, { name: 'Foca', correct: true, content: '🦭' }, { name: 'Manzana', correct: false, content: '🍎' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "F" y "f"', type: 'findLetter', letters: ['f', 'T', 'E', 'F', 'P', 't', 'f', 'e', 'L', 'I', 'F', 'a', 's', 'd', 'f'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'FOTO', image: '📷', syllables: ['FO', 'TO'] }, { word: 'FOCA', image: '🦭', syllables: ['FO', 'CA'] }, { word: 'FUEGO', image: '🔥', syllables: ['FUE', 'GO'] }, { word: 'FIN', image: '🏁', syllables: ['FIN'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['FOCA', 'FOTO', 'FUEGO', 'FEO', 'FIN', 'FAMA', 'FILA', 'FRIO', 'FELIZ', 'FIESTA', 'FLOR', 'FALDA'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_OCA', image: '🦭', correctLetter: 'F', options: ['F', 'P', 'T'] }, { word: '_UEGO', image: '🔥', correctLetter: 'F', options: ['J', 'G', 'F'] }, { word: '_OTO', image: '📷', correctLetter: 'F', options: ['P', 'F', 'T'] }, { word: '_ANTASMA', image: '👻', correctLetter: 'F', options: ['F', 'V', 'P'] } ] } ] },
            'G': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "G" (sonido fuerte)', type: 'findObject', items: [ { name: 'Gato', correct: true, content: '🐱' }, { name: 'Pez', correct: false, content: '🐠' }, { name: 'Gorila', correct: true, content: '🦍' }, { name: 'Gota', correct: true, content: '💧' }, { name: 'Flor', correct: false, content: '🌸' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "G" y "g"', type: 'findLetter', letters: ['g', 'q', 'p', 'G', 'c', 'o', 'g', 'G', 'j', 'y', 'u', 'g', 'a', 's', 'd'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'GOTA', image: '💧', syllables: ['GO', 'TA'] }, { word: 'GATO', image: '🐱', syllables: ['GA', 'TO'] }, { word: 'GORRA', image: '🧢', syllables: ['GO', 'RRA'] }, { word: 'GOL', image: '⚽', syllables: ['GOL'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['GATO', 'GOTA', 'GORRA', 'GOMA', 'GENTE', 'GANA', 'GIRO', 'GRAN', 'GORILA', 'GUSANO', 'GUSTO'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_ATO', image: '🐱', correctLetter: 'G', options: ['C', 'G', 'Q'] }, { word: '_ORILA', image: '🦍', correctLetter: 'G', options: ['G', 'J', 'B'] }, { word: '_OTA', image: '💧', correctLetter: 'G', options: ['C', 'Q', 'G'] }, { word: '_ORRA', image: '🧢', correctLetter: 'G', options: ['B', 'G', 'C'] } ] } ] },
            'H': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "H"', type: 'findObject', items: [ { name: 'Huevo', correct: true, content: '🥚' }, { name: 'Perro', correct: false, content: '🐶' }, { name: 'Hada', correct: true, content: '🧚' }, { name: 'Hielo', correct: true, content: '🧊' }, { name: 'Libro', correct: false, content: '📖' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "H" y "h"', type: 'findLetter', letters: ['h', 'n', 'b', 'H', 'l', 'i', 'h', 'k', 'j', 'H', 'u', 'y', 't', 'r', 'h'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'HILO', image: '🧵', syllables: ['HI', 'LO'] }, { word: 'HADA', image: '🧚', syllables: ['HA', 'DA'] }, { word: 'HUEVO', image: '🥚', syllables: ['HUE', 'VO'] }, { word: 'HIELO', image: '🧊', syllables: ['HIE', 'LO'] }, { word: 'HOJA', image: '🍃', syllables: ['HO', 'JA'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['HADA', 'HILO', 'HIELO', 'HOJA', 'HUEVO', 'HORA', 'HUMO', 'HOY', 'HERMANO', 'HIJO', 'HAMBRE'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_UEVO', image: '🥚', correctLetter: 'H', options: ['H', 'U', 'B'] }, { word: '_IELO', image: '🧊', correctLetter: 'H', options: ['Y', 'LL', 'H'] }, { word: '_ADA', image: '🧚', correctLetter: 'H', options: ['A', 'H', 'U'] }, { word: '_OJA', image: '🍃', correctLetter: 'H', options: ['O', 'U', 'H'] } ] } ] },
            'I': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "I"', type: 'findObject', items: [ { name: 'Isla', correct: true, content: '🏝️' }, { name: 'Reloj', correct: false, content: '⏰' }, { name: 'Imán', correct: true, content: '🧲' }, { name: 'Iguana', correct: true, content: '🦎' }, { name: 'Llave', correct: false, content: '🔑' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "I" y "i"', type: 'findLetter', letters: ['i', 'l', 'j', 'I', 't', 'f', 'i', 'I', 'e', 'r', 'l', 'i', '!', '?', 'j'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'IMAN', image: '🧲', syllables: ['I', 'MAN'] }, { word: 'ISLA', image: '🏝️', syllables: ['IS', 'LA'] }, { word: 'IGLU', image: '🛖', syllables: ['I', 'GLU'] }, { word: 'IDEA', image: '💡', syllables: ['I', 'DE', 'A'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['ISLA', 'IMAN', 'IGLU', 'IDEA', 'FIN', 'IRA', 'IR', 'INCA', 'INVIERNO', 'IGUAL', 'IMAGEN'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_SLA', image: '🏝️', correctLetter: 'I', options: ['E', 'I', 'A'] }, { word: '_GUANA', image: '🦎', correctLetter: 'I', options: ['I', 'Y', 'E'] }, { word: '_MAN', image: '🧲', correctLetter: 'I', options: ['E', 'A', 'I'] }, { word: '_GLU', image: '🛖', correctLetter: 'I', options: ['U', 'I', 'A'] } ] } ] },
            'J': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "J"', type: 'findObject', items: [ { name: 'Jirafa', correct: true, content: '🦒' }, { name: 'Queso', correct: false, content: '🧀' }, { name: 'Jabón', correct: true, content: '🧼' }, { name: 'Jarra', correct: true, content: '🏺' }, { name: 'Uvas', correct: false, content: '🍇' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "J" y "j"', type: 'findLetter', letters: ['j', 'i', 'l', 'J', 'g', 'p', 'j', 'i', 'J', 'y', 't', 'f', 'g', 'j', 'l'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'JARRA', image: '🏺', syllables: ['JA', 'RRA'] }, { word: 'JUGO', image: '🧃', syllables: ['JU', 'GO'] }, { word: 'JABON', image: '🧼', syllables: ['JA', 'BON'] }, { word: 'JIRAFA', image: '🦒', syllables: ['JI', 'RA', 'FA'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['JABON', 'JARRA', 'JEFE', 'JOYAS', 'JUGO', 'JAULA', 'JOTA', 'JUEZ', 'JIRAFA', 'JARDIN', 'JUEGO'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_IRAFA', image: '🦒', correctLetter: 'J', options: ['G', 'J', 'Y'] }, { word: '_ABÓN', image: '🧼', correctLetter: 'J', options: ['J', 'G', 'C'] }, { word: '_ARRA', image: '🏺', correctLetter: 'J', options: ['G', 'J', 'C'] }, { word: '_UGO', image: '🧃', correctLetter: 'J', options: ['G', 'J', 'Y'] } ] } ] },
            'K': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "K"', type: 'findObject', items: [ { name: 'Koala', correct: true, content: '🐨' }, { name: 'Vaca', correct: false, content: '🐮' }, { name: 'Kiwi', correct: true, content: '🥝' }, { name: 'Karate', correct: true, content: '🥋' }, { name: 'Zapato', correct: false, content: '👟' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "K" y "k"', type: 'findLetter', letters: ['k', 'l', 'x', 'K', 'h', 'j', 'k', 'y', 'f', 'd', 'K', 'a', 's', 'k', 'l'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'KIKO', image: '🤡', syllables: ['KI', 'KO'] }, { word: 'KIWI', image: '🥝', syllables: ['KI', 'WI'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['KIWI', 'KOALA', 'KILO', 'KAYAK', 'PARKA', 'KARMA', 'KENDO', 'KARAOKE'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_OALA', image: '🐨', correctLetter: 'K', options: ['C', 'Q', 'K'] }, { word: '_IWI', image: '🥝', correctLetter: 'K', options: ['K', 'Q', 'C'] } ] } ] },
            'L': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "L"', type: 'findObject', items: [ { name: 'León', correct: true, content: '🦁' }, { name: 'Sol', correct: false, content: '☀️' }, { name: 'Luna', correct: true, content: '🌙' }, { name: 'Lápiz', correct: true, content: '✏️' }, { name: 'Cama', correct: false, content: '🛏️' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "L" y "l"', type: 'findLetter', letters: ['l', 'i', 't', 'L', 'j', 'I', 'l', 'f', 'd', 'L', 's', 'a', 'l', 'q', 'w'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'LUPA', image: '🔎', syllables: ['LU', 'PA'] }, { word: 'LUNA', image: '🌙', syllables: ['LU', 'NA'] }, { word: 'LEON', image: '🦁', syllables: ['LE', 'ON'] }, { word: 'LAPIZ', image: '✏️', syllables: ['LA', 'PIZ'] }, { word: 'LOBO', image: '🐺', syllables: ['LO', 'BO'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['LUNA', 'LUPA', 'LAPIZ', 'LEON', 'LOBO', 'LADO', 'LATA', 'LENTO', 'LIBRO', 'LECHE', 'LUZ', 'LARGO'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_UNA', image: '🌙', correctLetter: 'L', options: ['N', 'M', 'L'] }, { word: '_EÓN', image: '🦁', correctLetter: 'L', options: ['L', 'N', 'R'] }, { word: '_APIZ', image: '✏️', correctLetter: 'L', options: ['N', 'L', 'P'] }, { word: '_OBO', image: '🐺', correctLetter: 'L', options: ['B', 'P', 'L'] } ] } ] },
            'M': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "M"', type: 'findObject', items: [ { name: 'Mano', correct: true, content: '👋' }, { name: 'Pera', correct: false, content: '🍐' }, { name: 'Manzana', correct: true, content: '🍎' }, { name: 'Moto', correct: true, content: '🛵' }, { name: 'Pato', correct: false, content: '🦆' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "M" y "m"', type: 'findLetter', letters: ['m', 'n', 'w', 'M', 'n', 'u', 'm', 'M', 'v', 'c', 'x', 'z', 'm', 'w', 'M'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'MAMA', image: '👩‍👧', syllables: ['MA', 'MA'] }, { word: 'MANO', image: '👋', syllables: ['MA', 'NO'] }, { word: 'MAPA', image: '🗺️', syllables: ['MA', 'PA'] }, { word: 'MONO', image: '🐒', syllables: ['MO', 'NO'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['MAMA', 'MANO', 'MAPA', 'MESA', 'MONO', 'MAGIA', 'MENTA', 'MITAD', 'MOTO', 'MUCHO', 'MUNDO', 'MUSICA'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_APA', image: '🗺️', correctLetter: 'M', options: ['P', 'M', 'N'] }, { word: '_OTO', image: '🛵', correctLetter: 'M', options: ['N', 'P', 'M'] }, { word: '_ANO', image: '👋', correctLetter: 'M', options: ['M', 'N', 'P'] }, { word: '_ONZANA', image: '🍎', correctLetter: 'M', options: ['N', 'M', 'L'] } ] } ] },
            'N': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "N"', type: 'findObject', items: [ { name: 'Nube', correct: true, content: '☁️' }, { name: 'Taza', correct: false, content: '☕' }, { name: 'Naranja', correct: true, content: '🍊' }, { name: 'Nido', correct: true, content: '🪹' }, { name: 'Libro', correct: false, content: '📖' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "N" y "n"', type: 'findLetter', letters: ['n', 'm', 'h', 'N', 'u', 'y', 'n', 'M', 'N', 'b', 'v', 'c', 'n', 'm', 'h'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'NUBE', image: '☁️', syllables: ['NU', 'BE'] }, { word: 'NIDO', image: '🪹', syllables: ['NI', 'DO'] }, { word: 'NARANJA', image: '🍊', syllables: ['NA', 'RAN', 'JA'] }, { word: 'NIÑO', image: '👦', syllables: ['NI', 'ÑO'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['NIDO', 'NUBE', 'NOCHE', 'NARIZ', 'NADA', 'NUNCA', 'NOTA', 'NUEVE', 'NARANJA', 'NEGRO', 'NOMBRE'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_IDO', image: '🪹', correctLetter: 'N', options: ['M', 'L', 'N'] }, { word: '_UBE', image: '☁️', correctLetter: 'N', options: ['M', 'N', 'Ñ'] }, { word: '_ARANJA', image: '🍊', correctLetter: 'N', options: ['N', 'M', 'Ñ'] }, { word: '_IÑO', image: '👦', correctLetter: 'N', options: ['M', 'Ñ', 'N'] } ] } ] },
            'Ñ': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que tienen la letra "Ñ"', type: 'findObject', items: [ { name: 'Piña', correct: true, content: '🍍' }, { name: 'Fresa', correct: false, content: '🍓' }, { name: 'Moño', correct: true, content: '🎀' }, { name: 'Araña', correct: true, content: '🕷️' }, { name: 'Pelota', correct: false, content: '⚽' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "Ñ" y "ñ"', type: 'findLetter', letters: ['ñ', 'n', 'm', 'Ñ', 'n', 'h', 'ñ', 'u', 'y', 't', 'Ñ', 'n', 'a', 's', 'ñ'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'NIÑO', image: '👦', syllables: ['NI', 'ÑO'] }, { word: 'PIÑA', image: '🍍', syllables: ['PI', 'ÑA'] }, { word: 'MOÑO', image: '🎀', syllables: ['MO', 'ÑO'] }, { word: 'UÑA', image: '💅', syllables: ['U', 'ÑA'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['PIÑA', 'NIÑO', 'MOÑO', 'LEÑA', 'AÑO', 'SUEÑO', 'PAÑO', 'UÑA', 'MAÑANA', 'PEQUEÑO', 'SEÑOR'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: 'NI_O', image: '👦', correctLetter: 'Ñ', options: ['N', 'Ñ', 'M'] }, { word: 'PI_A', image: '🍍', correctLetter: 'Ñ', options: ['Ñ', 'N', 'Y'] }, { word: 'MO_O', image: '🎀', correctLetter: 'Ñ', options: ['N', 'M', 'Ñ'] }, { word: 'U_A', image: '💅', correctLetter: 'Ñ', options: ['N', 'Ñ', 'M'] } ] } ] },
            'O': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "O"', type: 'findObject', items: [ { name: 'Oso', correct: true, content: '🐻' }, { name: 'Gato', correct: false, content: '🐱' }, { name: 'Oveja', correct: true, content: '🐑' }, { name: 'Ojo', correct: true, content: '👀' }, { name: 'Perro', correct: false, content: '🐶' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "O" y "o"', type: 'findLetter', letters: ['o', 'c', 'd', 'O', 'e', 'a', 'o', 'q', 'p', 'O', 'g', 'o', 's', 'd', 'f'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'OJO', image: '👀', syllables: ['O', 'JO'] }, { word: 'OSO', image: '🐻', syllables: ['O', 'SO'] }, { word: 'ORO', image: '💰', syllables: ['O', 'RO'] }, { word: 'OVEJA', image: '🐑', syllables: ['O', 'VE', 'JA'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['OJO', 'OSO', 'ORO', 'OLLA', 'OLA', 'ONCE', 'OTRO', 'OCHO', 'OREJA', 'OVEJA', 'OTOÑO'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_SO', image: '🐻', correctLetter: 'O', options: ['A', 'U', 'O'] }, { word: '_JO', image: '👀', correctLetter: 'O', options: ['U', 'O', 'A'] }, { word: '_RO', image: '💰', correctLetter: 'O', options: ['O', 'A', 'E'] }, { word: '_VEJA', image: '🐑', correctLetter: 'O', options: ['A', 'U', 'O'] } ] } ] },
            'P': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "P"', type: 'findObject', items: [ { name: 'Perro', correct: true, content: '🐶' }, { name: 'Vaca', correct: false, content: '🐮' }, { name: 'Pato', correct: true, content: '🦆' }, { name: 'Pez', correct: true, content: '🐠' }, { name: 'Caballo', correct: false, content: '🐎' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "P" y "p"', type: 'findLetter', letters: ['p', 'q', 'b', 'P', 'd', 'g', 'p', 'P', 'a', 's', 'd', 'p', 'f', 'g', 'h'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'PAPA', image: '👨‍👧', syllables: ['PA', 'PA'] }, { word: 'PATO', image: '🦆', syllables: ['PA', 'TO'] }, { word: 'PERA', image: '🍐', syllables: ['PE', 'RA'] }, { word: 'PEZ', image: '🐠', syllables: ['PEZ'] }, { word: 'PINO', image: '🌲', syllables: ['PI', 'NO'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['PAPA', 'PERA', 'PATO', 'PEZ', 'PINO', 'PISO', 'PALA', 'PELO', 'PERRO', 'PAN', 'PIE', 'POCO'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_ATO', image: '🦆', correctLetter: 'P', options: ['P', 'T', 'L'] }, { word: '_ERRO', image: '🐶', correctLetter: 'P', options: ['B', 'P', 'T'] }, { word: '_ERA', image: '🍐', correctLetter: 'P', options: ['B', 'T', 'P'] }, { word: '_EZ', image: '🐠', correctLetter: 'P', options: ['P', 'B', 'D'] } ] } ] },
            'Q': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos con "que" o "qui"', type: 'findObject', items: [ { name: 'Queso', correct: true, content: '🧀' }, { name: 'Casa', correct: false, content: '🏠' }, { name: 'Paquete', correct: true, content: '📦' }, { name: 'Máquina', correct: true, content: '🤖' }, { name: 'Ratón', correct: false, content: '🐭' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "Q" y "q"', type: 'findLetter', letters: ['q', 'p', 'o', 'Q', 'g', 'd', 'q', 'o', 'a', 's', 'Q', 'd', 'f', 'g', 'q'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'QUESO', image: '🧀', syllables: ['QUE', 'SO'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['QUESO', 'QUEMA', 'AQUI', 'PAQUETE', 'QUIEN', 'QUISO', 'QUEDO'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_UESO', image: '🧀', correctLetter: 'Q', options: ['C', 'K', 'Q'] } ] } ] },
            'R': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "R"', type: 'findObject', items: [ { name: 'Rana', correct: true, content: '🐸' }, { name: 'Gato', correct: false, content: '🐱' }, { name: 'Ratón', correct: true, content: '🐭' }, { name: 'Rey', correct: true, content: '👑' }, { name: 'Perro', correct: false, content: '🐶' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "R" y "r"', type: 'findLetter', letters: ['r', 'p', 'k', 'R', 'f', 'v', 'r', 'R', 's', 'l', 'd', 'r', 'e', 'w', 'q'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'RANA', image: '🐸', syllables: ['RA', 'NA'] }, { word: 'ROSA', image: '🌹', syllables: ['RO', 'SA'] }, { word: 'REY', image: '👑', syllables: ['REY'] }, { word: 'RATA', image: '🐭', syllables: ['RA', 'TA'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['RANA', 'ROSA', 'REY', 'RIO', 'RATA', 'ROJO', 'RARO', 'RISA', 'REGALO', 'ROCA', 'RUEDA', 'RADIO'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_ANA', image: '🐸', correctLetter: 'R', options: ['L', 'R', 'B'] }, { word: '_EY', image: '👑', correctLetter: 'R', options: ['R', 'L', 'P'] }, { word: '_OSA', image: '🌹', correctLetter: 'R', options: ['P', 'L', 'R'] }, { word: '_ATON', image: '🐭', correctLetter: 'R', options: ['P', 'R', 'L'] } ] } ] },
            'S': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "S"', type: 'findObject', items: [ { name: 'Sol', correct: true, content: '☀️' }, { name: 'Luna', correct: false, content: '🌙' }, { name: 'Sapo', correct: true, content: '🐸' }, { name: 'Sopa', correct: true, content: '🥣' }, { name: 'Nube', correct: false, content: '☁️' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "S" y "s"', type: 'findLetter', letters: ['s', 'a', 'z', 'S', 'c', 'x', 's', 'S', 'd', 'f', 'e', 's', 'w', 'q', 'a'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'SAPO', image: '🐸', syllables: ['SA', 'PO'] }, { word: 'SOL', image: '☀️', syllables: ['SOL'] }, { word: 'SOPA', image: '🥣', syllables: ['SO', 'PA'] }, { word: 'SAL', image: '🧂', syllables: ['SAL'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['SOL', 'SAPO', 'SOPA', 'SUMA', 'SAL', 'SEIS', 'SI', 'SECO', 'SILLA', 'SER', 'SOBRE', 'SIETE'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_OL', image: '☀️', correctLetter: 'S', options: ['C', 'Z', 'S'] }, { word: '_APO', image: '🐸', correctLetter: 'S', options: ['S', 'Z', 'C'] }, { word: '_OPA', image: '🥣', correctLetter: 'S', options: ['Z', 'C', 'S'] }, { word: '_ILLA', image: '🪑', correctLetter: 'S', options: ['C', 'S', 'Z'] } ] } ] },
            'T': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "T"', type: 'findObject', items: [ { name: 'Tigre', correct: true, content: '🐯' }, { name: 'Gato', correct: false, content: '🐱' }, { name: 'Toro', correct: true, content: '🐂' }, { name: 'Taza', correct: true, content: '☕' }, { name: 'Oso', correct: false, content: '🐻' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "T" y "t"', type: 'findLetter', letters: ['t', 'f', 'y', 'T', 'g', 'h', 't', 'T', 'r', 'e', 'w', 't', 'f', 'g', 'y'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'TAZA', image: '☕', syllables: ['TA', 'ZA'] }, { word: 'TORO', image: '🐂', syllables: ['TO', 'RO'] }, { word: 'TAPA', image: '뚜껑', syllables: ['TA', 'PA'] }, { word: 'TIO', image: '👨', syllables: ['TI', 'O'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['TAZA', 'TAPA', 'TELA', 'TIO', 'TORO', 'TREN', 'TRES', 'TIPO', 'TIGRE', 'TOMATE', 'TELE'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_IGRE', image: '🐯', correctLetter: 'T', options: ['D', 'T', 'P'] }, { word: '_AZA', image: '☕', correctLetter: 'T', options: ['P', 'T', 'D'] }, { word: '_ORO', image: '🐂', correctLetter: 'T', options: ['D', 'P', 'T'] }, { word: '_OMATE', image: '🍅', correctLetter: 'T', options: ['T', 'D', 'P'] } ] } ] },
            'U': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "U"', type: 'findObject', items: [ { name: 'Uvas', correct: true, content: '🍇' }, { name: 'Dos', correct: false, content: '2️⃣' }, { name: 'Unicornio', correct: true, content: '🦄' }, { name: 'Uno', correct: true, content: '1️⃣' }, { name: 'Tres', correct: false, content: '3️⃣' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "U" y "u"', type: 'findLetter', letters: ['u', 'v', 'y', 'U', 'i', 'o', 'u', 'U', 'w', 'n', 'm', 'u', 'a', 's', 'd'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'UVAS', image: '🍇', syllables: ['U', 'VAS'] }, { word: 'UNO', image: '1️⃣', syllables: ['U', 'NO'] }, { word: 'UÑA', image: '💅', syllables: ['U', 'ÑA'] }, { word: 'UNICORNIO', image: '🦄', syllables: ['U', 'NI', 'COR', 'NIO'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['UVAS', 'UNO', 'UÑA', 'USAR', 'UNIR', 'URNA', 'UNICO', 'ULTIMO', 'UNIVERSO'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_VAS', image: '🍇', correctLetter: 'U', options: ['O', 'A', 'U'] }, { word: '_NO', image: '1️⃣', correctLetter: 'U', options: ['A', 'U', 'O'] }, { word: '_ÑA', image: '💅', correctLetter: 'U', options: ['O', 'A', 'U'] }, { word: '_NICORNIO', image: '🦄', correctLetter: 'U', options: ['U', 'A', 'E'] } ] } ] },
            'V': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "V"', type: 'findObject', items: [ { name: 'Vaca', correct: true, content: '🐮' }, { name: 'Silla', correct: false, content: '🪑' }, { name: 'Vela', correct: true, content: '🕯️' }, { name: 'Vaso', correct: true, content: '🥛' }, { name: 'Mesa', correct: false, content: '❌' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "V" y "v"', type: 'findLetter', letters: ['v', 'u', 'w', 'V', 'b', 'n', 'v', 'V', 'c', 'x', 'z', 'v', 'w', 'u', 'y'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'VACA', image: '🐮', syllables: ['VA', 'CA'] }, { word: 'VELA', image: '🕯️', syllables: ['VE', 'LA'] }, { word: 'VASO', image: '🥛', syllables: ['VA', 'SO'] }, { word: 'VERDE', image: '🟢', syllables: ['VER', 'DE'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['VACA', 'VELA', 'VASO', 'VINO', 'VER', 'VIDA', 'VOTO', 'VISTA', 'VERDE', 'VIAJE', 'VOLAR'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_ACA', image: '🐮', correctLetter: 'V', options: ['B', 'V', 'U'] }, { word: '_ASO', image: '🥛', correctLetter: 'V', options: ['B', 'V', 'W'] }, { word: '_ELA', image: '🕯️', correctLetter: 'V', options: ['B', 'W', 'V'] }, { word: '_ERDE', image: '🟢', correctLetter: 'V', options: ['V', 'B', 'U'] } ] } ] },
            'W': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "W"', type: 'findObject', items: [ { name: 'Waffle', correct: true, content: '🧇' }, { name: 'Pizza', correct: false, content: '🍕' }, { name: 'Wifi', correct: true, content: '📶' }, { name: 'Waterpolo', correct: true, content: '🤽' }, { name: 'Sandwich', correct: false, content: '🥪' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "W" y "w"', type: 'findLetter', letters: ['w', 'v', 'm', 'W', 'n', 'u', 'w', 'W', 'v', 'm', 'n', 'w', 'q', 's', 'a'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'WAFFLE', image: '🧇', syllables: ['WA', 'FFLE'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['WIFI', 'WEB', 'KIWI', 'WAFLE', 'WATER'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_IFI', image: '📶', correctLetter: 'W', options: ['G', 'W', 'Y'] } ] } ] },
            'X': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que tienen la letra "X"', type: 'findObject', items: [ { name: 'Xilófono', correct: true, content: '🎶' }, { name: 'Fútbol', correct: false, content: '⚽' }, { name: 'Taxi', correct: true, content: '🚕' }, { name: 'Boxeo', correct: true, content: '🥊' }, { name: 'Baloncesto', correct: false, content: '🏀' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "X" y "x"', type: 'findLetter', letters: ['x', 'y', 'z', 'X', 'c', 'v', 'x', 'X', 'k', 'j', 'h', 'x', 's', 'a', 'd'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'XILOFONO', image: '🎶', syllables: ['XI', 'LO', 'FO', 'NO'] }, { word: 'TAXI', image: '🚕', syllables: ['TA', 'XI'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['TAXI', 'BOXEO', 'TEXTO', 'EXITO', 'MEXICO', 'EXTRA'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: 'TA_I', image: '🚕', correctLetter: 'X', options: ['S', 'X', 'C'] } ] } ] },
            'Y': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "Y"', type: 'findObject', items: [ { name: 'Yate', correct: true, content: '🛥️' }, { name: 'Helado', correct: false, content: '🍦' }, { name: 'Yoyo', correct: true, content: '🪀' }, { name: 'Yogur', correct: true, content: '🍦' }, { name: 'Manzana', correct: false, content: '🍎' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "Y" y "y"', type: 'findLetter', letters: ['y', 'u', 'v', 'Y', 't', 'g', 'y', 'Y', 'h', 'j', 'n', 'y', 'x', 'c', 'v'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'YOYO', image: '🪀', syllables: ['YO', 'YO'] }, { word: 'YATE', image: '🛥️', syllables: ['YA', 'TE'] }, { word: 'YEMA', image: '🍳', syllables: ['YE', 'MA'] }, { word: 'YOGA', image: '🧘‍♀️', syllables: ['YO', 'GA'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['YOYO', 'YATE', 'YEMA', 'YOGA', 'YESO', 'YO', 'YA', 'YUNQUE', 'YEGUA'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_ATE', image: '🛥️', correctLetter: 'Y', options: ['LL', 'Y', 'I'] }, { word: '_OYO', image: '🪀', correctLetter: 'Y', options: ['I', 'LL', 'Y'] }, { word: '_EMA', image: '🍳', correctLetter: 'Y', options: ['LL', 'I', 'Y'] }, { word: '_OGA', image: '🧘‍♀️', correctLetter: 'Y', options: ['I', 'Y', 'LL'] } ] } ] },
            'Z': { lessons: [ { title: 'Sonido Inicial', instruction: 'Toca los dibujos que empiezan con "Z"', type: 'findObject', items: [ { name: 'Zapato', correct: true, content: '👟' }, { name: 'Bota', correct: false, content: '👢' }, { name: 'Zanahoria', correct: true, content: '🥕' }, { name: 'Zorro', correct: true, content: '🦊' }, { name: 'Tomate', correct: false, content: '🍅' } ] }, { title: 'Identificación', instruction: 'Encuentra y toca todas las letras "Z" y "z"', type: 'findLetter', letters: ['z', 's', 'a', 'Z', 'x', 'c', 'z', 'Z', 'w', 's', 'd', 'z', 'a', 'q', 'x'] }, { title: 'Armando Palabras', instruction: 'Arrastra las sílabas para formar la palabra del dibujo.', type: 'buildWord', items: [ { word: 'ZORRO', image: '🦊', syllables: ['ZO', 'RRO'] }, { word: 'ZAPATO', image: '👟', syllables: ['ZA', 'PA', 'TO'] }, { word: 'ZUMO', image: '🧃', syllables: ['ZU', 'MO'] } ] }, { title: 'Sopa de Letras', instruction: 'Encuentra 5 palabras escondidas', type: 'wordSearch', gridSize: 8, wordPool: ['ZORRO', 'ZAPATO', 'ZUMO', 'ZONA', 'TAZA', 'POZO', 'ZETA', 'ZANAHORIA'] }, { title: 'Completar la Palabra', instruction: 'Toca la letra que falta para completar la palabra', type: 'fillInTheBlank', items: [ { word: '_APATO', image: '👟', correctLetter: 'Z', options: ['S', 'C', 'Z'] }, { word: '_ORRO', image: '🦊', correctLetter: 'Z', options: ['C', 'S', 'Z'] }, { word: '_UMO', image: '🧃', correctLetter: 'Z', options: ['S', 'Z', 'C'] }, { word: '_ANAHORIA', image: '🥕', correctLetter: 'Z', options: ['Z', 'S', 'C'] } ] } ] },
        };

        // --- ELEMENTOS DEL DOM ---
        const screens = {
            alphabet: document.getElementById('screen-alphabet'),
            lessons: document.getElementById('screen-lessons'),
            game: document.getElementById('screen-game'),
        };
        const alphabetGrid = document.getElementById('alphabet-grid');
        const lessonTitle = document.getElementById('lesson-title');
        const lessonCards = document.getElementById('lesson-cards');
        const gameInstruction = document.getElementById('game-instruction');
        const gameArea = document.getElementById('game-area');
        const progressBarInner = document.getElementById('progress-bar-inner');

        // --- ASISTENTE DE VOZ ---
        function loadVoice() {
            const voices = speechSynthesis.getVoices();
            spanishFemaleVoice = voices.find(voice => voice.name === 'Paulina' && voice.lang.includes('es'));
            if (!spanishFemaleVoice) spanishFemaleVoice = voices.find(voice => voice.lang.startsWith('es-') && (voice.name.includes('Female') || voice.name.includes('Mujer') || voice.name.includes('femenina')));
            if (!spanishFemaleVoice) spanishFemaleVoice = voices.find(voice => voice.lang.startsWith('es-'));
        }

        function speak(text) {
            if (!'speechSynthesis' in window) return;
            speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'es-MX';
            if (spanishFemaleVoice) utterance.voice = spanishFemaleVoice;
            utterance.pitch = 1.2;
            utterance.rate = 0.95;
            speechSynthesis.speak(utterance);
        }
        
        // --- NAVEGACIÓN ---
        function showScreen(screenName) {
            Object.values(screens).forEach(screen => screen.classList.remove('active', 'fade-in'));
            screens[screenName].classList.add('active');
            // Forzar reflow para reiniciar la animación
            void screens[screenName].offsetWidth;
            screens[screenName].classList.add('fade-in');
        }

        document.getElementById('back-to-alphabet').addEventListener('click', () => showScreen('alphabet'));
        document.getElementById('back-to-lessons').addEventListener('click', () => showLessonMenu(currentLetter));
        document.getElementById('play-again-btn').addEventListener('click', () => {
            startLesson(currentLesson);
        });

        // --- INICIALIZACIÓN ---
        function init() {
            usedWordsTracker = {}; // Reinicia el rastreador al iniciar
            shuffledPools = {}; // Reinicia los pools barajados
            const startApp = () => {
                loadVoice();
                speak('¡Hola! Soy Lía. ¡Elige una letra para empezar la aventura!');
                alphabetGrid.innerHTML = '';
                alphabet.forEach(letter => {
                    const btn = document.createElement('button');
                    btn.textContent = letter;
                    btn.className = 'letter-btn w-14 h-14 md:w-16 md:h-16 bg-green-500 text-white rounded-2xl text-3xl md:text-4xl font-bold font-nunito';
                    if (gameData[letter]) {
                        btn.addEventListener('click', () => showLessonMenu(letter));
                    } else {
                        btn.classList.add('disabled', 'bg-gray-500');
                    }
                    alphabetGrid.appendChild(btn);
                });
                showScreen('alphabet');
            };
            if (speechSynthesis.getVoices().length === 0) {
                speechSynthesis.onvoiceschanged = startApp;
            } else {
                startApp();
            }
        }
        
        function showLessonMenu(letter) {
            currentLetter = letter;
            lessonTitle.textContent = `Letra ${letter}`;
            lessonCards.innerHTML = '';
            gameData[letter].lessons.forEach((lesson, index) => {
                const card = document.createElement('div');
                card.className = 'lesson-card bg-white rounded-2xl p-6 w-56 text-center cursor-pointer';
                const emojis = ['📢', '🔎', '✏️', '🔡', '✍️'];
                card.innerHTML = `
                    <div class="text-6xl mb-4 transform group-hover:scale-110 transition-transform">${emojis[index] || '⭐'}</div>
                    <h3 class="text-2xl font-bold text-sky-800">${lesson.title}</h3>
                    <p class="text-gray-500 font-semibold">Juego ${index + 1}</p>
                `;
                card.addEventListener('click', () => startLesson(index));
                lessonCards.appendChild(card);
            });
            speak(`¡Letra ${letter}! Ahora, elige un juego.`);
            showScreen('lessons');
        }
        
        function startLesson(lessonIndex) {
            currentLesson = lessonIndex;
            lessonData = gameData[currentLetter].lessons[currentLesson];
            gameInstruction.textContent = lessonData.instruction;
            progress = 0;
            updateProgressBar();
            
            switch(lessonData.type) {
                case 'findObject': setupFindObjectLesson(); break;
                case 'findLetter': setupFindLetterLesson(); break;
                case 'buildWord': setupBuildWordLesson(); break;
                case 'wordSearch': setupWordSearchLesson(); break;
                case 'fillInTheBlank': setupFillInTheBlankLesson(); break;
            }
            speak(lessonData.instruction);
            showScreen('game');
        }

        // --- LÓGICA DE LECCIONES ---
        
        function setupFindObjectLesson() {
            gameArea.innerHTML = '';
            const container = document.createElement('div');
            container.className = 'flex flex-wrap justify-center items-center gap-6';
            const allItems = lessonData.items;
            const correctItems = allItems.filter(item => item.correct);
            const incorrectItems = allItems.filter(item => !item.correct);
            const shuffle = arr => arr.sort(() => Math.random() - 0.5);
            shuffle(correctItems);
            shuffle(incorrectItems);
            const itemsToShow = [...correctItems.slice(0, 3), ...incorrectItems.slice(0, 3)];
            shuffle(itemsToShow);
            totalSteps = 3;
            itemsToShow.forEach(item => {
                const obj = document.createElement('div');
                obj.className = 'game-object bg-white p-4 rounded-2xl shadow-lg w-28 h-28 flex flex-col justify-center items-center transform hover:scale-110 transition-transform';
                obj.innerHTML = `<div class="text-6xl">${item.content}</div>`;
                obj.dataset.found = 'false';
                obj.addEventListener('click', () => {
                    speak(item.name);
                    if (obj.dataset.found === 'false') {
                        checkFindObjectAnswer(item.correct, obj);
                    }
                });
                container.appendChild(obj);
            });
            gameArea.appendChild(container);
        }

        function checkFindObjectAnswer(isCorrect, element) {
            if (isCorrect) {
                element.classList.add('bg-green-400', 'pop');
                element.dataset.found = 'true';
                progress++;
                updateProgressBar();
                setTimeout(() => {
                    if (progress === totalSteps) {
                        showFeedback(true);
                        setTimeout(() => showLessonMenu(currentLetter), 2000);
                    }
                }, 500);
            } else {
                element.classList.add('bg-red-400');
                showFeedback(false);
                setTimeout(() => { element.classList.remove('bg-red-400'); }, 1000);
            }
        }
        
        function setupFindLetterLesson() {
            gameArea.innerHTML = '';
            const container = document.createElement('div');
            container.className = 'grid grid-cols-5 gap-4';
            totalSteps = lessonData.letters.filter(l => l.toLowerCase() === currentLetter.toLowerCase()).length;
            lessonData.letters.forEach(letter => {
                const cell = document.createElement('div');
                cell.className = 'letter-choice w-16 h-16 flex justify-center items-center bg-white rounded-lg shadow-md text-4xl font-bold text-orange-600';
                cell.textContent = letter;
                cell.addEventListener('click', () => {
                    speak(letter);
                    checkFindLetterAnswer(letter, cell);
                });
                container.appendChild(cell);
            });
            gameArea.appendChild(container);
        }

        function checkFindLetterAnswer(letter, element) {
            if (element.style.pointerEvents === 'none') return;
            if (letter.toLowerCase() === currentLetter.toLowerCase()) {
                element.classList.add('bg-green-400', 'pop');
                element.style.pointerEvents = 'none';
                progress++;
                updateProgressBar();
                if (progress === totalSteps) {
                    showFeedback(true);
                    setTimeout(() => showLessonMenu(currentLetter), 2000);
                }
            } else {
                element.classList.add('bg-red-400');
                showFeedback(false);
                setTimeout(() => { element.classList.remove('bg-red-400'); }, 1000);
            }
        }

        function setupBuildWordLesson() {
            gameArea.innerHTML = '';
            const container = document.createElement('div');
            container.className = 'flex flex-col items-center gap-8';
            totalSteps = 1;

            const wordItems = lessonData.items;
            if (!usedWordsTracker[currentLetter]) usedWordsTracker[currentLetter] = {};
            if (!usedWordsTracker[currentLetter].buildWord) usedWordsTracker[currentLetter].buildWord = [];

            let usedIndices = usedWordsTracker[currentLetter].buildWord;
            let availableIndices = Array.from(Array(wordItems.length).keys()).filter(i => !usedIndices.includes(i));

            if (availableIndices.length === 0) {
                usedWordsTracker[currentLetter].buildWord = [];
                availableIndices = Array.from(Array(wordItems.length).keys());
            }

            const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
            usedWordsTracker[currentLetter].buildWord.push(randomIndex);
            
            activeGameItem = wordItems[randomIndex];
            
            const wordArea = document.createElement('div');
            wordArea.className = 'flex items-center gap-4 bg-white p-6 rounded-2xl shadow-lg';
            wordArea.innerHTML = `<div class="text-7xl">${activeGameItem.image}</div>`;
            const dropContainer = document.createElement('div');
            dropContainer.className = 'flex gap-2';
            activeGameItem.syllables.forEach((syllable, index) => {
                const dropZone = document.createElement('div');
                dropZone.className = 'drop-zone w-24 h-24 border-4 border-dashed border-gray-400 rounded-lg flex justify-center items-center text-3xl font-bold text-gray-400 transition-all';
                dropZone.dataset.index = index;
                dropZone.dataset.syllable = syllable;
                dropContainer.appendChild(dropZone);
            });
            wordArea.appendChild(dropContainer);
            const syllableContainer = document.createElement('div');
            syllableContainer.className = 'flex gap-4';
            syllableContainer.id = 'syllable-container';
            const shuffledSyllables = [...activeGameItem.syllables].sort(() => Math.random() - 0.5);
            shuffledSyllables.forEach(syllable => {
                const syllableEl = document.createElement('div');
                syllableEl.className = 'syllable bg-amber-500 text-white w-24 h-24 rounded-lg flex justify-center items-center text-4xl font-black shadow-lg';
                syllableEl.textContent = syllable;
                syllableEl.draggable = true;
                syllableEl.dataset.syllable = syllable;
                syllableContainer.appendChild(syllableEl);
            });
            container.appendChild(wordArea);
            container.appendChild(syllableContainer);
            gameArea.appendChild(container);
            addDragAndDropListeners();
        }

        function addDragAndDropListeners() {
            const syllables = document.querySelectorAll('.syllable');
            const dropZones = document.querySelectorAll('.drop-zone');
            let draggedItem = null;
            syllables.forEach(syllable => {
                syllable.addEventListener('dragstart', (e) => {
                    draggedItem = e.target;
                    setTimeout(() => e.target.style.opacity = '0.5', 0);
                });
                syllable.addEventListener('dragend', (e) => {
                    setTimeout(() => {
                        e.target.style.opacity = '1';
                        draggedItem = null;
                    }, 0);
                });
            });
            dropZones.forEach(zone => {
                zone.addEventListener('dragover', e => {
                    e.preventDefault();
                    zone.classList.add('over');
                });
                zone.addEventListener('dragleave', () => {
                    zone.classList.remove('over');
                });
                zone.addEventListener('drop', e => {
                    e.preventDefault();
                    zone.classList.remove('over');
                    if (!draggedItem) return;
                    const sourceParent = draggedItem.parentNode;
                    const targetChild = zone.firstChild;
                    if (targetChild && targetChild.classList.contains('syllable')) {
                        if(sourceParent.classList.contains('drop-zone') || sourceParent.id === 'syllable-container') {
                            sourceParent.appendChild(targetChild);
                            zone.appendChild(draggedItem);
                        }
                    } else if (!targetChild) {
                        zone.appendChild(draggedItem);
                    }
                    checkBuildWordCompletion();
                });
            });
        }
        
        function checkBuildWordCompletion() {
            const dropZones = document.querySelectorAll('.drop-zone');
            let isComplete = true;
            let formedWord = '';
            dropZones.forEach(zone => {
                if (zone.children.length === 0) isComplete = false;
                else formedWord += zone.children[0].dataset.syllable;
            });
            if (isComplete) {
                if (formedWord === activeGameItem.word) {
                    progress = 1; updateProgressBar(); speak(formedWord);
                    showFeedback(true);
                    setTimeout(() => showLessonMenu(currentLetter), 2000);
                } else {
                    showFeedback(false);
                    setTimeout(() => setupBuildWordLesson(), 1500);
                }
            }
        }
        
        function generateWordSearchGrid(words, size) {
             let grid = Array(size).fill(null).map(() => Array(size).fill(''));
             const directions = [[0, 1], [1, 0]]; 
             for (const word of words) {
                 let placed = false;
                 let attempts = 0;
                 while (!placed && attempts < 50) {
                     attempts++;
                     const dir = directions[Math.floor(Math.random() * directions.length)];
                     const row = Math.floor(Math.random() * size);
                     const col = Math.floor(Math.random() * size);
                     let canPlace = true;
                     if (row + (word.length - 1) * dir[0] >= size || col + (word.length - 1) * dir[1] >= size) {
                         canPlace = false;
                     } else {
                         for (let i = 0; i < word.length; i++) {
                             const checkRow = row + i * dir[0];
                             const checkCol = col + i * dir[1];
                             if (grid[checkRow][checkCol] !== '' && grid[checkRow][checkCol] !== word[i]) {
                                 canPlace = false;
                                 break;
                             }
                         }
                     }
                     if (canPlace) {
                         for (let i = 0; i < word.length; i++) {
                             const placeRow = row + i * dir[0];
                             const placeCol = col + i * dir[1];
                             grid[placeRow][placeCol] = word[i];
                         }
                         placed = true;
                     }
                 }
             }
             const alphabetChars = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
             for (let r = 0; r < size; r++) {
                 for (let c = 0; c < size; c++) {
                     if (grid[r][c] === '') {
                         grid[r][c] = alphabetChars[Math.floor(Math.random() * alphabetChars.length)];
                     }
                 }
             }
             return grid;
        }

        function setupWordSearchLesson() {
            gameArea.innerHTML = '';
            const container = document.createElement('div');
            container.className = 'flex flex-col-reverse md:flex-row items-center justify-center gap-4 md:gap-8';
            const wordPool = [...lessonData.wordPool];
            const wordsPerGame = 5;

            if (!shuffledPools[currentLetter] || shuffledPools[currentLetter].currentIndex >= wordPool.length) {
                const shuffle = arr => arr.sort(() => Math.random() - 0.5);
                shuffledPools[currentLetter] = {
                    words: shuffle(wordPool),
                    currentIndex: 0
                };
            }

            const poolTracker = shuffledPools[currentLetter];
            const startIndex = poolTracker.currentIndex;
            let wordsForThisGame = poolTracker.words.slice(startIndex, startIndex + wordsPerGame);
            
            if (wordsForThisGame.length < wordsPerGame && wordPool.length >= wordsPerGame) {
                delete shuffledPools[currentLetter]; // Reset and reshuffle
                setupWordSearchLesson();
                return;
            }

            poolTracker.currentIndex += wordsPerGame;

            lessonData.words = wordsForThisGame;
            totalSteps = lessonData.words.length;
            
            const wordListContainer = document.createElement('div');
            wordListContainer.id = 'word-list';
            wordListContainer.className = 'w-full md:w-1/4 bg-white p-4 rounded-lg shadow-md';
            wordListContainer.innerHTML = `<h3 class="text-xl font-bold mb-2 text-sky-700">Palabras:</h3>`;
            const ul = document.createElement('ul');
            ul.className = 'space-y-1';
            lessonData.words.forEach(word => {
                const li = document.createElement('li');
                li.textContent = word;
                li.id = `word-${word}`;
                li.className = 'text-gray-600 font-semibold transition-all duration-300 text-lg';
                ul.appendChild(li);
            });
            wordListContainer.appendChild(ul);
            const gridContainer = document.createElement('div');
            gridContainer.id = 'word-search-grid';
            gridContainer.style.display = 'grid';
            gridContainer.style.gridTemplateColumns = `repeat(${lessonData.gridSize}, 1fr)`;
            gridContainer.className = 'gap-1 bg-sky-200 p-2 rounded-lg shadow-inner';
            const gridData = generateWordSearchGrid(lessonData.words, lessonData.gridSize);
            gridData.flat().forEach((letter, index) => {
                const cell = document.createElement('div');
                cell.className = 'cell w-9 h-9 md:w-10 md:h-10 flex justify-center items-center bg-white rounded-md text-xl font-bold text-orange-600 cursor-pointer select-none transition-colors';
                cell.textContent = letter;
                cell.dataset.index = index;
                gridContainer.appendChild(cell);
            });
            container.appendChild(gridContainer);
            container.appendChild(wordListContainer);
            gameArea.appendChild(container);
            addWordSearchListeners();
        }

        function addWordSearchListeners() {
            const grid = document.getElementById('word-search-grid');
            if (!grid) return;
            let isSelecting = false;
            let selectedCells = [];
            const handleSelectionEnd = () => {
                if (isSelecting) {
                    isSelecting = false;
                    checkWordSearchSelection();
                    setTimeout(() => {
                        selectedCells.forEach(cell => {
                            if (!cell.classList.contains('found-permanent')) {
                               cell.classList.remove('bg-yellow-300');
                            }
                        });
                        selectedCells = [];
                    }, 300);
                }
            };
            grid.addEventListener('mousedown', (e) => {
                if (e.target.classList.contains('cell')) {
                    isSelecting = true;
                    selectedCells = [e.target];
                    e.target.classList.add('bg-yellow-300');
                }
            });
            grid.addEventListener('mouseover', (e) => {
                if (isSelecting && e.target.classList.contains('cell') && !selectedCells.includes(e.target)) {
                    selectedCells.push(e.target);
                    e.target.classList.add('bg-yellow-300');
                }
            });
            document.addEventListener('mouseup', handleSelectionEnd, true);
            grid.addEventListener('mouseleave', handleSelectionEnd);
            function checkWordSearchSelection() {
                if (selectedCells.length < 2) return;
                let selectedWord = selectedCells.map(cell => cell.textContent).join('');
                let reversedSelectedWord = [...selectedCells].reverse().map(cell => cell.textContent).join('');
                let foundWord = null;
                if (lessonData.words.includes(selectedWord)) foundWord = selectedWord;
                else if (lessonData.words.includes(reversedSelectedWord)) foundWord = reversedSelectedWord;
                const wordListItem = document.getElementById(`word-${foundWord}`);
                if (foundWord && wordListItem && !wordListItem.classList.contains('found')) {
                    wordListItem.classList.add('found');
                    selectedCells.forEach(cell => {
                        cell.classList.remove('bg-yellow-300');
                        cell.classList.add('bg-green-400', 'found-permanent', 'text-white');
                    });
                    progress++;
                    updateProgressBar();
                    speak(foundWord);
                    if (progress === totalSteps) {
                        showFeedback(true);
                        setTimeout(() => showLessonMenu(currentLetter), 2000);
                    }
                }
            }
        }

        function setupFillInTheBlankLesson() {
            gameArea.innerHTML = '';
            const container = document.createElement('div');
            container.className = 'flex flex-col items-center gap-6';
            totalSteps = 1;

            const wordItems = lessonData.items;
            if (!usedWordsTracker[currentLetter]) usedWordsTracker[currentLetter] = {};
            if (!usedWordsTracker[currentLetter].fillInTheBlank) usedWordsTracker[currentLetter].fillInTheBlank = [];

            let usedIndices = usedWordsTracker[currentLetter].fillInTheBlank;
            let availableIndices = Array.from(Array(wordItems.length).keys()).filter(i => !usedIndices.includes(i));

            if (availableIndices.length === 0) {
                usedWordsTracker[currentLetter].fillInTheBlank = [];
                availableIndices = Array.from(Array(wordItems.length).keys());
            }

            const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
            usedWordsTracker[currentLetter].fillInTheBlank.push(randomIndex);
            
            activeGameItem = wordItems[randomIndex];

            const imageEl = document.createElement('div');
            imageEl.textContent = activeGameItem.image;
            imageEl.className = 'text-8xl';
            const wordContainer = document.createElement('div');
            wordContainer.className = 'flex items-center justify-center gap-2 bg-white px-6 py-4 rounded-2xl shadow-lg';
            const [part1Text, part2Text] = activeGameItem.word.split('_');
            wordContainer.innerHTML = `
                <span class="text-5xl font-bold text-gray-700">${part1Text}</span>
                <span id="blank-space" class="w-16 h-16 bg-gray-200 border-4 border-dashed border-gray-400 rounded-lg flex items-center justify-center text-5xl font-bold text-green-500"></span>
                <span class="text-5xl font-bold text-gray-700">${part2Text || ''}</span>
            `;
            const optionsContainer = document.createElement('div');
            optionsContainer.className = 'flex gap-4';
            const shuffledOptions = [...activeGameItem.options].sort(() => Math.random() - 0.5);
            shuffledOptions.forEach(option => {
                const optionBtn = document.createElement('button');
                optionBtn.textContent = option;
                optionBtn.className = 'letter-choice w-20 h-20 flex justify-center items-center bg-amber-500 text-white rounded-lg shadow-md text-4xl font-bold border-b-4 border-amber-700 active:border-b-0 active:translate-y-1';
                optionBtn.addEventListener('click', () => checkFillInTheBlankAnswer(option, optionBtn));
                optionsContainer.appendChild(optionBtn);
            });
            container.append(imageEl, wordContainer, optionsContainer);
            gameArea.appendChild(container);
        }

        function checkFillInTheBlankAnswer(selectedLetter, btnElement) {
            document.querySelectorAll('.letter-choice').forEach(btn => btn.disabled = true);
            const correctLetter = activeGameItem.correctLetter;
            const word = activeGameItem.word;

            if (selectedLetter === correctLetter) {
                document.getElementById('blank-space').textContent = selectedLetter;
                btnElement.classList.add('bg-green-500');
                progress = 1;
                updateProgressBar();
                const fullWord = word.replace('_', correctLetter);
                speak(fullWord);
                showFeedback(true);
                setTimeout(() => showLessonMenu(currentLetter), 2000);
            } else {
                btnElement.classList.add('bg-red-500');
                showFeedback(false);
                setTimeout(() => {
                   document.querySelectorAll('.letter-choice').forEach(btn => {
                       btn.disabled = false;
                       btn.classList.remove('bg-red-500');
                   });
                }, 1500);
            }
        }

        // --- UTILIDADES ---
        function updateProgressBar() {
            const percentage = totalSteps > 0 ? (progress / totalSteps) * 100 : 0;
            progressBarInner.style.width = `${percentage}%`;
            progressBarInner.textContent = `${Math.round(percentage)}%`;
        }

        function showFeedback(isCorrect) {
            const modal = document.getElementById('feedback-modal');
            const content = document.getElementById('feedback-content');
            const text = document.getElementById('feedback-text');
            const icon = document.getElementById('feedback-icon');

            modal.style.display = 'flex';
            content.style.transform = 'scale(0.5)';
            content.style.opacity = '0';

            setTimeout(() => {
                content.style.transform = 'scale(1)';
                content.style.opacity = '1';
            }, 50);

            if (isCorrect) {
                content.className = 'text-center p-10 rounded-3xl bg-green-500 text-white transform transition-all duration-300';
                text.textContent = '¡Genial!';
                icon.textContent = '🎉';
                speak('¡Genial!');
            } else {
                content.className = 'text-center p-10 rounded-3xl bg-red-500 text-white transform transition-all duration-300';
                text.textContent = '¡Casi! Inténtalo de nuevo';
                icon.textContent = '🤔';
                speak('Inténtalo de nuevo');
            }
            
            setTimeout(() => { 
                content.style.transform = 'scale(0.5)';
                content.style.opacity = '0';
                setTimeout(() => modal.style.display = 'none', 300);
            }, 1500);
        }

        // --- Iniciar el juego ---
        init();