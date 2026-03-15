document.addEventListener('DOMContentLoaded', () => {
    // Icons
    lucide.createIcons();

    // Scroll Effect Header
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // AURA Chatbot Logic - Enhanced Human Interaction
    const auraTrigger = document.getElementById('auraTrigger');
    const auraWindow = document.getElementById('auraWindow');
    const auraInput = document.getElementById('auraInput');
    const auraSend = document.getElementById('auraSend');
    const auraMessages = document.getElementById('auraMessages');

    let conversationContext = {
        lastTopic: null,
        userMood: 'neutral',
        interactionCount: 0
    };

    auraTrigger.addEventListener('click', () => {
        auraWindow.classList.toggle('active');
        if (auraWindow.classList.contains('active')) {
            auraInput.focus();
        }
    });

    const addMessage = (text, sender) => {
        const div = document.createElement('div');
        div.classList.add('msg', sender === 'user' ? 'msg-user' : 'msg-aura');
        div.innerText = text;
        auraMessages.appendChild(div);
        auraMessages.scrollTop = auraMessages.scrollHeight;
    };

    const auraBrains = {
        greetings: [
            "Bienvenido a Infinity Air. Soy AURA, su asesor virtual especializado. ¿Desea gestionar una cotización, consultar disponibilidad de itinerarios o conocer nuestras políticas de equipaje?",
            "Infinity Air le saluda. Soy AURA. Estoy a su disposición para informarle sobre tarifas, escalas y promociones vigentes. ¿En qué puedo asistirle hoy?",
            "Gracias por contactar con Infinity Air. Soy AURA. ¿Hacia qué destino planea su próxima salida? Puedo ayudarle con su reserva y detalles de vuelo."
        ],
        offers: [
            "Contamos con las siguientes ofertas vigentes:\n\n• DESTINO: Santorini (GRE)\n• RANGO: $2.400.000 - $3.100.000\n• DISPONIBILIDAD: Mayo a Septiembre\n\n• DESTINO: Bora Bora\n• RANGO: $4.800.000 - $6.200.000\n• DISPONIBILIDAD: Temporada baja\n\n¿Desea verificar un itinerario específico?",
            "Promociones destacadas de la semana:\n\n• DESTINO: Cartagena (COL)\n• RANGO: $250.000 - $450.000\n• DISPONIBILIDAD: Vuelos diarios\n\n• DESTINO: París (FRA)\n• RANGO: $3.200.000 - $4.500.000\n• DISPONIBILIDAD: Salidas semanales",
        ],
        recommends: {
            playa: "Para los amantes del sol y el mar, estas son mis mejores opciones de itinerario:\n\n• MALDIVAS: El paraíso del relax absoluto.\n• SANTORINI (Grecia): Atardeceres de postal y playas únicas.\n• CANCÚN (México): Diversión y descanso todo incluido.\n\n¿Le gustaría que busquemos disponibilidad en alguno de estos destinos? 🏖️",
            aventura: "Si busca adrenalina y experiencias únicas, le sugiero estos destinos de aventura:\n\n• PATAGONIA (Argentina/Chile): Trekking entre glaciares milenarios.\n• BALI (Indonesia): Exploración de selvas y volcanes sagrados.\n• QUEENSTOWN (Nueva Zelanda): La capital mundial de los deportes extremos.\n\n¿Cuál de estos despierta su espíritu aventurero? 🏔️⚡",
            relajacion: "Para desconectar del mundo y renovar energías, estos destinos son ideales:\n\n• SUIZA: Spas de lujo con vista a los Alpes.\n• KIOTO (Japón): Meditación y paz en templos tradicionales.\n• RIVIERA MAYA: Cenotes sagrados y centros de bienestar holístico.\n\n¿Desea que planifiquemos un itinerario de descanso total? ✨🧘"
        },
        quotes: {
            missing: "Para procesar su cotización con precisión, por favor proporcione los datos faltantes:\n1. Ciudad de origen\n2. Destino\n3. Fecha de salida y regreso\n4. Número de pasajeros",
            generated: (origin, dest) => `COTIZACIÓN GENERADA - INFINITY AIR\n\n• ITINERARIO: ${origin} - ${dest}\n• TARIFA: Clase Económica (Flex)\n• SALIDA: 08:30 AM | LLEGADA: 04:45 PM\n• ESCALAS: 1 escala técnica\n• PRECIO ESTIMADO: $1.285.000 COP por pasajero\n\n¿Desea proceder con la reserva o prefiere consultar la tarifa en Clase Ejecutiva?`
        },
        luggage: "POLÍTICAS DE EQUIPAJE:\n\n- EQUIPAJE DE CABINA: Permitido 1 pieza de hasta 10kg que cumpla dimensiones reglamentarias.\n- EQUIPAJE FACTURADO: Incluido 1 maleta de hasta 23kg para tarifas Light/Flex en bodega.\n\nEl exceso de equipaje facturado conlleva cargos adicionales según la tarifa.",
        changes: "CONDICIONES DE CAMBIOS Y CANCELACIONES:\n\n• CLASE ECONÓMICA: Permite cambios con penalidad según disponibilidad y diferencia de tarifa.\n• CLASE EJECUTIVA: Mayor flexibilidad, cambios sin cargo administrativo (aplica diferencia de tarifa).\n• CANCELACIONES: Sujetas a las condiciones de reembolso de la tarifa adquirida."
    };

    const getRandom = (arr) => Array.isArray(arr) ? arr[Math.floor(Math.random() * arr.length)] : arr;

    const handleAuraResponse = (userText) => {
        const text = userText.toLowerCase().trim();
        conversationContext.interactionCount++;
        let response = "";

        // Reglas de Calidad y Estructura
        if (text.includes('hola') || text.includes('buenos')) {
            response = getRandom(auraBrains.greetings);
        }
        else if (text.includes('cotizar') || text.includes('vuelo') || text.includes('precio') || text.includes('cuanto cuesta')) {
            // Detección simple de datos para cotización
            const hasOrigin = text.includes('desde') || text.includes(' de ');
            const hasDest = text.includes(' a ') || text.includes('destino') || text.includes(' para ');

            if (hasOrigin && hasDest) {
                // Simulamos extracción de datos para la estructura requerida
                response = auraBrains.quotes.generated("Su Origen", "Su Destino");
            } else {
                response = auraBrains.quotes.missing;
                conversationContext.lastTopic = 'quotes';
            }
        }
        else if (text.includes('oferta') || text.includes('promocion') || text.includes('descuento')) {
            response = getRandom(auraBrains.offers);
        }
        else if (text.includes('donde ir') || text.includes('destino') || text.includes('recomienda') || text.includes('playa') || text.includes('aventura') || text.includes('relajacion')) {
            if (text.includes('playa')) response = auraBrains.recommends.playa;
            else if (text.includes('aventura')) response = auraBrains.recommends.aventura;
            else if (text.includes('relajacion') || text.includes('relax') || text.includes('descanso')) response = auraBrains.recommends.relajacion;
            else if (text.includes('ciudad')) response = "Para una experiencia cosmopolita, le sugiero Tokyo, París o New York. 🗼";
            else response = "Puedo sugerirle itinerarios excepcionales según su preferencia:\n- Destinos de Playa 🏖️\n- Destinos de Aventura 🏔️\n- Destinos de Relajación ✨\n\n¿Cuál prefiere para su próximo viaje?";
        }
        else if (text.includes('equipaje') || text.includes('maleta')) {
            response = auraBrains.luggage;
        }
        else if (text.includes('cambio') || text.includes('cancelar') || text.includes('reembolso')) {
            response = auraBrains.changes;
        }
        else if (text.includes('gracias')) {
            response = "Gracias por preferir Infinity Air. Su satisfacción con nuestro servicio de asesoría es prioritaria. ¿Desea información adicional sobre itinerarios o escalas?";
        }
        else if (text.includes('chao') || text.includes('bye') || text.includes('adios') || text.includes('hasta luego')) {
            response = "Ha sido un verdadero honor asistirle en la planeación de su viaje. 😊 En Infinity Air quedamos a su entera disposición para cuando decida emprender su próxima aventura. ¡Que tenga un excelente día y esperamos verle pronto a bordo! ✈️✨";
        }
        else {
            response = "Para brindarle información clara y directa, por favor detalle su requerimiento: ¿Cotización de vuelos, políticas de equipaje o consulta de promociones vigentes?";
        }

        setTimeout(() => {
            addMessage(response, 'aura');
            lucide.createIcons();
        }, 800);
    };

    const sendMessage = () => {
        const text = auraInput.value.trim();
        if (text) {
            addMessage(text, 'user');
            auraInput.value = '';
            handleAuraResponse(text);
        }
    };

    auraSend.addEventListener('click', sendMessage);
    auraInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
});
