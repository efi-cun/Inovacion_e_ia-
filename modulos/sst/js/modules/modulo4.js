/* ========================================
   Módulo 4: Actos y Condiciones Inseguras, Peligro y Riesgo
   ======================================== */
const Modulo4 = {
    id: 4,
    titulo: 'Actos y Condiciones Inseguras',
    subtitulo: 'Peligro y Riesgo',
    tiempo: 15,
    secciones: [
        {
            id: 'actos-condiciones',
            titulo: 'Acto Inseguro vs Condición Insegura',
            contenido: () => `
                <div class="section-title">⚠️ Acto Inseguro vs Condición Insegura</div>
                <p class="section-subtitle">Aprende a diferenciar entre el comportamiento del trabajador y las circunstancias del entorno</p>

                <div class="concept-map-container">
                    <div class="concept-map-title">🗺️ Mapa Conceptual — Acto vs Condición Insegura</div>
                    <svg viewBox="0 0 660 300" class="concept-map-svg" xmlns="http://www.w3.org/2000/svg">
                        <line class="cm-connector" x1="330" y1="50" x2="130" y2="140" stroke="#E74C3C" stroke-width="2"/>
                        <line class="cm-connector" x1="330" y1="50" x2="530" y2="140" stroke="#F18F01" stroke-width="2"/>
                        <line class="cm-connector" x1="130" y1="190" x2="80" y2="255" stroke="#E74C3C" stroke-width="1.5"/>
                        <line class="cm-connector" x1="130" y1="190" x2="190" y2="255" stroke="#E74C3C" stroke-width="1.5"/>
                        <line class="cm-connector" x1="530" y1="190" x2="470" y2="255" stroke="#F18F01" stroke-width="1.5"/>
                        <line class="cm-connector" x1="530" y1="190" x2="590" y2="255" stroke="#F18F01" stroke-width="1.5"/>
                        <text class="cm-label" x="210" y="90" text-anchor="middle" fill="#7F8C8D">comportamiento</text>
                        <text class="cm-label" x="455" y="90" text-anchor="middle" fill="#7F8C8D">circunstancia</text>
                        <g class="cm-box">
                            <rect x="230" y="15" width="200" height="50" rx="8" fill="#1B3A5C" stroke="#F18F01" stroke-width="2"/>
                            <text x="330" y="45" text-anchor="middle" fill="white" font-size="12" font-weight="bold" font-family="Poppins">⚠️ Causas de Accidentes</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🚶" data-title="Acto Inseguro" data-info="Es cualquier acción, omisión o comportamiento directo del trabajador que lo expone a un riesgo de accidente. La mayoría de los accidentes laborales son causados por actos inseguros, como el exceso de confianza, la prisa, no usar el Equipo de Protección Personal (EPP), desobedecer protocolos o manipular maquinaria sin estar capacitado.">
                            <rect x="45" y="140" width="170" height="50" rx="8" fill="#E74C3C" stroke="#C0392B" stroke-width="2"/>
                            <text x="130" y="170" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">🚶 Acto Inseguro</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🏢" data-title="Condición Insegura" data-info="Es cualquier circunstancia física, mecánica o ambiental en el lugar de trabajo que representa un peligro y podría causar un accidente. El trabajador no la genera directamente, pero el entorno falla. Ejemplos: iluminación deficiente, pisos mojados sin señalizar, cables pelados, ruido excesivo o falta de ventilación adecuada.">
                            <rect x="445" y="140" width="170" height="50" rx="8" fill="#F18F01" stroke="#E67E22" stroke-width="2"/>
                            <text x="530" y="170" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">🏢 Condición Insegura</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🚫" data-title="No usar EPP" data-info="Ignorar el uso de los Elementos de Protección Personal (como guantes, cascos, gafas o tapabocas) es un acto inseguro crítico. El EPP no elimina el riesgo, pero es tu última línea de defensa en caso de que ocurra un evento no deseado.">
                            <rect x="10" y="255" width="140" height="35" rx="6" fill="white" stroke="#E74C3C" stroke-width="1.5"/>
                            <text x="80" y="277" text-anchor="middle" fill="#2C3E50" font-size="9.5" font-family="Inter">No usar EPP</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="📋" data-title="No seguir protocolos" data-info="Elaborar atajos, saltarse los candados de seguridad o no seguir los procedimientos establecidos (SOP) puede acelerar una tarea pero incrementa drásticamente la probabilidad de sufrir un accidente grave.">
                            <rect x="120" y="255" width="140" height="35" rx="6" fill="white" stroke="#E74C3C" stroke-width="1.5"/>
                            <text x="190" y="277" text-anchor="middle" fill="#2C3E50" font-size="9.5" font-family="Inter">No seguir protocolos</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="💧" data-title="Piso Resbaladizo" data-info="Un piso mojado, con grasa o recién encerado que carezca de señalización adecuada, es una condición insegura inminente. Debe limpiarse y delimitarse de inmediato para evitar resbalones y caídas a nivel.">
                            <rect x="400" y="255" width="140" height="35" rx="6" fill="white" stroke="#F18F01" stroke-width="1.5"/>
                            <text x="470" y="277" text-anchor="middle" fill="#2C3E50" font-size="9.5" font-family="Inter">Piso resbaladizo</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="⚡" data-title="Cables Expuestos" data-info="Instalaciones eléctricas defectuosas, tomas sobrecargadas o cables pelados son condiciones peligrosas que exponen a los colaboradores a choques eléctricos. Debes reportarlo de inmediato a sst@cun.edu.co.">
                            <rect x="520" y="255" width="140" height="35" rx="6" fill="white" stroke="#F18F01" stroke-width="1.5"/>
                            <text x="590" y="277" text-anchor="middle" fill="#2C3E50" font-size="9.5" font-family="Inter">Cables expuestos</text>
                        </g>
                    </svg>
                </div>

                <div class="comparison-card">
                    <div class="comparison-side danger-side">
                        <h4>🚶 Acto Inseguro</h4>
                        <ul>
                            <li>Acción del <strong>trabajador</strong></li>
                            <li>Comportamiento <strong>humano</strong></li>
                            <li>Ej: no usar EPP, manipular sin formación</li>
                        </ul>
                    </div>
                    <div class="comparison-divider">VS</div>
                    <div class="comparison-side accent-side">
                        <h4>🏢 Condición Insegura</h4>
                        <ul>
                            <li>Circunstancia del <strong>entorno</strong></li>
                            <li>Condición <strong>física</strong></li>
                            <li>Ej: iluminación insuficiente, piso mojado</li>
                        </ul>
                    </div>
                </div>

                <div class="tabs-container">
                    <div class="tabs-nav">
                        <button class="tab-btn active" data-tab="actos">🚶 Acto Inseguro</button>
                        <button class="tab-btn" data-tab="condiciones">🏢 Condición Insegura</button>
                    </div>
                    <div class="tab-content active" id="tab-actos">
                        <div class="concept-card danger">
                            <h4>🚶 Acto Inseguro</h4>
                            <p>Cualquier <strong>acción o comportamiento del trabajador</strong> que pueda llevar a un accidente o incidente.</p>
                            <ul>
                                <li>Manipular maquinaria sin formación adecuada</li>
                                <li>No seguir los procedimientos de seguridad</li>
                                <li>No usar los elementos ergonómicos de manera adecuada</li>
                            </ul>
                        </div>
                        <div class="info-box danger">
                            <span class="info-box-icon">📧</span>
                            <div class="info-box-content">
                                <strong>Reporta cualquier acto inseguro</strong> al correo: sst@cun.edu.co
                            </div>
                        </div>
                    </div>
                    <div class="tab-content" id="tab-condiciones">
                        <div class="concept-card accent">
                            <h4>🏢 Condición Insegura</h4>
                            <p>Cualquier <strong>circunstancia física del entorno</strong> que pueda contribuir a la ocurrencia de un accidente.</p>
                            <ul>
                                <li>Superficies de trabajo resbaladizas o desordenadas</li>
                                <li>Equipos defectuosos o mal mantenidos</li>
                                <li>Iluminación insuficiente en áreas de trabajo</li>
                            </ul>
                        </div>
                        <div class="info-box danger">
                            <span class="info-box-icon">📧</span>
                            <div class="info-box-content">
                                <strong>Reporta cualquier condición insegura</strong> al correo: sst@cun.edu.co
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 'peligro-riesgo',
            titulo: 'Peligro vs Riesgo',
            contenido: () => `
                <div class="section-title">🔍 Peligro vs Riesgo</div>
                <p class="section-subtitle">Comprender la diferencia es clave para la prevención</p>

                <div class="concept-map-container">
                    <div class="concept-map-title">🗺️ Mapa Conceptual — Peligro vs Riesgo (GTC 45)</div>
                    <svg viewBox="0 0 660 280" class="concept-map-svg" xmlns="http://www.w3.org/2000/svg">
                        <line class="cm-connector" x1="165" y1="50" x2="165" y2="120" stroke="#E74C3C" stroke-width="2"/>
                        <line class="cm-connector" x1="495" y1="50" x2="495" y2="120" stroke="#F18F01" stroke-width="2"/>
                        <line class="cm-connector" x1="165" y1="170" x2="165" y2="230" stroke="#E74C3C" stroke-width="1.5"/>
                        <line class="cm-connector" x1="495" y1="170" x2="495" y2="230" stroke="#F18F01" stroke-width="1.5"/>
                        <line class="cm-connector" x1="165" y1="170" x2="330" y2="230" stroke="#8E44AD" stroke-width="1.5" stroke-dasharray="6,4"/>
                        <line class="cm-connector" x1="495" y1="170" x2="330" y2="230" stroke="#8E44AD" stroke-width="1.5" stroke-dasharray="6,4"/>
                        <text class="cm-label" x="165" y="90" text-anchor="middle" fill="#7F8C8D">fuente de daño</text>
                        <text class="cm-label" x="495" y="90" text-anchor="middle" fill="#7F8C8D">probabilidad + severidad</text>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="⚡" data-title="Peligro" data-info="Según la Guía Técnica Colombiana (GTC 45), el PELIGRO se define como la fuente, situación o acto con el potencial intrínseco de causar daño en términos de lesión, enfermedad, daño a la propiedad o al ambiente de trabajo. Es la causa pura, el origen. El peligro siempre está allí, como la electricidad o una cuchilla afilada.">
                            <rect x="85" y="15" width="160" height="50" rx="8" fill="#E74C3C" stroke="#C0392B" stroke-width="2"/>
                            <text x="165" y="45" text-anchor="middle" fill="white" font-size="13" font-weight="bold" font-family="Poppins">⚡ PELIGRO</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="📊" data-title="Riesgo" data-info="El RIESGO es una magnitud que evaluamos. Se define como la combinación de la 'Probabilidad' de que ocurra un evento peligroso específico y la 'Severidad' de las consecuencias (lesión o enfermedad). El riesgo nace cuando una persona interactúa con el peligro. Si no hay exposición, el riesgo es nulo.">
                            <rect x="415" y="15" width="160" height="50" rx="8" fill="#F18F01" stroke="#E67E22" stroke-width="2"/>
                            <text x="495" y="45" text-anchor="middle" fill="white" font-size="13" font-weight="bold" font-family="Poppins">📊 RIESGO</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="⚡" data-title="Definición de Peligro" data-info="El peligro es intrínseco e inmutable. Por ejemplo, el ruido de una máquina troqueladora industrial es un peligro. No puedes quitarle esa característica sin apagar la máquina.">
                            <rect x="75" y="120" width="180" height="50" rx="8" fill="white" stroke="#E74C3C" stroke-width="2"/>
                            <text x="165" y="142" text-anchor="middle" fill="#2C3E50" font-size="10" font-weight="600" font-family="Inter">Fuente, situación o acto</text>
                            <text x="165" y="158" text-anchor="middle" fill="#7F8C8D" font-size="9" font-family="Inter">con potencial de daño</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="📊" data-title="Evaluación del Riesgo" data-info="Una vez identificado un peligro, usamos matrices para darle un nivel de riesgo (Bajo, Medio, Alto) basándonos en qué tan probable es que ocurra el daño y qué tan grave sería. Esto nos dice qué debemos intervenir primero.">
                            <rect x="405" y="120" width="180" height="50" rx="8" fill="white" stroke="#F18F01" stroke-width="2"/>
                            <text x="495" y="142" text-anchor="middle" fill="#2C3E50" font-size="10" font-weight="600" font-family="Inter">Probabilidad + Severidad</text>
                            <text x="495" y="158" text-anchor="middle" fill="#7F8C8D" font-size="9" font-family="Inter">de la lesión o enfermedad</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="⚡" data-title="Ejemplo de Peligro" data-info="Un piso recién trapeado, húmedo y resbaloso, es una CONDICIÓN (fuente de peligro). Existe por sí mismo, esperando que alguien lo pise.">
                            <rect x="75" y="230" width="180" height="40" rx="6" fill="#E74C3C" stroke="#C0392B" stroke-width="1.5"/>
                            <text x="165" y="254" text-anchor="middle" fill="white" font-size="10" font-family="Inter">Ej: superficie irregular</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="📊" data-title="Ejemplo de Riesgo" data-info="Caminar corriendo (probabilidad) por ese piso recién trapeado sin cuidado, generando una caída que fracture un brazo (severidad). Eso es el Riesgo materializado.">
                            <rect x="405" y="230" width="180" height="40" rx="6" fill="#F18F01" stroke="#E67E22" stroke-width="1.5"/>
                            <text x="495" y="254" text-anchor="middle" fill="white" font-size="10" font-family="Inter">Ej: caída → contusión</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🔗" data-title="Relación Peligro-Riesgo" data-info="El peligro es el 'tiburón en el mar' (existe por naturaleza). El riesgo es 'nadar junto al tiburón sangrando' (la interacción y probabilidad de ser mordido). ¡Sin exposición no hay riesgo!">
                            <rect x="240" y="230" width="180" height="40" rx="6" fill="#8E44AD" stroke="#6C3483" stroke-width="1.5"/>
                            <text x="330" y="254" text-anchor="middle" fill="white" font-size="10" font-weight="600" font-family="Inter">El peligro genera riesgo</text>
                        </g>
                    </svg>
                </div>

                <div class="flip-cards-grid">
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #E74C3C, #C0392B)">
                                <span class="flip-icon">⚡</span>
                                <h4>Peligro</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Peligro (GTC 45)</h4>
                                <p>Fuente, situación o acto con <strong>potencial de daño</strong> en términos de enfermedad o lesión. <strong>Ej:</strong> superficie irregular.</p>
                            </div>
                        </div>
                    </div>
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #F18F01, #E67E22)">
                                <span class="flip-icon">📊</span>
                                <h4>Riesgo</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Riesgo (GTC 45)</h4>
                                <p>Combinación de la <strong>probabilidad</strong> de que ocurra un evento peligroso y la <strong>severidad</strong> de la lesión o enfermedad. <strong>Ej:</strong> caída a nivel que genera contusión.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="info-box">
                    <span class="info-box-icon">💡</span>
                    <div class="info-box-content">
                        <strong>En resumen:</strong> El peligro es la <em>fuente</em> (piso irregular), el riesgo es la <em>probabilidad + severidad</em> (caída que genera contusión).
                    </div>
                </div>

                <div class="takeaway-box">
                    <h4>📌 Lo que debes recordar</h4>
                    <ul>
                        <li>Acto inseguro = comportamiento del trabajador</li>
                        <li>Condición insegura = circunstancia del entorno</li>
                        <li>Peligro = fuente con potencial de daño</li>
                        <li>Riesgo = probabilidad × severidad</li>
                        <li>Reporta cualquier acto o condición a sst@cun.edu.co</li>
                    </ul>
                </div>
            `
        },
        {
            id: 'clasificar',
            titulo: 'Clasifica los Ejemplos',
            contenido: () => `
                <div class="section-title">🎮 Clasifica: ¿Acto o Condición?</div>
                <p class="section-subtitle">Arrastra cada ejemplo a la categoría correcta</p>

                <div class="drag-container" id="drag-exercise">
                    <div class="drag-items" id="drag-source">
                        <div class="drag-item" draggable="true" data-category="acto" id="drag1">No usar elementos ergonómicos</div>
                        <div class="drag-item" draggable="true" data-category="condicion" id="drag2">Iluminación insuficiente</div>
                        <div class="drag-item" draggable="true" data-category="acto" id="drag3">Manipular maquinaria sin formación</div>
                        <div class="drag-item" draggable="true" data-category="condicion" id="drag4">Piso mojado sin señalización</div>
                        <div class="drag-item" draggable="true" data-category="acto" id="drag5">No seguir procedimientos de seguridad</div>
                        <div class="drag-item" draggable="true" data-category="condicion" id="drag6">Cables eléctricos expuestos</div>
                    </div>

                    <div class="drop-zone-label">🚶 Acto Inseguro (comportamiento)</div>
                    <div class="drop-zone" id="drop-acto" data-accept="acto"></div>

                    <div class="drop-zone-label">🏢 Condición Insegura (entorno)</div>
                    <div class="drop-zone" id="drop-condicion" data-accept="condicion"></div>
                </div>

                <div class="info-box" id="drag-result" style="display:none">
                    <span class="info-box-icon">✅</span>
                    <div class="info-box-content" id="drag-result-text"></div>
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
                    <p>Responde 5 preguntas sobre Actos y Condiciones Inseguras. Necesitas un 80% para aprobar.</p>
                    <button class="btn btn-accent" onclick="App.startQuiz(4)">Comenzar Evaluación</button>
                </div>
            `
        }
    ],

    initDragDrop() {
        const items = document.querySelectorAll('.drag-item');
        const zones = document.querySelectorAll('.drop-zone');

        items.forEach(item => {
            item.addEventListener('dragstart', e => {
                e.dataTransfer.setData('text/plain', item.id);
                item.classList.add('dragging');
            });
            item.addEventListener('dragend', () => {
                item.classList.remove('dragging');
            });
        });

        zones.forEach(zone => {
            zone.addEventListener('dragover', e => {
                e.preventDefault();
                zone.classList.add('drag-over');
            });
            zone.addEventListener('dragleave', () => {
                zone.classList.remove('drag-over');
            });
            zone.addEventListener('drop', e => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                const id = e.dataTransfer.getData('text/plain');
                const item = document.getElementById(id);
                if (item) {
                    zone.appendChild(item);
                    item.setAttribute('draggable', 'false');
                    item.style.cursor = 'default';
                    Modulo4.checkDragResult();
                }
            });
        });
    },

    checkDragResult() {
        const items = document.querySelectorAll('.drag-item');
        const allDropped = Array.from(items).every(item => {
            const parent = item.parentElement;
            return parent.classList.contains('drop-zone');
        });

        if (!allDropped) return;

        let correct = 0;
        items.forEach(item => {
            const parent = item.parentElement;
            const expected = parent.dataset.accept;
            const actual = item.dataset.category;
            if (expected === actual) {
                correct++;
                item.style.borderColor = 'var(--success)';
                item.style.background = 'rgba(46,150,113,0.1)';
            } else {
                item.style.borderColor = 'var(--danger)';
                item.style.background = 'rgba(231,76,60,0.1)';
            }
        });

        const resultEl = document.getElementById('drag-result');
        const resultText = document.getElementById('drag-result-text');
        resultEl.style.display = 'flex';
        resultEl.className = 'info-box ' + (correct === items.length ? 'success' : 'warning');
        resultText.innerHTML = correct === items.length
            ? '<strong>¡Excelente!</strong> Has clasificado todos los ejemplos correctamente.'
            : `<strong>Has acertado ${correct} de ${items.length}.</strong> Revisa los ejemplos marcados en rojo y vuelve a intentarlo.`;
    }
};
