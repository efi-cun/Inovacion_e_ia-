/* ========================================
   Módulo 2: Planes de Emergencia y Brigada
   ======================================== */
const Modulo2 = {
    id: 2,
    titulo: 'Planes de Emergencia',
    subtitulo: 'Brigada y rutas de evacuación',
    tiempo: 10,
    secciones: [
        {
            id: 'intro',
            titulo: 'Planes de Emergencia',
            contenido: () => `
                <div class="section-title">🚨 Planes de Emergencia</div>
                <p class="section-subtitle">Cada sede cuenta con un plan de emergencias con estrategias de respuesta oportunas</p>

                <div class="video-container">
                    <video controls preload="metadata" style="position:absolute;top:0;left:0;width:100%;height:100%">
                        <source src="assets/video/Accion_diaria.mp4" type="video/mp4">
                        Tu navegador no soporta video HTML5.
                    </video>
                </div>
                <p class="video-caption">📹 Acciones diarias tu impacto importa</p>

                <div class="concept-map-container">
                    <div class="concept-map-title">🗺️ Mapa Conceptual — Plan de Emergencia</div>
                    <svg viewBox="0 0 660 280" class="concept-map-svg" xmlns="http://www.w3.org/2000/svg">
                        <line class="cm-connector" x1="330" y1="50" x2="110" y2="130" stroke="#E74C3C" stroke-width="2"/>
                        <line class="cm-connector" x1="330" y1="50" x2="330" y2="130" stroke="#F18F01" stroke-width="2"/>
                        <line class="cm-connector" x1="330" y1="50" x2="550" y2="130" stroke="#2E86AB" stroke-width="2"/>
                        <line class="cm-connector" x1="110" y1="180" x2="110" y2="235" stroke="#E74C3C" stroke-width="1.5"/>
                        <line class="cm-connector" x1="330" y1="180" x2="330" y2="235" stroke="#F18F01" stroke-width="1.5"/>
                        <line class="cm-connector" x1="550" y1="180" x2="550" y2="235" stroke="#2E86AB" stroke-width="1.5"/>
                        <text class="cm-label" x="200" y="85" text-anchor="middle" fill="#7F8C8D">incluye</text>
                        <text class="cm-label" x="330" y="95" text-anchor="middle" fill="#7F8C8D">organiza</text>
                        <text class="cm-label" x="460" y="85" text-anchor="middle" fill="#7F8C8D">define</text>
                        <g class="cm-box">
                            <rect x="245" y="15" width="170" height="50" rx="8" fill="#1B3A5C" stroke="#E74C3C" stroke-width="2"/>
                            <text x="330" y="45" text-anchor="middle" fill="white" font-size="12" font-weight="bold" font-family="Poppins">🚨 Plan de Emergencia</text>
                        </g>
                        <g class="cm-box" data-icon="👨‍🚒" data-title="Brigada" data-info="La brigada recibe formación constante en primeros auxilios, combate de incendios y evacuación. Está dotada con equipos necesarios para la respuesta.">
                            <rect x="30" y="130" width="160" height="50" rx="8" fill="#E74C3C" stroke="#C0392B" stroke-width="2"/>
                            <text x="110" y="160" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">👨‍🚒 Brigada</text>
                        </g>
                        <g class="cm-box" data-icon="🗺️" data-title="Rutas de Evacuación" data-info="Cada sede tiene rutas de evacuación señalizadas. Familiarízate con la ruta de tu sede. En emergencia, sigue las señales y nunca improvises caminos.">
                            <rect x="250" y="130" width="160" height="50" rx="8" fill="#F18F01" stroke="#E67E22" stroke-width="2"/>
                            <text x="330" y="160" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">🗺️ Rutas de evacuación</text>
                        </g>
                        <g class="cm-box" data-icon="📍" data-title="Punto de Reunión" data-info="Es la zona segura designada a la que deben dirigirse todos los colaboradores tras una evacuación. Permite verificar que todos están a salvo y coordinar acciones.">
                            <rect x="470" y="130" width="160" height="50" rx="8" fill="#2E86AB" stroke="#1B6E94" stroke-width="2"/>
                            <text x="550" y="160" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">📍 Punto de reunión</text>
                        </g>
                        <g class="cm-box" data-icon="👨‍🚒" data-title="Brigada Capacitada" data-info="La brigada recibe formación constante en primeros auxilios, combate de incendios y evacuación. Está dotada con equipos necesarios para la respuesta.">
                            <rect x="20" y="235" width="180" height="35" rx="6" fill="white" stroke="#E74C3C" stroke-width="1.5"/>
                            <text x="110" y="257" text-anchor="middle" fill="#2C3E50" font-size="10" font-family="Inter">Capacitada y dotada</text>
                        </g>
                        <g class="cm-box" data-icon="🚪" data-title="Señalización por Sede" data-info="Las rutas de evacuación están señalizadas con flechas, luces de emergencia y señales fotoluminiscentes. Conócelas antes de una emergencia.">
                            <rect x="240" y="235" width="180" height="35" rx="6" fill="white" stroke="#F18F01" stroke-width="1.5"/>
                            <text x="330" y="257" text-anchor="middle" fill="#2C3E50" font-size="10" font-family="Inter">Señalizadas por sede</text>
                        </g>
                        <g class="cm-box" data-icon="🛡️" data-title="Zona Segura" data-info="El punto de reunión es una zona abierta, lejos de estructuras y peligros. Nunca regreses al edificio hasta que la brigada lo autorice.">
                            <rect x="460" y="235" width="180" height="35" rx="6" fill="white" stroke="#2E86AB" stroke-width="1.5"/>
                            <text x="550" y="257" text-anchor="middle" fill="#2C3E50" font-size="10" font-family="Inter">Zona segura designada</text>
                        </g>
                    </svg>
                </div>

                <div class="icon-stats">
                    <div class="icon-stat" style="animation-delay:0.1s">
                        <div class="icon-stat-icon">👨‍🚒</div>
                        <div class="icon-stat-value">Brigada</div>
                        <div class="icon-stat-label">Grupo capacitado</div>
                    </div>
                    <div class="icon-stat" style="animation-delay:0.2s">
                        <div class="icon-stat-icon">🗺️</div>
                        <div class="icon-stat-value">Rutas</div>
                        <div class="icon-stat-label">Evacuación señalizada</div>
                    </div>
                    <div class="icon-stat" style="animation-delay:0.3s">
                        <div class="icon-stat-icon">📍</div>
                        <div class="icon-stat-value">Punto</div>
                        <div class="icon-stat-label">Reunión seguro</div>
                    </div>
                </div>

                <div class="concept-card danger">
                    <h4>⚠️ Información Clave</h4>
                    <p>Cada sede de la CUN cuenta con un <strong>plan de emergencias</strong> propio, diseñado con estrategias de respuesta oportunas para atender de manera inmediata cualquier eventualidad.</p>
                </div>

                <div class="info-box danger">
                    <span class="info-box-icon">🔴</span>
                    <div class="info-box-content">
                        <strong>Regla de oro:</strong> Nunca improvises rutas. Sigue siempre las instrucciones de la brigada y el plan de tu sede.
                    </div>
                </div>
            `
        },
        {
            id: 'brigada',
            titulo: 'Brigada de Emergencias',
            contenido: () => `
                <div class="section-title">👨‍🚒 Brigada de Emergencias</div>
                <p class="section-subtitle">El grupo interno capacitado para prevenir y reaccionar ante situaciones de riesgo</p>

                <div class="concept-card">
                    <h4>📋 ¿Qué es la Brigada?</h4>
                    <p>Es el grupo de trabajadores <strong>organizados, capacitados y dotados</strong> para prevenir, controlar y reaccionar ante situaciones de riesgo o desastre dentro de la empresa.</p>
                </div>

                <div class="timeline">
                    <div class="timeline-item" style="animation-delay:0.1s">
                        <h4>🛡️ Garantizar un entorno seguro</h4>
                        <p>Vigilar que las condiciones del entorno laboral sean seguras para todos.</p>
                    </div>
                    <div class="timeline-item" style="animation-delay:0.2s">
                        <h4>📚 Capacitarnos en prevención</h4>
                        <p>Mantener formación continua en prevención de riesgos y respuesta a emergencias.</p>
                    </div>
                    <div class="timeline-item" style="animation-delay:0.3s">
                        <h4>🤲 Promover el autocuidado</h4>
                        <p>Incentivar en cada colaborador la responsabilidad sobre su propia seguridad.</p>
                    </div>
                    <div class="timeline-item" style="animation-delay:0.4s">
                        <h4>🚨 Responder ante emergencias</h4>
                        <p>Actuar de forma coordinada y eficiente ante cualquier situación de emergencia.</p>
                    </div>
                    <div class="timeline-item" style="animation-delay:0.5s">
                        <h4>🔄 Evaluar y ajustar constantemente</h4>
                        <p>Revisar y mejorar las habilidades y protocolos de respuesta continuamente.</p>
                    </div>
                </div>
            `
        },
        {
            id: 'rutas',
            titulo: 'Rutas de Evacuación',
            contenido: () => `
                <div class="section-title">🗺️ Rutas de Evacuación</div>
                <p class="section-subtitle">Conoce las rutas de evacuación de tu sede y sigue siempre las señalizaciones</p>

                <div class="accordion">
                    <div class="accordion-header" onclick="this.parentElement.classList.toggle('open')">
                        <span>🚪 ¿Qué hacer en caso de evacuación?</span>
                        <span class="accordion-arrow">▼</span>
                    </div>
                    <div class="accordion-body">
                        <p>1. Mantén la calma y no corras.<br>
                        2. Sigue las señalizaciones de evacuación.<br>
                        3. Dirígete al punto de reunión indicado.<br>
                        4. No regreses hasta que la brigada lo indique.<br>
                        5. Reporta cualquier persona que no haya podido evacuar.</p>
                    </div>
                </div>

                <div class="accordion">
                    <div class="accordion-header" onclick="this.parentElement.classList.toggle('open')">
                        <span>🔥 ¿Qué hacer en caso de incendio?</span>
                        <span class="accordion-arrow">▼</span>
                    </div>
                    <div class="accordion-body">
                        <p>1. Activa la alarma de incendio.<br>
                        2. Evacúa por la ruta más cercana y segura.<br>
                        3. No uses los ascensores.<br>
                        4. Si hay humo, desplázate agachado.<br>
                        5. Cierra las puertas detrás de ti sin asegurarlas.<br>
                        6. Dirígete al punto de reunión.</p>
                    </div>
                </div>

                <div class="accordion">
                    <div class="accordion-header" onclick="this.parentElement.classList.toggle('open')">
                        <span>🌍 ¿Qué hacer en caso de sismo?</span>
                        <span class="accordion-arrow">▼</span>
                    </div>
                    <div class="accordion-body">
                        <p>1. Mantén la calma, no salgas corriendo.<br>
                        2. Ubícate bajo una estructura firme (mesa, escritorio).<br>
                        3. Aléjate de ventanas y objetos que puedan caer.<br>
                        4. Una vez pase el sismo, evacúa por las rutas señaladas.<br>
                        5. Sigue las instrucciones de la brigada.</p>
                    </div>
                </div>

                <div class="info-box warning">
                    <span class="info-box-icon">💡</span>
                    <div class="info-box-content">
                        <strong>Tip:</strong> Familiarízate con las rutas de evacuación de tu sede. En un momento de emergencia, el conocimiento previo marca la diferencia.
                    </div>
                </div>

                <div class="takeaway-box">
                    <h4>📌 Lo que debes recordar</h4>
                    <ul>
                        <li>Cada sede tiene su propio plan de emergencias</li>
                        <li>La brigada está capacitada para prevenir y reaccionar</li>
                        <li>Sigue siempre las señalizaciones de evacuación</li>
                        <li>Nunca uses ascensores en caso de incendio o sismo</li>
                    </ul>
                </div>
            `
        },
        {
            id: 'quiz',
            titulo: 'Evaluación',
            contenido: () => `
                <div class="quiz-start-section">
                    <div class="anim-bounce" style="font-size:3rem;margin-bottom:1rem">📝</div>
                    <h3>¡Es hora de la evaluación!</h3>
                    <p>Responde 3 preguntas sobre Planes de Emergencia. Necesitas un 80% para aprobar.</p>
                    <button class="btn btn-accent" onclick="App.startQuiz(2)">Comenzar Evaluación</button>
                </div>
            `
        }
    ]
};
