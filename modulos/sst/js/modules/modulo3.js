/* ========================================
   Módulo 3: Accidente, Incidente y Enfermedad Laboral
   ======================================== */
const Modulo3 = {
    id: 3,
    titulo: 'Accidente, Incidente y Enfermedad',
    subtitulo: 'Clasificación y reporte',
    tiempo: 15,
    secciones: [
        {
            id: 'intro',
            titulo: 'Clasificación de Eventos',
            contenido: () => `
                <div class="section-title">⚡ Clasificación de Eventos Laborales</div>
                <p class="section-subtitle">Es fundamental diferenciar los tipos de eventos para saber cómo actuar y reportar</p>

                <div class="concept-map-container">
                    <div class="concept-map-title">🗺️ Mapa Conceptual — Clasificación de Eventos</div>
                    <svg viewBox="0 0 660 320" class="concept-map-svg" xmlns="http://www.w3.org/2000/svg">
                        <line class="cm-connector" x1="330" y1="50" x2="110" y2="140" stroke="#E74C3C" stroke-width="2"/>
                        <line class="cm-connector" x1="330" y1="50" x2="330" y2="140" stroke="#F18F01" stroke-width="2"/>
                        <line class="cm-connector" x1="330" y1="50" x2="550" y2="140" stroke="#2E86AB" stroke-width="2"/>
                        <line class="cm-connector" x1="110" y1="190" x2="110" y2="265" stroke="#E74C3C" stroke-width="1.5"/>
                        <line class="cm-connector" x1="330" y1="190" x2="330" y2="265" stroke="#F18F01" stroke-width="1.5"/>
                        <line class="cm-connector" x1="550" y1="190" x2="550" y2="265" stroke="#2E86AB" stroke-width="1.5"/>
                        <text class="cm-label" x="195" y="90" text-anchor="middle" fill="#7F8C8D">produce lesión</text>
                        <text class="cm-label" x="330" y="100" text-anchor="middle" fill="#7F8C8D">es advertencia</text>
                        <text class="cm-label" x="465" y="90" text-anchor="middle" fill="#7F8C8D">por exposición</text>
                        <g class="cm-box">
                            <rect x="230" y="15" width="200" height="50" rx="8" fill="#1B3A5C" stroke="#F18F01" stroke-width="2"/>
                            <text x="330" y="45" text-anchor="middle" fill="white" font-size="12" font-weight="bold" font-family="Poppins">⚡ Eventos Laborales</text>
                        </g>
                        <g class="cm-box" data-icon="💥" data-title="Accidente de Trabajo" data-info="Suceso repentino por causa o con ocasión del trabajo que produce lesión orgánica, perturbación funcional, invalidez o muerte. Debe reportarse inmediatamente a sst@cun.edu.co">
                            <rect x="30" y="140" width="160" height="50" rx="8" fill="#E74C3C" stroke="#C0392B" stroke-width="2"/>
                            <text x="110" y="170" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">💥 Accidente AT</text>
                        </g>
                        <g class="cm-box" data-icon="⚡" data-title="Incidente Laboral" data-info="Evento no planificado que podría haber resultado en accidente pero no causó daños. Es una advertencia que debe reportarse para prevenir eventos futuros.">
                            <rect x="250" y="140" width="160" height="50" rx="8" fill="#F18F01" stroke="#E67E22" stroke-width="2"/>
                            <text x="330" y="170" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">⚡ Incidente</text>
                        </g>
                        <g class="cm-box" data-icon="🏥" data-title="Enfermedad Laboral" data-info="Enfermedad contraída por exposición prolongada a factores de riesgo inherentes a la actividad laboral. Ejemplo: lumbalgia por posturas inadecuadas.">
                            <rect x="470" y="140" width="160" height="50" rx="8" fill="#2E86AB" stroke="#1B6E94" stroke-width="2"/>
                            <text x="550" y="170" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">🏥 Enfermedad EL</text>
                        </g>
                        <g class="cm-box" data-icon="💥" data-title="Características del AT" data-info="El accidente de trabajo es súbito e inesperado. Ejemplo: caída con fractura, corte con herramienta. Requiere atención inmediata y reporte.">
                            <rect x="15" y="265" width="190" height="45" rx="6" fill="white" stroke="#E74C3C" stroke-width="1.5"/>
                            <text x="110" y="283" text-anchor="middle" fill="#2C3E50" font-size="9.5" font-family="Inter">Suceso repentino con lesión</text>
                            <text x="110" y="299" text-anchor="middle" fill="#7F8C8D" font-size="8.5" font-family="Inter">Ej: caída con fractura</text>
                        </g>
                        <g class="cm-box" data-icon="⚡" data-title="Características del Incidente" data-info="No genera daño pero es una señal de alerta. Ejemplo: resbalón sin caída, objeto que cae cerca sin impactar. Reportar para prevenir.">
                            <rect x="235" y="265" width="190" height="45" rx="6" fill="white" stroke="#F18F01" stroke-width="1.5"/>
                            <text x="330" y="283" text-anchor="middle" fill="#2C3E50" font-size="9.5" font-family="Inter">Sin daño pero con riesgo</text>
                            <text x="330" y="299" text-anchor="middle" fill="#7F8C8D" font-size="8.5" font-family="Inter">Ej: resbalón sin caída</text>
                        </g>
                        <g class="cm-box" data-icon="🏥" data-title="Características de la EL" data-info="Se desarrolla gradualmente por exposición continua a factores de riesgo. Ejemplo: lumbalgia por postura, hipoacusia por ruido.">
                            <rect x="455" y="265" width="190" height="45" rx="6" fill="white" stroke="#2E86AB" stroke-width="1.5"/>
                            <text x="550" y="283" text-anchor="middle" fill="#2C3E50" font-size="9.5" font-family="Inter">Exposición prolongada</text>
                            <text x="550" y="299" text-anchor="middle" fill="#7F8C8D" font-size="8.5" font-family="Inter">Ej: lumbalgia por postura</text>
                        </g>
                    </svg>
                </div>

                <div class="comparison-card">
                    <div class="comparison-side danger-side">
                        <h4>💥 Accidente AT</h4>
                        <ul>
                            <li>Suceso <strong>repentino</strong></li>
                            <li>Produce <strong>lesión orgánica</strong></li>
                            <li>Puede causar invalidez o muerte</li>
                        </ul>
                    </div>
                    <div class="comparison-divider">VS</div>
                    <div class="comparison-side accent-side">
                        <h4>⚡ Incidente</h4>
                        <ul>
                            <li>Evento <strong>no planificado</strong></li>
                            <li><strong>No causa daño</strong> pero pudo</li>
                            <li>Es una <strong>advertencia</strong></li>
                        </ul>
                    </div>
                </div>

                <div class="flip-cards-grid">
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #E74C3C, #C0392B)">
                                <span class="flip-icon">💥</span>
                                <h4>Accidente de Trabajo</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Accidente de Trabajo (AT)</h4>
                                <p>Suceso repentino por causa o con ocasión del trabajo que produce lesión orgánica, perturbación funcional, invalidez o muerte. <strong>Ej:</strong> caída con lesión, cortes.</p>
                            </div>
                        </div>
                    </div>
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #F18F01, #E67E22)">
                                <span class="flip-icon">⚡</span>
                                <h4>Incidente Laboral</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Incidente Laboral</h4>
                                <p>Evento no planificado que podría haber resultado en accidente pero no causó daños. Es una <strong>advertencia</strong>. <strong>Ej:</strong> resbalón sin caída, pieza que falla sin daño.</p>
                            </div>
                        </div>
                    </div>
                    <div class="flip-card" onclick="this.classList.toggle('flipped')">
                        <div class="flip-card-inner">
                            <div class="flip-card-front" style="background:linear-gradient(135deg, #2E86AB, #1B6E94)">
                                <span class="flip-icon">🏥</span>
                                <h4>Enfermedad Laboral</h4>
                                <span class="flip-hint">Toca para ver más</span>
                            </div>
                            <div class="flip-card-back">
                                <h4>Enfermedad Laboral (EL)</h4>
                                <p>Contraída como resultado de la exposición a factores de riesgo inherentes a la actividad laboral. <strong>Ej:</strong> epicondilitis, lumbalgia.</p>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 'reporte',
            titulo: 'Pasos para Reportar',
            contenido: () => `
                <div class="section-title">📞 Pasos para Reportar un Accidente</div>
                <p class="section-subtitle">El reporte oportuno salva vidas — conoce los pasos exactos</p>

                <div class="step-progress">
                    <div class="step-progress-line" style="width:66%"></div>
                    <div class="step-item completed">
                        <div class="step-circle">1️⃣</div>
                        <span class="step-label">Notifica</span>
                    </div>
                    <div class="step-item completed">
                        <div class="step-circle">2️⃣</div>
                        <span class="step-label">Escribe</span>
                    </div>
                    <div class="step-item active">
                        <div class="step-circle">3️⃣</div>
                        <span class="step-label">Sigue</span>
                    </div>
                </div>

                <div class="timeline">
                    <div class="timeline-item" style="animation-delay:0.1s">
                        <h4>1️⃣ Notifica inmediatamente</h4>
                        <p>Informa a tu <strong>líder o coordinador</strong> y al área de SST lo antes posible.</p>
                    </div>
                    <div class="timeline-item" style="animation-delay:0.2s">
                        <h4>2️⃣ Escribe el suceso</h4>
                        <p>Envía un correo detallado a <strong>sst@cun.edu.co</strong> describiendo todo lo ocurrido.</p>
                    </div>
                    <div class="timeline-item" style="animation-delay:0.3s">
                        <h4>3️⃣ Sigue las indicaciones</h4>
                        <p>Acata todas las instrucciones del área de SST para el manejo de la situación.</p>
                    </div>
                </div>

                <div class="info-box danger">
                    <span class="info-box-icon">🔴</span>
                    <div class="info-box-content">
                        <strong>Importante:</strong> Siempre reporta tu sintomatología o cualquier evento al correo <strong>sst@cun.edu.co</strong>. También puedes usar el <strong>QR de Novedades SST</strong> publicado en las sedes.
                    </div>
                </div>

                <div class="takeaway-box">
                    <h4>📌 Pasos clave para reportar</h4>
                    <ul>
                        <li>1️⃣ Notifica inmediatamente a tu líder y SST</li>
                        <li>2️⃣ Escribe el suceso a sst@cun.edu.co</li>
                        <li>3️⃣ Sigue las indicaciones del área de SST</li>
                        <li>El reporte oportuno puede salvar vidas</li>
                    </ul>
                </div>
            `
        },
        {
            id: 'casos',
            titulo: 'Casos Prácticos',
            contenido: () => `
                <div class="section-title">🎯 Casos Prácticos</div>
                <p class="section-subtitle">Clasifica los siguientes eventos según lo aprendido</p>

                <div class="scenario-card">
                    <h4>📋 Caso 1</h4>
                    <div class="scenario-desc">Un colaborador resbala en el pasillo mojado pero logra mantener el equilibrio y no sufre ninguna lesión.</div>
                    <div class="scenario-options" data-scenario="m3c1">
                        <div class="scenario-option" onclick="Modulo3.checkCase(this, 'm3c1', false)">Accidente de Trabajo</div>
                        <div class="scenario-option" onclick="Modulo3.checkCase(this, 'm3c1', true)">Incidente Laboral</div>
                        <div class="scenario-option" onclick="Modulo3.checkCase(this, 'm3c1', false)">Enfermedad Laboral</div>
                    </div>
                    <div class="scenario-result" id="result-m3c1"></div>
                </div>

                <div class="scenario-card">
                    <h4>📋 Caso 2</h4>
                    <div class="scenario-desc">Un docente cae de una silla inestable mientras alcanza un estante y sufre una fractura en el brazo.</div>
                    <div class="scenario-options" data-scenario="m3c2">
                        <div class="scenario-option" onclick="Modulo3.checkCase(this, 'm3c2', true)">Accidente de Trabajo</div>
                        <div class="scenario-option" onclick="Modulo3.checkCase(this, 'm3c2', false)">Incidente Laboral</div>
                        <div class="scenario-option" onclick="Modulo3.checkCase(this, 'm3c2', false)">Enfermedad Laboral</div>
                    </div>
                    <div class="scenario-result" id="result-m3c2"></div>
                </div>

                <div class="scenario-card">
                    <h4>📋 Caso 3</h4>
                    <div class="scenario-desc">Un colaborador administrativo que lleva 5 años trabajando frente al computador presenta lumbalgia diagnosticada.</div>
                    <div class="scenario-options" data-scenario="m3c3">
                        <div class="scenario-option" onclick="Modulo3.checkCase(this, 'm3c3', false)">Accidente de Trabajo</div>
                        <div class="scenario-option" onclick="Modulo3.checkCase(this, 'm3c3', false)">Incidente Laboral</div>
                        <div class="scenario-option" onclick="Modulo3.checkCase(this, 'm3c3', true)">Enfermedad Laboral</div>
                    </div>
                    <div class="scenario-result" id="result-m3c3"></div>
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
                    <p>Responde 5 preguntas sobre Accidente, Incidente y Enfermedad. Necesitas un 80% para aprobar.</p>
                    <button class="btn btn-accent" onclick="App.startQuiz(3)">Comenzar Evaluación</button>
                </div>
            `
        }
    ],

    checkCase(element, scenarioId, isCorrect) {
        const parent = element.parentElement;
        const options = parent.querySelectorAll('.scenario-option');
        options.forEach(opt => {
            opt.style.pointerEvents = 'none';
            opt.classList.remove('selected');
        });
        element.classList.add('selected');
        if (isCorrect) element.classList.add('correct');
        else element.classList.add('incorrect');

        const resultEl = document.getElementById(`result-${scenarioId}`);
        resultEl.classList.add('show');
        resultEl.classList.add(isCorrect ? 'correct' : 'incorrect');
        const explanations = {
            'm3c1': 'Es un INCIDENTE porque no hubo lesión, pero fue una advertencia que pudo resultar en accidente.',
            'm3c2': 'Es un ACCIDENTE DE TRABAJO porque hubo un suceso repentino que produjo una lesión (fractura).',
            'm3c3': 'Es una ENFERMEDAD LABORAL porque resultó de la exposición prolongada a factores de riesgo (postura frente al computador).'
        };
        resultEl.textContent = isCorrect ? '✅ ¡Correcto!' : `❌ Incorrecto. ${explanations[scenarioId]}`;
    }
};
