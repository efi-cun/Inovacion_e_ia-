/* ========================================
   Módulo 5: Peligros, Autocuidado y Equipos
   ======================================== */
const Modulo5 = {
    id: 5,
    titulo: 'Peligros, Autocuidado y Equipos',
    subtitulo: '7 tipos de peligros y prevención',
    tiempo: 15,
    secciones: [
        {
            id: 'clasificacion',
            titulo: '7 Tipos de Peligros',
            contenido: () => {
                const peligros = [
                    {
                        icono: '🦠',
                        titulo: 'Biológico',
                        resumen: 'Virus, bacterias',
                        categoria: 'Biológico',
                        ejemplo: 'Virus, bacterias',
                        consecuencia: 'Enfermedades respiratorias o tópicas'
                    },
                    {
                        icono: '🔊',
                        titulo: 'Físico',
                        resumen: 'Ruido, temperatura',
                        categoria: 'Físico',
                        ejemplo: 'Ruido de maquinaria',
                        consecuencia: 'Hipoacusia'
                    },
                    {
                        icono: '🧪',
                        titulo: 'Químico',
                        resumen: 'Vapores, polvos',
                        categoria: 'Químico',
                        ejemplo: 'Inhalación de vapores tóxicos',
                        consecuencia: 'Intoxicación o quemaduras'
                    },
                    {
                        icono: '🧠',
                        titulo: 'Psicosocial',
                        resumen: 'Carga mental',
                        categoria: 'Psicosocial',
                        ejemplo: 'Carga mental / Jornada Laboral',
                        consecuencia: 'Estrés / Ansiedad'
                    },
                    {
                        icono: '💪',
                        titulo: 'Biomecánico',
                        resumen: 'Posturas, cargas',
                        categoria: 'Biomecánico',
                        ejemplo: 'Levantamiento de cargas desproporcionadas',
                        consecuencia: 'Lumbalgia o hernias'
                    },
                    {
                        icono: '⚡',
                        titulo: 'Seguridad',
                        resumen: 'Eléctrico, mecánico',
                        categoria: 'Condiciones de seguridad',
                        ejemplo: 'Cables eléctricos expuestos',
                        consecuencia: 'Electrocución'
                    },
                    {
                        icono: '🌊',
                        titulo: 'Natural',
                        resumen: 'Sismos, inundaciones',
                        categoria: 'Fenómenos naturales',
                        ejemplo: 'Sismos / Inundaciones / Deslizamientos',
                        consecuencia: 'Atrapamiento / Ahogamiento / Sepultamiento'
                    }
                ];

                const cardsHtml = peligros.map(p => `
                    <div class="flip-card stat-flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front">
                                <div class="icon-stat-icon">${p.icono}</div>
                                <div class="icon-stat-value">${p.titulo}</div>
                                <div class="icon-stat-label">${p.resumen}</div>
                                <span class="flip-hint">Toca para ver respaldo</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>${p.icono} ${p.categoria}</h4>
                                <div class="stat-back-item">
                                    <span class="stat-back-label">Ejemplo de Peligro</span>
                                    <span class="stat-back-value">${p.ejemplo}</span>
                                </div>
                                <div class="stat-back-item">
                                    <span class="stat-back-label">Posible Consecuencia</span>
                                    <span class="stat-back-value">${p.consecuencia}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('');

                return `
                <div class="section-title">🔬 Clasificación de Peligros</div>
                <p class="section-subtitle">Conoce los 7 tipos de peligros que puedes encontrar en tu entorno laboral</p>

                <div class="video-container">
                    <video controls preload="metadata" style="position:absolute;top:0;left:0;width:100%;height:100%">
                        <source src="assets/video/7pilares.mp4" type="video/mp4">
                        Tu navegador no soporta video HTML5.
                    </video>
                </div>
                <p class="video-caption">📹 7 Pilares — Clasificación de Peligros</p>

                <div class="mind-map-container">
                    <div class="mind-map-title">🧠 Mapa Mental — 7 Tipos de Peligros</div>
                    <svg viewBox="0 0 660 420" class="mind-map-svg" xmlns="http://www.w3.org/2000/svg">
                        <!-- Lines from center -->
                        <line class="mm-line" x1="330" y1="210" x2="110" y2="60" stroke="#27AE60" stroke-width="2"/>
                        <line class="mm-line" x1="330" y1="210" x2="330" y2="40" stroke="#F39C12" stroke-width="2"/>
                        <line class="mm-line" x1="330" y1="210" x2="550" y2="60" stroke="#E74C3C" stroke-width="2"/>
                        <line class="mm-line" x1="330" y1="210" x2="60" y2="210" stroke="#8E44AD" stroke-width="2"/>
                        <line class="mm-line" x1="330" y1="210" x2="600" y2="210" stroke="#2E86AB" stroke-width="2"/>
                        <line class="mm-line" x1="330" y1="210" x2="110" y2="360" stroke="#1B3A5C" stroke-width="2"/>
                        <line class="mm-line" x1="330" y1="210" x2="550" y2="360" stroke="#5D6D7E" stroke-width="2"/>
                        <!-- Center node -->
                        <g class="mm-node">
                            <circle cx="330" cy="210" r="45" fill="#1B3A5C" stroke="#F18F01" stroke-width="3"/>
                            <text x="330" y="205" text-anchor="middle" fill="white" font-size="11" font-weight="bold" font-family="Poppins">7 TIPOS</text>
                            <text x="330" y="222" text-anchor="middle" fill="white" font-size="10" font-family="Inter">de Peligros</text>
                        </g>
                        <!-- Branch nodes -->
                        <g class="mm-node" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🦠" data-title="Peligro Biológico" data-info="Este peligro incluye la exposición a virus, bacterias, hongos, parásitos o picaduras que pueden desencadenar desde alergias hasta enfermedades graves (como el COVID-19). Es común en áreas de alto tráfico humano, atención al público o baños. Prevención clave: lavado constante de manos, ventilación natural, uso adecuado de tapabocas en caso de síntomas y esquemas de vacunación al día.">
                            <rect x="30" y="35" width="160" height="50" rx="10" fill="#27AE60" stroke="#1E8449" stroke-width="2"/>
                            <text x="110" y="58" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">🦠 Biológico</text>
                            <text x="110" y="74" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="8" font-family="Inter">Virus, bacterias</text>
                        </g>
                        <g class="mm-node" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🔊" data-title="Peligro Físico" data-info="Comprende energías ambientales agresivas para el cuerpo: ruido constante que causa pérdida auditiva, vibraciones, mala iluminación (que genera fatiga visual), o temperaturas extremas (calor sofocante o frío). Prevención: ajustar el brillo del monitor, solicitar mantenimiento de luminarias parpadeantes, reportar aires acondicionados defectuosos y hacer pausas visuales cada hora.">
                            <rect x="250" y="15" width="160" height="50" rx="10" fill="#F39C12" stroke="#E67E22" stroke-width="2"/>
                            <text x="330" y="38" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">🔊 Físico</text>
                            <text x="330" y="54" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="8" font-family="Inter">Ruido, vibración</text>
                        </g>
                        <g class="mm-node" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🧪" data-title="Peligro Químico" data-info="Asociado al manejo o inhalación involuntaria de sustancias tóxicas, vapores, gases o productos de limpieza fuertes. Puede causar alergias respiratorias, dermatitis o quemaduras. Prevención: No mezclar productos de aseo al azar, mantener áreas ventiladas, almacenar sustancias en recipientes rotulados y conocer la ficha de seguridad de lo que se manipula.">
                            <rect x="470" y="35" width="160" height="50" rx="10" fill="#E74C3C" stroke="#C0392B" stroke-width="2"/>
                            <text x="550" y="58" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">🧪 Químico</text>
                            <text x="550" y="74" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="8" font-family="Inter">Vapores tóxicos</text>
                        </g>
                        <g class="mm-node" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🧠" data-title="Peligro Psicosocial" data-info="Es todo aquello que afecta la salud mental y emocional: exceso de carga laboral, jornadas demasiado largas sin descansos, estrés, acoso laboral o mala comunicación en el equipo. Prevención: Organizar las tareas por prioridad, mantener comunicación asertiva, respetar los horarios de desconexión y utilizar los canales de bienestar y Comité de Convivencia ante cualquier caso de acoso.">
                            <rect x="0" y="185" width="120" height="50" rx="10" fill="#8E44AD" stroke="#6C3483" stroke-width="2"/>
                            <text x="60" y="208" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">🧠 Psicosocial</text>
                            <text x="60" y="224" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="8" font-family="Inter">Carga mental</text>
                        </g>
                        <g class="mm-node" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="💪" data-title="Peligro Biomecánico" data-info="Se refiere a las posturas inadecuadas prolongadas, movimientos repetitivos (como el uso del mouse) y el manejo manual de cargas pesadas. Pueden generar lesiones crónicas en la columna, cuello o manos. Prevención: ajustar correctamente la silla y pantalla (ergonomía), evitar cargar peso con la espalda doblada y, fundamentalmente, realizar Pausas Activas.">
                            <rect x="540" y="185" width="120" height="50" rx="10" fill="#2E86AB" stroke="#1B6E94" stroke-width="2"/>
                            <text x="600" y="208" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">💪 Biomecánico</text>
                            <text x="600" y="224" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="8" font-family="Inter">Posturas, cargas</text>
                        </g>
                        <g class="mm-node" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="⚡" data-title="Condiciones de Seguridad" data-info="Engloba los peligros de accidentes inmediatos: fallas eléctricas, partes mecánicas de equipos sin guardas, riesgo de incendio o estructuras en mal estado (techos, escaleras). Prevención: no sobrecargar enchufes, reportar de inmediato cualquier chispa, no correr en pasillos y usar el pasamanos al bajar escaleras.">
                            <rect x="30" y="335" width="160" height="50" rx="10" fill="#1B3A5C" stroke="#0D2137" stroke-width="2"/>
                            <text x="110" y="358" text-anchor="middle" fill="white" font-size="10" font-weight="600" font-family="Inter">⚡ Condiciones</text>
                            <text x="110" y="374" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="8" font-family="Inter">de seguridad</text>
                        </g>
                        <g class="mm-node" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🌊" data-title="Fenómenos Naturales" data-info="Eventos incontrolables producidos por la naturaleza: sismos, terremotos, tormentas severas, vendavales o inundaciones. Prevención: Conocer el plan de emergencias de la sede, identificar el punto de encuentro y las rutas de evacuación, y mantener la calma durante el evento.">
                            <rect x="470" y="335" width="160" height="50" rx="10" fill="#5D6D7E" stroke="#34495E" stroke-width="2"/>
                            <text x="550" y="358" text-anchor="middle" fill="white" font-size="10" font-weight="600" font-family="Inter">🌊 Fenómenos</text>
                            <text x="550" y="374" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="8" font-family="Inter">naturales</text>
                        </g>
                    </svg>
                </div>

                <div class="icon-stats-flip">
                    ${cardsHtml}
                </div>
            `;
            }
        },
        {
            id: 'peligros-detalle',
            titulo: 'Peligros en Detalle',
            contenido: () => `
                <div class="section-title">🔍 Peligros en Detalle</div>
                <p class="section-subtitle">Toca cada tarjeta para conocer más sobre cada tipo de peligro</p>

                <div class="flip-cards-grid">
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #27AE60, #1E8449)">
                                <span class="flip-icon">🦠</span>
                                <h4>Biológico</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Peligro Biológico</h4>
                                <p>Virus, bacterias, hongos y otros microorganismos. Pueden causar enfermedades respiratorias o tópicas. Usa EPP y sigue protocolos de higiene.</p>
                            </div>
                        </div>
                    </div>
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #F39C12, #E67E22)">
                                <span class="flip-icon">🔊</span>
                                <h4>Físico</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Peligro Físico</h4>
                                <p>Ruido, vibraciones, temperatura extrema, radiación. Pueden causar hipoacusia, estrés térmico. Usa protección auditiva y limita la exposición.</p>
                            </div>
                        </div>
                    </div>
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #E74C3C, #C0392B)">
                                <span class="flip-icon">🧪</span>
                                <h4>Químico</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Peligro Químico</h4>
                                <p>Vapores tóxicos, gases, polvos, líquidos corrosivos. Pueden causar intoxicación, quemaduras. Ventila áreas y usa EPP adecuado.</p>
                            </div>
                        </div>
                    </div>
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #8E44AD, #6C3483)">
                                <span class="flip-icon">🧠</span>
                                <h4>Psicosocial</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Peligro Psicosocial</h4>
                                <p>Carga mental excesiva, jornada extendida, acoso. Pueden causar estrés, ansiedad, depresión. Busca apoyo en los comités.</p>
                            </div>
                        </div>
                    </div>
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #2E86AB, #1B6E94)">
                                <span class="flip-icon">💪</span>
                                <h4>Biomecánico</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Peligro Biomecánico</h4>
                                <p>Levantamiento de cargas, posturas forzadas, movimientos repetitivos. Pueden causar lumbalgia, hernias. Usa elementos ergonómicos y pausas activas.</p>
                            </div>
                        </div>
                    </div>
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #1B3A5C, #0D2137)">
                                <span class="flip-icon">⚡</span>
                                <h4>Condiciones de Seguridad</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Condiciones de Seguridad</h4>
                                <p>Cables eléctricos expuestos, máquinas sin guardas, pisos resbaladizos. Pueden causar electrocución, atrapamiento. Reporta de inmediato.</p>
                            </div>
                        </div>
                    </div>
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #5D6D7E, #34495E)">
                                <span class="flip-icon">🌊</span>
                                <h4>Fenómenos Naturales</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Fenómenos Naturales</h4>
                                <p>Sismos, inundaciones, deslizamientos. Pueden causar atrapamiento, ahogamiento. Sigue las rutas de evacuación y el plan de emergencias.</p>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 'autocuidado',
            titulo: 'Autocuidado y Equipos',
            contenido: () => `
                <div class="section-title">🤲 Autocuidado y Manejo de Equipos</div>
                <p class="section-subtitle">Acciones que protegen tu integridad y la de tus compañeros</p>

                <div class="info-box success">
                    <span class="info-box-icon">🏋️</span>
                    <div class="info-box-content">
                        <strong>¡Haz pausas activas!</strong> A continuación puedes seguir una rutina de ejercicios de 5 minutos.
                    </div>
                </div>

                <div class="accordion">
                    <div class="accordion-header" onclick="this.parentElement.classList.toggle('open')">
                        <span>🏋️ Autocuidado</span>
                        <span class="accordion-arrow">▼</span>
                    </div>
                    <div class="accordion-body">
                        <p>Son aquellas acciones que realizamos en pro de conservar nuestra integridad por <strong>instinto de conservación y acción voluntaria</strong>. Incluye el uso correcto de EPP, seguir protocolos y cuidar de nosotros mismos.</p>
                    </div>
                </div>

                <div class="accordion">
                    <div class="accordion-header" onclick="this.parentElement.classList.toggle('open')">
                        <span>⏸️ Pausas Activas</span>
                        <span class="accordion-arrow">▼</span>
                    </div>
                    <div class="accordion-body">
                        <p>Periodos de <strong>recuperación</strong> que siguen a los periodos de tensión de carácter fisiológico y psicológico generados por el trabajo. Realiza ejercicios de estiramiento, respiración y relajación visual cada 45-60 minutos.</p>
                    </div>
                </div>

                <div class="accordion">
                    <div class="accordion-header" onclick="this.parentElement.classList.toggle('open')">
                        <span>🧹 Orden y Aseo</span>
                        <span class="accordion-arrow">▼</span>
                    </div>
                    <div class="accordion-body">
                        <p>Son factores de gran importancia para la salud, la seguridad y en general para la eficiencia del sistema productivo. Un espacio ordenado reduce riesgos de accidentes.</p>
                    </div>
                </div>

                <div class="accordion">
                    <div class="accordion-header" onclick="this.parentElement.classList.toggle('open')">
                        <span>🔧 Manejo Seguro de Equipos y Herramientas</span>
                        <span class="accordion-arrow">▼</span>
                    </div>
                    <div class="accordion-body">
                        <ul style="list-style:none;padding:0">
                            <li style="padding:0.3rem 0">✅ Revise que los equipos y herramientas se encuentren en buenas condiciones</li>
                            <li style="padding:0.3rem 0">✅ Use la herramienta de forma adecuada y para la tarea para la cual fue elaborada</li>
                            <li style="padding:0.3rem 0">❌ Nunca ejecute labores en máquinas en mantenimiento</li>
                            <li style="padding:0.3rem 0">❌ No encienda máquinas ni equipos sin orden, puede generar accidentes</li>
                            <li style="padding:0.3rem 0">✅ Realice labores solo para las cuales fue contratado</li>
                        </ul>
                    </div>
                </div>

                <div class="takeaway-box">
                    <h4>📌 Lo que debes recordar</h4>
                    <ul>
                        <li>7 tipos de peligros: Biológico, Físico, Químico, Psicosocial, Biomecánico, Seguridad, Natural</li>
                        <li>Autocuidado = acción voluntaria por tu integridad</li>
                        <li>Haz pausas activas cada 45-60 minutos</li>
                        <li>Mantén tu espacio ordenado y limpio</li>
                        <li>Usa equipos y herramientas correctamente</li>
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
                    <p>Responde 5 preguntas sobre Peligros, Autocuidado y Equipos. Necesitas un 80% para aprobar.</p>
                    <button class="btn btn-accent" onclick="App.startQuiz(5)">Comenzar Evaluación</button>
                </div>
            `
        }
    ]
};
