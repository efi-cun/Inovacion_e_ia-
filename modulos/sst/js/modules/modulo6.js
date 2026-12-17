/* ========================================
   Módulo 6: Comités de SST
   ======================================== */
const Modulo6 = {
    id: 6,
    titulo: 'Comités de SST',
    subtitulo: 'COPASST, Convivencia y Equidad',
    tiempo: 10,
    secciones: [
        {
            id: 'comites',
            titulo: 'Los Comités de SST',
            contenido: () => `
                <div class="section-title">👥 Comités de SST</div>
                <p class="section-subtitle">Órganos bipartitos y consultivos que promueven la prevención de riesgos laborales</p>

                <div class="concept-map-container">
                    <div class="concept-map-title">🗺️ Mapa Conceptual — Comités de SST</div>
                    <svg viewBox="0 0 660 320" class="concept-map-svg" xmlns="http://www.w3.org/2000/svg">
                        <line class="cm-connector" x1="330" y1="50" x2="110" y2="140" stroke="#1B3A5C" stroke-width="2"/>
                        <line class="cm-connector" x1="330" y1="50" x2="330" y2="140" stroke="#8E44AD" stroke-width="2"/>
                        <line class="cm-connector" x1="330" y1="50" x2="550" y2="140" stroke="#E74C3C" stroke-width="2"/>
                        <line class="cm-connector" x1="110" y1="190" x2="110" y2="265" stroke="#1B3A5C" stroke-width="1.5"/>
                        <line class="cm-connector" x1="330" y1="190" x2="330" y2="265" stroke="#8E44AD" stroke-width="1.5"/>
                        <line class="cm-connector" x1="550" y1="190" x2="550" y2="265" stroke="#E74C3C" stroke-width="1.5"/>
                        <text class="cm-label" x="195" y="90" text-anchor="middle" fill="#7F8C8D">vigila</text>
                        <text class="cm-label" x="330" y="100" text-anchor="middle" fill="#7F8C8D">previene</text>
                        <text class="cm-label" x="465" y="90" text-anchor="middle" fill="#7F8C8D">protege</text>
                        <g class="cm-box">
                            <rect x="230" y="15" width="200" height="50" rx="8" fill="#1B3A5C" stroke="#F18F01" stroke-width="2"/>
                            <text x="330" y="45" text-anchor="middle" fill="white" font-size="12" font-weight="bold" font-family="Poppins">👥 Comités de SST</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🛡️" data-title="COPASST" data-info="El Comité Paritario de Seguridad y Salud en el Trabajo (COPASST) es un organismo fundamental y de obligatorio cumplimiento en empresas colombianas. Está conformado por igual número de representantes del empleador y de los trabajadores. Su objetivo no es sancionar, sino promover la salud, vigilar el cumplimiento de las normas de SST, participar en inspecciones y analizar las causas de accidentes para sugerir mejoras. Correo: copasst@cun.edu.co">
                            <rect x="30" y="140" width="160" height="50" rx="8" fill="#1B3A5C" stroke="#2E5A8B" stroke-width="2"/>
                            <text x="110" y="170" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">🛡️ COPASST</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🤝" data-title="Comité de Convivencia Laboral" data-info="Es una medida preventiva obligatoria creada para proteger a los trabajadores contra los riesgos psicosociales que puedan afectar la salud en los lugares de trabajo, específicamente el Acoso Laboral (Ley 1010 de 2006). Es un espacio confidencial de diálogo donde se reciben y tramitan quejas, se fomentan acuerdos y se protegen los derechos de los colaboradores. Correo: comiteconvivencialaboral@cun.edu.co">
                            <rect x="250" y="140" width="160" height="50" rx="8" fill="#8E44AD" stroke="#6C3483" stroke-width="2"/>
                            <text x="330" y="170" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">🤝 Convivencia</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🌈" data-title="Comité de Equidad de Género" data-info="Este comité lidera la estrategia institucional para garantizar un entorno libre de violencias basadas en género, acoso sexual o discriminación de cualquier índole. Promueve la igualdad de oportunidades y atiende confidencialmente a las personas que consideren vulnerados sus derechos por razones de género. Correo: generoydiversidad@cun.edu.co">
                            <rect x="470" y="140" width="160" height="50" rx="8" fill="#E74C3C" stroke="#C0392B" stroke-width="2"/>
                            <text x="550" y="170" text-anchor="middle" fill="white" font-size="11" font-weight="600" font-family="Inter">🌈 Equidad</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🔍" data-title="Investigar Accidentes" data-info="Cuando ocurre un accidente grave, el COPASST forma parte del equipo investigador (junto con el jefe inmediato y SST) en un plazo no mayor a 15 días. Su rol es aportar una visión imparcial y ayudar a detectar las fallas sistémicas, no a buscar culpables.">
                            <rect x="15" y="265" width="190" height="45" rx="6" fill="white" stroke="#1B3A5C" stroke-width="1.5"/>
                            <text x="110" y="283" text-anchor="middle" fill="#2C3E50" font-size="9.5" font-family="Inter">Investigar accidentes</text>
                            <text x="110" y="299" text-anchor="middle" fill="#7F8C8D" font-size="8.5" font-family="Inter">copasst@cun.edu.co</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🤝" data-title="Prevenir Acoso Laboral" data-info="Si sientes que sufres de maltrato, persecución, discriminación, entorpecimiento, inequidad o desprotección laboral (las 6 modalidades de acoso según la ley), puedes radicar tu queja. El comité mediará buscando solucionar la situación de manera amistosa y confidencial.">
                            <rect x="235" y="265" width="190" height="45" rx="6" fill="white" stroke="#8E44AD" stroke-width="1.5"/>
                            <text x="330" y="283" text-anchor="middle" fill="#2C3E50" font-size="9.5" font-family="Inter">Prevenir acoso laboral</text>
                            <text x="330" y="299" text-anchor="middle" fill="#7F8C8D" font-size="8.5" font-family="Inter">comiteconvivencialaboral@cun.edu.co</text>
                        </g>
                        <g class="cm-box" style="cursor:pointer" onclick="App.showInfoModal(this.getAttribute('data-title'), this.getAttribute('data-info'), this.getAttribute('data-icon'))" data-icon="🌈" data-title="Atención en Violencia de Género" data-info="Ante cualquier expresión verbal, física o psicológica que denigre, excluya o violente a una persona basándose en su género u orientación sexual, este comité activa rutas de acompañamiento psicosocial y legal para restituir sus derechos de forma segura y sin revictimización.">
                            <rect x="455" y="265" width="190" height="45" rx="6" fill="white" stroke="#E74C3C" stroke-width="1.5"/>
                            <text x="550" y="283" text-anchor="middle" fill="#2C3E50" font-size="9.5" font-family="Inter">Violencia de género</text>
                            <text x="550" y="299" text-anchor="middle" fill="#7F8C8D" font-size="8.5" font-family="Inter">generoydiversidad@cun.edu.co</text>
                        </g>
                    </svg>
                </div>

                <div class="icon-stats">
                    <div class="icon-stat" style="animation-delay:0.1s">
                        <div class="icon-stat-icon">🛡️</div>
                        <div class="icon-stat-value">COPASST</div>
                        <div class="icon-stat-label">Vigilar normas SST</div>
                    </div>
                    <div class="icon-stat" style="animation-delay:0.2s">
                        <div class="icon-stat-icon">🤝</div>
                        <div class="icon-stat-value">Convivencia</div>
                        <div class="icon-stat-label">Prevenir acoso</div>
                    </div>
                    <div class="icon-stat" style="animation-delay:0.3s">
                        <div class="icon-stat-icon">🌈</div>
                        <div class="icon-stat-value">Equidad</div>
                        <div class="icon-stat-label">Género y diversidad</div>
                    </div>
                </div>

                <div class="concept-card">
                    <h4>📋 ¿Qué son?</h4>
                    <p>Los Comités de Seguridad y Salud en el Trabajo (SST) son órganos <strong>bipartitos y consultivos</strong> dentro de la organización, diseñados para promover la prevención de riesgos laborales y vigilar el cumplimiento de las normas de salud ocupacional.</p>
                </div>

                <div class="info-box">
                    <span class="info-box-icon">💡</span>
                    <div class="info-box-content">
                        <strong>Es clave saber a quién acudir</strong> según la situación. Cada comité tiene un rol específico y un correo de contacto directo.
                    </div>
                </div>

                <div class="takeaway-box">
                    <h4>📌 Lo que debes recordar</h4>
                    <ul>
                        <li>COPASST → Accidentes, riesgos, normas de SST</li>
                        <li>Comité de Convivencia → Acoso laboral, clima laboral</li>
                        <li>Comité de Equidad → Violencia de género, inclusión</li>
                        <li>Siempre reporta a <strong>sst@cun.edu.co</strong> cualquier novedad</li>
                    </ul>
                </div>
            `
        },
        {
            id: 'copasst',
            titulo: 'COPASST',
            contenido: () => `
                <div class="section-title">🛡️ COPASST</div>
                <p class="section-subtitle">Comité Paritario de Seguridad y Salud en el Trabajo</p>

                <div class="concept-card">
                    <h4>📋 Funciones del COPASST</h4>
                    <p>Es el organismo encargado de <strong>promover y vigilar</strong> las normas y reglamentos de SST.</p>
                    <ul>
                        <li>Identificación y evaluación de riesgos</li>
                        <li>Promoción de la cultura de la seguridad</li>
                        <li>Participación en la investigación de accidentes</li>
                        <li>Evaluación de los programas de seguridad</li>
                    </ul>
                </div>

                <div class="info-box success">
                    <span class="info-box-icon">📧</span>
                    <div class="info-box-content">
                        <strong>Correo de contacto:</strong> <a href="mailto:copasst@cun.edu.co">copasst@cun.edu.co</a>
                    </div>
                </div>
            `
        },
        {
            id: 'convivencia',
            titulo: 'Comité de Convivencia Laboral',
            contenido: () => `
                <div class="section-title">🤝 Comité de Convivencia Laboral</div>
                <p class="section-subtitle">Prevención del acoso laboral y protección de riesgos psicosociales</p>

                <div class="concept-card">
                    <h4>📋 Funciones del CCL</h4>
                    <p>Grupo interno encargado de <strong>prevenir el acoso laboral</strong> y proteger a los trabajadores frente a los riesgos psicosociales.</p>
                    <ul>
                        <li>Prevención de conflictos</li>
                        <li>Promoción del buen clima laboral</li>
                        <li>Prevención de acoso laboral</li>
                        <li>Medición de conflictos</li>
                        <li>Formación de habilidades sociales</li>
                    </ul>
                </div>

                <div class="info-box success">
                    <span class="info-box-icon">📧</span>
                    <div class="info-box-content">
                        <strong>Correo de contacto:</strong> <a href="mailto:comiteconvivencialaboral@cun.edu.co">comiteconvivencialaboral@cun.edu.co</a>
                    </div>
                </div>
            `
        },
        {
            id: 'equidad',
            titulo: 'Comité de Equidad de Género y Diversidad',
            contenido: () => `
                <div class="section-title">🌈 Comité de Equidad de Género y Diversidad</div>
                <p class="section-subtitle">Ambientes seguros, inclusivos y libres de discriminación</p>

                <div class="concept-card">
                    <h4>📋 Líneas de Acción</h4>
                    <ul>
                        <li><strong>Prevención:</strong> Campañas y formación en equidad, diversidad y no violencia</li>
                        <li><strong>Atención:</strong> Activación de rutas para el trámite de denuncias y protección integral</li>
                        <li><strong>Seguimiento:</strong> Monitoreo de la efectividad de las medidas y planes</li>
                        <li><strong>Articulación:</strong> Remisión de casos ajenos al género al Comité de Convivencia Laboral</li>
                    </ul>
                </div>

                <div class="info-box success">
                    <span class="info-box-icon">📧</span>
                    <div class="info-box-content">
                        <strong>Correo de contacto:</strong> <a href="mailto:generoydiversidad@cun.edu.co">generoydiversidad@cun.edu.co</a>
                    </div>
                </div>
            `
        },
        {
            id: 'simulador',
            titulo: '¿A quién acudirías?',
            contenido: () => `
                <div class="section-title">🎯 Simulador: ¿A quién acudirías?</div>
                <p class="section-subtitle">Selecciona el comité correcto según cada situación</p>

                <div class="scenario-card">
                    <h4>📋 Situación 1</h4>
                    <div class="scenario-desc">Un colaborador reporta que ha sido víctima de acoso laboral por parte de su supervisor.</div>
                    <div class="scenario-options" data-scenario="m6s1">
                        <div class="scenario-option" onclick="Modulo6.checkScenario(this, 'm6s1', false)">COPASST</div>
                        <div class="scenario-option" onclick="Modulo6.checkScenario(this, 'm6s1', true)">Comité de Convivencia Laboral</div>
                        <div class="scenario-option" onclick="Modulo6.checkScenario(this, 'm6s1', false)">Comité de Equidad y Diversidad</div>
                    </div>
                    <div class="scenario-result" id="result-m6s1"></div>
                </div>

                <div class="scenario-card">
                    <h4>📋 Situación 2</h4>
                    <div class="scenario-desc">Se necesita investigar un accidente de trabajo ocurrido en los laboratorios.</div>
                    <div class="scenario-options" data-scenario="m6s2">
                        <div class="scenario-option" onclick="Modulo6.checkScenario(this, 'm6s2', true)">COPASST</div>
                        <div class="scenario-option" onclick="Modulo6.checkScenario(this, 'm6s2', false)">Comité de Convivencia Laboral</div>
                        <div class="scenario-option" onclick="Modulo6.checkScenario(this, 'm6s2', false)">Comité de Equidad y Diversidad</div>
                    </div>
                    <div class="scenario-result" id="result-m6s2"></div>
                </div>

                <div class="scenario-card">
                    <h4>📋 Situación 3</h4>
                    <div class="scenario-desc">Una colaboradora reporta haber sufrido violencia de género por parte de un compañero de trabajo.</div>
                    <div class="scenario-options" data-scenario="m6s3">
                        <div class="scenario-option" onclick="Modulo6.checkScenario(this, 'm6s3', false)">COPASST</div>
                        <div class="scenario-option" onclick="Modulo6.checkScenario(this, 'm6s3', false)">Comité de Convivencia Laboral</div>
                        <div class="scenario-option" onclick="Modulo6.checkScenario(this, 'm6s3', true)">Comité de Equidad y Diversidad</div>
                    </div>
                    <div class="scenario-result" id="result-m6s3"></div>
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
                    <p>Responde 3 preguntas sobre Comités de SST. Necesitas un 80% para aprobar.</p>
                    <button class="btn btn-accent" onclick="App.startQuiz(6)">Comenzar Evaluación</button>
                </div>
            `
        }
    ],

    checkScenario(element, scenarioId, isCorrect) {
        const parent = element.parentElement;
        const options = parent.querySelectorAll('.scenario-option');
        options.forEach(opt => {
            opt.style.pointerEvents = 'none';
            opt.classList.remove('selected');
        });
        element.classList.add('selected');
        if (isCorrect) element.classList.add('correct');
        else element.classList.add('incorrect');

        const explanations = {
            'm6s1': 'El Comité de Convivencia Laboral es el encargado de prevenir el acoso laboral y proteger frente a riesgos psicosociales.',
            'm6s2': 'El COPASST participa en la investigación de accidentes y vigila las normas de SST.',
            'm6s3': 'El Comité de Equidad de Género y Diversidad atiende casos de violencia de género y promueve ambientes inclusivos.'
        };

        const resultEl = document.getElementById(`result-${scenarioId}`);
        resultEl.classList.add('show');
        resultEl.classList.add(isCorrect ? 'correct' : 'incorrect');
        resultEl.textContent = isCorrect ? '✅ ¡Correcto!' : `❌ Incorrecto. ${explanations[scenarioId]}`;
    }
};
