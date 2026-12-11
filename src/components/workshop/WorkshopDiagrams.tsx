import React from 'react';
import { motion } from 'framer-motion';
import type { Lang } from '../../data/translations';

interface WorkshopDiagramProps {
  code: string;
  lang: Lang;
}

export const WorkshopDiagram: React.FC<WorkshopDiagramProps> = ({ code, lang }) => {
  const isEs = lang === 'es';

  switch (code) {
    /* 01.1 · Diverging vs. Converging Funnel */
    case '01.1':
      return (
        <svg viewBox="0 0 720 230" className="w-full h-auto max-h-[285px]" fill="none" aria-hidden="true">
          <rect x="12" y="10" width="210" height="82" rx="6" fill="#20242D" stroke="#C5A059" strokeWidth="1.5" />
          <text x="117" y="36" textAnchor="middle" fill="#C5A059" fontSize="11.5" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'PROMPT IMPROVISADO' : 'AD-HOC PROMPT'}
          </text>
          <text x="117" y="57" textAnchor="middle" fill="#BACBBB" fontSize="10.5" fontFamily="sans-serif">
            {isEs ? 'Sin stack ni convenciones' : 'No stack or repo rules'}
          </text>
          <text x="117" y="75" textAnchor="middle" fill="#BACBBB" fontSize="10.5" fontFamily="sans-serif">
            {isEs ? 'Asume librerías inexistentes' : 'Assumes missing libraries'}
          </text>

          {[20, 50, 80].map((ty, idx) => (
            <motion.path
              key={ty}
              d={`M222 51 C 310 51, 330 ${ty}, 430 ${ty}`}
              stroke="#C5A059"
              strokeWidth="1.75"
              strokeDasharray="5 5"
              animate={{ strokeDashoffset: [0, -20] }}
              transition={{ duration: 1.8, delay: idx * 0.15, repeat: Infinity, ease: 'linear' }}
            />
          ))}

          {[
            { y: 6, label: isEs ? 'Chat 1 → Librería A + Estilo X' : 'Chat 1 → Lib A + Style X' },
            { y: 36, label: isEs ? 'Chat 2 → Librería B + Estilo Y' : 'Chat 2 → Lib B + Style Y' },
            { y: 66, label: isEs ? 'Chat 3 → Retrabajo en Code Review' : 'Chat 3 → Code Review rework' },
          ].map((out) => (
            <g key={out.label}>
              <rect x="434" y={out.y} width="274" height="25" rx="4" fill="#20242D" stroke="#C5A059" strokeOpacity="0.45" />
              <text x="571" y={out.y + 16} textAnchor="middle" fill="#BACBBB" fontSize="10.5" fontFamily="monospace">
                {out.label}
              </text>
            </g>
          ))}

          <rect x="12" y="132" width="210" height="86" rx="6" fill="#20242D" stroke="#22E584" strokeWidth="1.75" />
          <text x="117" y="158" textAnchor="middle" fill="#22E584" fontSize="11.5" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'ESPECIFICACIÓN ACOTADA' : 'BOUNDED SPEC'}
          </text>
          <text x="117" y="179" textAnchor="middle" fill="#E2E2E9" fontSize="10.5" fontFamily="sans-serif">
            {isEs ? 'Objetivo, archivos y límites' : 'Goal, files & constraints'}
          </text>
          <text x="117" y="197" textAnchor="middle" fill="#E2E2E9" fontSize="10.5" fontFamily="sans-serif">
            {isEs ? 'Patrones reales del repo' : 'Existing repo patterns'}
          </text>

          <motion.line
            x1="222"
            y1="175"
            x2="420"
            y2="175"
            stroke="#22E584"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            animate={{ strokeDashoffset: [0, -20] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />
          <polygon points="418,168 432,175 418,182" fill="#22E584" />

          <rect x="434" y="132" width="274" height="86" rx="6" fill="#22E584" fillOpacity="0.12" stroke="#22E584" strokeWidth="2" />
          <text x="571" y="168" textAnchor="middle" fill="#22E584" fontSize="13.5" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'RESULTADO PREDECIBLE' : 'PREDICTABLE OUTPUT'}
          </text>
          <text x="571" y="192" textAnchor="middle" fill="#E2E2E9" fontSize="12" fontFamily="sans-serif">
            {isEs ? 'Alineado al repo desde el 1er draft' : 'Repo-aligned from 1st draft'}
          </text>
        </svg>
      );

    /* 01.2 · Siloed Dev Chats (Uso aislado) -> Shared Repo Hub (Estándar de equipo) */
    case '01.2':
      return (
        <svg viewBox="0 0 540 280" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="10" y="14" width="190" height="252" rx="6" fill="#20242D" fillOpacity="0.55" stroke="#C5A059" strokeOpacity="0.45" strokeDasharray="5 4" />
          <text x="105" y="38" textAnchor="middle" fill="#C5A059" fontSize="12" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'USO AISLADO' : 'ISOLATED USAGE'}
          </text>
          {[
            { y: 56, label: 'DEV 01 · Chat A', sub: isEs ? 'Prompts personales' : 'Personal notes' },
            { y: 122, label: 'DEV 02 · Chat B', sub: isEs ? 'Criterio propio' : 'Own conventions' },
            { y: 188, label: 'DEV 03 · Chat C', sub: isEs ? 'Resultados dispares' : 'Uneven output' },
          ].map((dev, idx) => (
            <g key={dev.label}>
              <rect x="24" y={dev.y} width="162" height="52" rx="4" fill="#12151B" stroke="#C5A059" strokeOpacity="0.4" />
              <text x="105" y={dev.y + 22} textAnchor="middle" fill="#E2E2E9" fontSize="10.5" fontFamily="monospace">
                {dev.label}
              </text>
              <text x="105" y={dev.y + 40} textAnchor="middle" fill="#BACBBB" fontSize="9.5" fontFamily="sans-serif">
                {dev.sub}
              </text>
              <motion.path
                d={`M200 ${dev.y + 26} C 255 ${dev.y + 26}, 265 140, 310 140`}
                stroke="#22E584"
                strokeWidth="1.75"
                strokeDasharray="5 4"
                animate={{ strokeDashoffset: [0, -18] }}
                transition={{ duration: 1.6, delay: idx * 0.25, repeat: Infinity, ease: 'linear' }}
              />
            </g>
          ))}

          <rect x="314" y="24" width="214" height="232" rx="8" fill="#22E584" fillOpacity="0.08" stroke="#22E584" strokeWidth="1.75" />
          <text x="421" y="50" textAnchor="middle" fill="#22E584" fontSize="12" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'ESTÁNDAR DE EQUIPO' : 'TEAM STANDARD'}
          </text>
          <polygon
            points="421,70 490,104 490,172 421,206 352,172 352,104"
            fill="#12151B"
            stroke="#22E584"
            strokeWidth="2"
          />
          <text x="421" y="134" textAnchor="middle" fill="#22E584" fontSize="13.5" fontFamily="monospace" fontWeight="bold">
            AGENTS.md
          </text>
          <text x="421" y="156" textAnchor="middle" fill="#E2E2E9" fontSize="11.5" fontFamily="sans-serif">
            {isEs ? 'Versionado en el repo' : 'Versioned in repo'}
          </text>
          <text x="421" y="234" textAnchor="middle" fill="#BACBBB" fontSize="10.5" fontFamily="sans-serif">
            {isEs ? 'Mismo piso para Junior y Senior' : 'Same baseline for all devs'}
          </text>
        </svg>
      );

    /* 01.3 · Radial Hub (AI/IDE in center, 4 rules feeding it) */
    case '01.3':
      return (
        <svg viewBox="0 0 720 225" className="w-full h-auto max-h-[280px]" fill="none" aria-hidden="true">
          {[
            { x: 20, y: 14, tag: 'STACK', text: 'TS strict · React · Tailwind', lx: 220, ly: 45 },
            { x: 500, y: 14, tag: 'ERRORS', text: isEs ? 'Loading / error explícitos' : 'Explicit error states', lx: 500, ly: 45 },
            { x: 20, y: 148, tag: 'API', text: isEs ? 'Reusar apiClient único' : 'Reuse shared apiClient', lx: 220, ly: 179 },
            { x: 500, y: 148, tag: 'GUARD', text: isEs ? 'Tests + cero secretos' : 'Tests + zero secrets', lx: 500, ly: 179 },
          ].map((node, idx) => (
            <g key={node.tag}>
              <motion.line
                x1={node.lx}
                y1={node.ly}
                x2="360"
                y2="112"
                stroke="#22E584"
                strokeWidth="1.75"
                strokeDasharray="5 5"
                animate={{ strokeDashoffset: [0, -20] }}
                transition={{ duration: 1.6, delay: idx * 0.2, repeat: Infinity, ease: 'linear' }}
              />
              <rect x={node.x} y={node.y} width="200" height="62" rx="6" fill="#20242D" stroke="#22E584" strokeOpacity="0.45" />
              <text x={node.x + 16} y={node.y + 25} fill="#22E584" fontSize="12" fontFamily="monospace" fontWeight="bold">
                {node.tag}
              </text>
              <text x={node.x + 16} y={node.y + 45} fill="#E2E2E9" fontSize="12" fontFamily="sans-serif">
                {node.text}
              </text>
            </g>
          ))}

          <polygon points="360,54 422,84 422,140 360,170 298,140 298,84" fill="#12151B" stroke="#22E584" strokeWidth="2.5" />
          <polygon points="360,64 412,89 412,135 360,160 308,135 308,89" fill="#22E584" fillOpacity="0.12" />
          <text x="360" y="108" textAnchor="middle" fill="#22E584" fontSize="14" fontFamily="monospace" fontWeight="bold">
            AI / IDE
          </text>
          <text x="360" y="128" textAnchor="middle" fill="#E2E2E9" fontSize="10.5" fontFamily="sans-serif">
            AGENTS.md
          </text>
        </svg>
      );

    /* 01.4 · Role Shift & Judgment Multiplier (no fake percentages) */
    case '01.4':
      return (
        <svg viewBox="0 0 540 280" className="w-full h-auto" fill="none" aria-hidden="true">
          {/* Top: New Workflow */}
          <rect x="12" y="14" width="516" height="96" rx="6" fill="#20242D" stroke="#22E584" strokeOpacity="0.5" />
          <text x="28" y="38" fill="#22E584" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'NUEVO FOCO DEL DEVELOPER' : 'NEW DEVELOPER FOCUS'}
          </text>
          {[
            { x: 28, title: isEs ? '1. Especificar' : '1. Specify', sub: isEs ? 'Contratos & límites' : 'Contracts & limits', accent: '#22E584' },
            { x: 196, title: isEs ? '2. Generar' : '2. Generate', sub: isEs ? 'IA ejecuta sintaxis' : 'AI drafts syntax', accent: '#BACBBB' },
            { x: 364, title: isEs ? '3. Auditar' : '3. Audit', sub: isEs ? 'Diseño & edge cases' : 'Design & edge cases', accent: '#22E584' },
          ].map((st) => (
            <g key={st.title}>
              <rect x={st.x} y="50" width="148" height="46" rx="4" fill="#12151B" stroke={st.accent} strokeOpacity="0.45" />
              <text x={st.x + 74} y="70" textAnchor="middle" fill={st.accent} fontSize="11.5" fontFamily="monospace" fontWeight="bold">
                {st.title}
              </text>
              <text x={st.x + 74} y="86" textAnchor="middle" fill="#E2E2E9" fontSize="9.5" fontFamily="sans-serif">
                {st.sub}
              </text>
            </g>
          ))}

          {/* Bottom: Judgment Multiplier */}
          <text x="270" y="138" textAnchor="middle" fill="#BACBBB" fontSize="10.5" fontFamily="monospace">
            {isEs ? 'LA IA AMPLIFICA TU CRITERIO DE DISEÑO' : 'AI AMPLIFIES YOUR ENGINEERING JUDGMENT'}
          </text>

          <rect x="12" y="154" width="248" height="112" rx="6" fill="#20242D" stroke="#C5A059" strokeWidth="1.5" />
          <text x="136" y="184" textAnchor="middle" fill="#C5A059" fontSize="11.5" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'PILOTO AUTOMÁTICO' : 'AUTOPILOT MODE'}
          </text>
          <text x="136" y="210" textAnchor="middle" fill="#BACBBB" fontSize="10.5" fontFamily="sans-serif">
            {isEs ? 'Aceptar código sin entenderlo' : 'Accepting unvetted code'}
          </text>
          <text x="136" y="234" textAnchor="middle" fill="#C5A059" fontSize="12" fontFamily="monospace">
            → {isEs ? 'Multiplica deuda técnica' : 'Multiplies tech debt'}
          </text>

          <rect x="280" y="154" width="248" height="112" rx="6" fill="#22E584" fillOpacity="0.1" stroke="#22E584" strokeWidth="1.75" />
          <text x="404" y="184" textAnchor="middle" fill="#22E584" fontSize="11.5" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'INGENIERÍA ASISTIDA' : 'AI-ASSISTED ENG.'}
          </text>
          <text x="404" y="210" textAnchor="middle" fill="#E2E2E9" fontSize="10.5" fontFamily="sans-serif">
            {isEs ? 'Diseñar primero, validar siempre' : 'Design first, verify always'}
          </text>
          <text x="404" y="234" textAnchor="middle" fill="#22E584" fontSize="12" fontFamily="monospace" fontWeight="bold">
            → {isEs ? 'Escala calidad y velocidad' : 'Scales quality & speed'}
          </text>
        </svg>
      );

    /* 01.5 · LARGER Flowing Wavy Pipeline for Estimation */
    case '01.5':
      return (
        <svg viewBox="0 0 860 250" className="w-full h-auto max-h-[320px]" fill="none" aria-hidden="true">
          <path
            d="M75 115 C 165 115, 190 175, 280 175 C 370 175, 395 80, 485 80 C 575 80, 600 175, 690 175 C 745 175, 765 115, 795 115"
            stroke="white"
            strokeOpacity="0.14"
            strokeWidth="3"
          />
          <motion.path
            d="M75 115 C 165 115, 190 175, 280 175 C 370 175, 395 80, 485 80 C 575 80, 600 175, 690 175 C 745 175, 765 115, 795 115"
            stroke="#22E584"
            strokeWidth="3"
            strokeDasharray="7 7"
            animate={{ strokeDashoffset: [0, -28] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
          {[
            { x: 75, y: 115, num: '01', label: isEs ? 'Ticket + Repo' : 'Ticket + Repo', top: true, active: false },
            { x: 280, y: 175, num: '02', label: isEs ? 'Subtareas técnicas' : 'Tech subtasks', top: false, active: false },
            { x: 485, y: 80, num: '03', label: isEs ? 'Edge cases y riesgos' : 'Edge cases & risks', top: true, active: false },
            { x: 690, y: 175, num: '04', label: isEs ? 'Dudas a Producto' : 'Product Qs', top: false, active: false },
            { x: 795, y: 115, num: '05', label: isEs ? 'Estimación real' : 'Real estimate', top: true, active: true },
          ].map((n) => (
            <g key={n.num}>
              <circle
                cx={n.x}
                cy={n.y}
                r={n.active ? '26' : '22'}
                fill={n.active ? '#22E584' : '#20242D'}
                stroke="#22E584"
                strokeOpacity={n.active ? 1 : 0.65}
                strokeWidth="2.25"
              />
              <text
                x={n.x}
                y={n.y + 5}
                textAnchor="middle"
                fill={n.active ? '#00391B' : '#E2E2E9'}
                fontSize="13"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {n.num}
              </text>
              <text
                x={n.x}
                y={n.top ? n.y - 36 : n.y + 46}
                textAnchor="middle"
                fill={n.active ? '#22E584' : '#E2E2E9'}
                fontSize="14"
                fontFamily="sans-serif"
                fontWeight={n.active ? 'bold' : 'normal'}
              >
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      );

    /* 02.2 · LARGER Curved Milestone Arc for Incident Triage */
    case '02.2':
      return (
        <svg viewBox="0 0 860 250" className="w-full h-auto max-h-[310px]" fill="none" aria-hidden="true">
          <path d="M55 180 Q 430 22, 805 180" stroke="white" strokeOpacity="0.14" strokeWidth="2.5" strokeDasharray="5 6" />
          <motion.path
            d="M55 180 Q 275 88, 495 106"
            stroke="#22E584"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
          {[
            { x: 65, y: 172, num: '01', label: 'Logs + Stack', active: false, warn: false },
            { x: 245, y: 118, num: '02', label: 'Git Diff', active: false, warn: false },
            { x: 430, y: 100, num: '03', label: isEs ? 'Hipótesis IA' : 'AI Hypotheses', active: true, warn: false },
            { x: 615, y: 118, num: '04', label: isEs ? 'Evidencia real' : 'Live proof', active: false, warn: true },
            { x: 795, y: 172, num: '05', label: isEs ? 'Fix definitivo' : 'Root fix', active: false, warn: false },
          ].map((node) => (
            <g key={node.num}>
              {node.active && (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="24"
                  fill="#22E584"
                  fillOpacity="0.18"
                  animate={{ scale: [1, 1.35, 1], opacity: [0.4, 0.85, 0.4] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r={node.active ? '12' : '8'}
                fill={node.active ? '#22E584' : node.warn ? '#C5A059' : '#20242D'}
                stroke={node.active ? '#22E584' : node.warn ? '#C5A059' : '#BACBBB'}
                strokeWidth="2.25"
              />
              <text x={node.x} y={node.y + 34} textAnchor="middle" fill={node.active ? '#22E584' : '#BACBBB'} fontSize="13" fontFamily="monospace" fontWeight="bold">
                {node.num}
              </text>
              <text x={node.x} y={node.y + 54} textAnchor="middle" fill={node.active ? '#E2E2E9' : '#BACBBB'} fontSize="14" fontFamily="sans-serif" fontWeight={node.active ? 'bold' : 'normal'}>
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      );

    /* 02.3 · Code X-Ray & Blast Radius Trace (coherent with reading unfamiliar code) */
    case '02.3':
      return (
        <svg viewBox="0 0 560 280" className="w-full h-auto" fill="none" aria-hidden="true">
          {/* Input */}
          <rect x="10" y="106" width="112" height="68" rx="5" fill="#20242D" stroke="white" strokeOpacity="0.2" />
          <text x="66" y="136" textAnchor="middle" fill="#E2E2E9" fontSize="12" fontFamily="monospace" fontWeight="bold">
            INPUT
          </text>
          <text x="66" y="154" textAnchor="middle" fill="#BACBBB" fontSize="9.5" fontFamily="sans-serif">
            Request / Event
          </text>

          <motion.line
            x1="122"
            y1="140"
            x2="164"
            y2="140"
            stroke="#22E584"
            strokeWidth="2"
            strokeDasharray="4 4"
            animate={{ strokeDashoffset: [0, -16] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />

          {/* Unfamiliar Module X-Ray */}
          <rect x="166" y="44" width="174" height="192" rx="6" fill="#20242D" stroke="#C5A059" strokeWidth="1.75" />
          <text x="253" y="70" textAnchor="middle" fill="#C5A059" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'MÓDULO AJENO' : 'UNFAMILIAR CODE'}
          </text>
          <rect x="180" y="88" width="146" height="36" rx="4" fill="#12151B" />
          <text x="253" y="110" textAnchor="middle" fill="#E2E2E9" fontSize="11.5" fontFamily="sans-serif">
            {isEs ? '1. Flujo de datos' : '1. Data flow'}
          </text>
          <rect x="180" y="134" width="146" height="36" rx="4" fill="#12151B" />
          <text x="253" y="156" textAnchor="middle" fill="#C5A059" fontSize="11.5" fontFamily="sans-serif">
            {isEs ? '2. Reglas implícitas' : '2. Implicit rules'}
          </text>
          <rect x="180" y="180" width="146" height="36" rx="4" fill="#12151B" />
          <text x="253" y="202" textAnchor="middle" fill="#C5A059" fontSize="11.5" fontFamily="sans-serif">
            {isEs ? '3. Supuestos ocultos' : '3. Hidden assumptions'}
          </text>

          {/* Blast Radius + Characterization Test */}
          {[
            { y: 40, label: 'Endpoints / Crons', color: '#C5A059' },
            { y: 112, label: isEs ? 'Tablas / Eventos' : 'Tables / Events', color: '#C5A059' },
            { y: 190, label: isEs ? 'Test Caracterización' : 'Char. Test (Lock)', color: '#22E584', highlight: true },
          ].map((target, idx) => (
            <g key={target.label}>
              <motion.path
                d={`M340 140 C 375 140, 380 ${target.y + 24}, 406 ${target.y + 24}`}
                stroke={target.color}
                strokeWidth="1.75"
                strokeDasharray="4 4"
                animate={{ strokeDashoffset: [0, -16] }}
                transition={{ duration: 1.5, delay: idx * 0.2, repeat: Infinity, ease: 'linear' }}
              />
              <rect
                x="408"
                y={target.y}
                width="142"
                height="48"
                rx="5"
                fill={target.highlight ? 'rgba(34,229,132,0.14)' : '#20242D'}
                stroke={target.color}
                strokeWidth={target.highlight ? '2' : '1.25'}
              />
              <text x="479" y={target.y + 28} textAnchor="middle" fill={target.highlight ? '#22E584' : '#E2E2E9'} fontSize="10.5" fontFamily="monospace" fontWeight={target.highlight ? 'bold' : 'normal'}>
                {target.label}
              </text>
            </g>
          ))}
        </svg>
      );

    /* 02.4 · AI Sees (Hypotheses) vs. Live Runtime (Evidence) */
    case '02.4':
      return (
        <svg viewBox="0 0 720 210" className="w-full h-auto max-h-[265px]" fill="none" aria-hidden="true">
          <rect x="14" y="16" width="318" height="178" rx="6" fill="#20242D" stroke="#22E584" strokeWidth="1.5" />
          <text x="173" y="46" textAnchor="middle" fill="#22E584" fontSize="12" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'LA IA VE (HIPÓTESIS)' : 'AI SEES (HYPOTHESES)'}
          </text>
          {[
            isEs ? 'Código fuente y diffs' : 'Source code & diffs',
            isEs ? 'Stack traces estáticos' : 'Static stack traces',
            isEs ? 'Patrones conocidos' : 'Known failure patterns',
          ].map((txt, i) => (
            <g key={txt}>
              <rect x="36" y={66 + i * 38} width="274" height="28" rx="4" fill="#12151B" />
              <text x="173" y={84 + i * 38} textAnchor="middle" fill="#E2E2E9" fontSize="11.5" fontFamily="sans-serif">
                {txt}
              </text>
            </g>
          ))}

          <rect x="388" y="16" width="318" height="178" rx="6" fill="#20242D" stroke="#C5A059" strokeWidth="1.5" />
          <text x="547" y="46" textAnchor="middle" fill="#C5A059" fontSize="12" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'SOLO VOS VES (EVIDENCIA)' : 'ONLY YOU SEE (EVIDENCE)'}
          </text>
          {[
            isEs ? 'DB en vivo y datos reales' : 'Live DB & dirty data',
            isEs ? 'Variables .env / secretos' : '.env vars / secrets',
            isEs ? 'Latencia y race conditions' : 'Network & race conditions',
          ].map((txt, i) => (
            <g key={txt}>
              <rect x="410" y={66 + i * 38} width="274" height="28" rx="4" fill="#12151B" />
              <text x="547" y={84 + i * 38} textAnchor="middle" fill="#E2E2E9" fontSize="11.5" fontFamily="sans-serif">
                {txt}
              </text>
            </g>
          ))}

          <circle cx="360" cy="105" r="18" fill="#12151B" stroke="#22E584" strokeWidth="1.5" />
          <text x="360" y="109" textAnchor="middle" fill="#22E584" fontSize="12" fontFamily="monospace" fontWeight="bold">
            VS
          </text>
        </svg>
      );

    /* 03.1 · PR Pre-Review Filter Gate (unique funnel coherent with Code Review) */
    case '03.1':
      return (
        <svg viewBox="0 0 560 280" className="w-full h-auto" fill="none" aria-hidden="true">
          {/* Unfiltered Diff */}
          <rect x="10" y="34" width="144" height="212" rx="6" fill="#20242D" stroke="#C5A059" strokeOpacity="0.55" />
          <text x="82" y="62" textAnchor="middle" fill="#C5A059" fontSize="12" fontFamily="monospace" fontWeight="bold">
            LOCAL DIFF
          </text>
          {[
            { y: 82, txt: isEs ? 'Bugs obvios' : 'Obvious bugs', warn: true },
            { y: 122, txt: isEs ? 'Desvíos de estilo' : 'Style drift', warn: true },
            { y: 162, txt: isEs ? 'Edge cases' : 'Edge cases', warn: true },
            { y: 202, txt: isEs ? 'Lógica & Diseño' : 'Logic & Design', warn: false },
          ].map((row) => (
            <g key={row.txt}>
              <rect x="22" y={row.y} width="120" height="28" rx="3" fill="#12151B" />
              <text x="82" y={row.y + 18} textAnchor="middle" fill={row.warn ? '#C5A059' : '#22E584'} fontSize="11.5" fontFamily="sans-serif">
                {row.txt}
              </text>
            </g>
          ))}

          {/* Arrow to Gate */}
          <motion.line
            x1="154"
            y1="140"
            x2="198"
            y2="140"
            stroke="#22E584"
            strokeWidth="2"
            strokeDasharray="4 4"
            animate={{ strokeDashoffset: [0, -16] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />

          {/* AI Pre-Review Gate */}
          <rect x="200" y="54" width="160" height="172" rx="6" fill="#22E584" fillOpacity="0.1" stroke="#22E584" strokeWidth="2" />
          <text x="280" y="84" textAnchor="middle" fill="#22E584" fontSize="12" fontFamily="monospace" fontWeight="bold">
            PRE-REVIEW GATE
          </text>
          <text x="280" y="106" textAnchor="middle" fill="#E2E2E9" fontSize="11.5" fontFamily="sans-serif">
            {isEs ? 'Autor + IA vs. AGENTS.md' : 'Author + AI vs. rules'}
          </text>
          <rect x="218" y="126" width="124" height="32" rx="4" fill="#12151B" />
          <text x="280" y="146" textAnchor="middle" fill="#C5A059" fontSize="11.5" fontFamily="monospace">
            {isEs ? '✕ Filtra ruido antes' : '✕ Filters noise early'}
          </text>
          <rect x="218" y="170" width="124" height="32" rx="4" fill="#12151B" />
          <text x="280" y="190" textAnchor="middle" fill="#22E584" fontSize="11.5" fontFamily="monospace">
            {isEs ? '✓ PR chico y limpio' : '✓ Small, clean PR'}
          </text>

          {/* Arrow to Human Review */}
          <motion.line
            x1="360"
            y1="140"
            x2="404"
            y2="140"
            stroke="#22E584"
            strokeWidth="2"
            strokeDasharray="4 4"
            animate={{ strokeDashoffset: [0, -16] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />

          {/* Human Review */}
          <rect x="406" y="74" width="144" height="132" rx="6" fill="#20242D" stroke="#22E584" strokeWidth="1.5" />
          <text x="478" y="108" textAnchor="middle" fill="#22E584" fontSize="12" fontFamily="monospace" fontWeight="bold">
            HUMAN REVIEW
          </text>
          <text x="478" y="136" textAnchor="middle" fill="#E2E2E9" fontSize="10.5" fontFamily="sans-serif">
            {isEs ? 'Arquitectura' : 'Architecture'}
          </text>
          <text x="478" y="158" textAnchor="middle" fill="#E2E2E9" fontSize="10.5" fontFamily="sans-serif">
            {isEs ? 'Dominio & Negocio' : 'Domain & Business'}
          </text>
          <text x="478" y="180" textAnchor="middle" fill="#E2E2E9" fontSize="10.5" fontFamily="sans-serif">
            {isEs ? 'Seguridad real' : 'Real Security'}
          </text>
        </svg>
      );

    /* 03.2 · Security Perimeter Split */
    case '03.2':
      return (
        <svg viewBox="0 0 720 210" className="w-full h-auto max-h-[265px]" fill="none" aria-hidden="true">
          <rect x="14" y="16" width="318" height="178" rx="6" fill="#20242D" stroke="#C5A059" strokeWidth="1.5" />
          <text x="173" y="46" textAnchor="middle" fill="#C5A059" fontSize="12" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'NUNCA EN PROMPTS' : 'NEVER IN PROMPTS'}
          </text>
          {['.env / API Keys', isEs ? 'PII / Datos reales' : 'PII / Prod dumps', isEs ? 'Cuentas gratuitas' : 'Free personal tiers'].map((t, i) => (
            <g key={t}>
              <rect x="36" y={66 + i * 38} width="274" height="28" rx="4" fill="#12151B" />
              <text x="173" y={84 + i * 38} textAnchor="middle" fill="#C5A059" fontSize="11.5" fontFamily="monospace">
                ✕ {t}
              </text>
            </g>
          ))}

          <line x1="360" y1="12" x2="360" y2="198" stroke="#22E584" strokeWidth="2" strokeDasharray="6 4" />

          <rect x="388" y="16" width="318" height="178" rx="6" fill="#22E584" fillOpacity="0.08" stroke="#22E584" strokeWidth="1.5" />
          <text x="547" y="46" textAnchor="middle" fill="#22E584" fontSize="12" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'ENTORNO SEGURO' : 'SAFE BOUNDARY'}
          </text>
          {[isEs ? 'Licencia Enterprise' : 'Enterprise isolation', '.gitignore / .aiignore', isEs ? 'Auditar dependencias' : 'Verify packages'].map((t, i) => (
            <g key={t}>
              <rect x="410" y={66 + i * 38} width="274" height="28" rx="4" fill="#12151B" />
              <text x="547" y={84 + i * 38} textAnchor="middle" fill="#22E584" fontSize="11.5" fontFamily="monospace">
                ✓ {t}
              </text>
            </g>
          ))}
        </svg>
      );

    /* 03.3 · Speed vs. Maintainability Dual-Curve (no invented percentage) */
    case '03.3':
      return (
        <svg viewBox="0 0 760 220" className="w-full h-auto max-h-[275px]" fill="none" aria-hidden="true">
          <line x1="60" y1="184" x2="700" y2="184" stroke="white" strokeOpacity="0.2" />
          <line x1="60" y1="22" x2="60" y2="184" stroke="white" strokeOpacity="0.2" />
          <text x="700" y="204" textAnchor="end" fill="#BACBBB" fontSize="12" fontFamily="monospace">
            {isEs ? 'TIEMPO / SPRINTS →' : 'TIME / SPRINTS →'}
          </text>
          <text x="48" y="34" textAnchor="end" fill="#BACBBB" fontSize="10.5" fontFamily="monospace">
            {isEs ? 'VALOR' : 'VALUE'}
          </text>

          {/* Bad curve */}
          <path d="M60 160 Q 190 28, 340 82 T 680 158" stroke="#C5A059" strokeWidth="3" strokeDasharray="6 5" />
          <text x="470" y="132" fill="#C5A059" fontSize="12" fontFamily="monospace" fontWeight="bold">
            {isEs ? '300 líneas en 10s → Deuda exponencial' : '300 lines in 10s → Exponential debt'}
          </text>

          {/* Good curve */}
          <path d="M60 165 Q 280 116, 680 38" stroke="#22E584" strokeWidth="3" />
          <text x="450" y="42" fill="#22E584" fontSize="12" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'Código simple + Reuso del repo' : 'Simple code + Repo reuse'}
          </text>
        </svg>
      );

    /* 03.4 · Ownership Cycle */
    case '03.4':
    /* 02.1 · Code / Diff -> AI Draft -> Validated Dev Docs */
    case '02.1':
      return (
        <svg viewBox="0 0 720 215" className="w-full h-auto max-h-[265px]" fill="none" aria-hidden="true">
          {/* Left source inputs */}
          {[
            { y: 24, code: '01', label: isEs ? 'Código & Diff del PR' : 'Code & PR Diff' },
            { y: 88, code: '02', label: isEs ? 'Endpoints & Contratos' : 'Endpoints & Contracts' },
            { y: 152, code: '03', label: isEs ? 'Decisiones técnicas' : 'Technical Decisions' },
          ].map((src, i) => (
            <g key={src.code}>
              <motion.path
                d={`M 210 ${src.y + 20} C 260 ${src.y + 20}, 265 108, 300 108`}
                stroke="#22E584"
                strokeOpacity="0.65"
                strokeWidth="1.8"
                strokeDasharray="5 4"
                animate={{ opacity: [0.45, 0.95, 0.45] }}
                transition={{ duration: 2.2, delay: i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <rect x="20" y={src.y} width="190" height="40" rx="5" fill="#20242D" stroke="#22E584" strokeOpacity="0.55" />
              <text x="36" y={src.y + 24} fill="#22E584" fontSize="12" fontFamily="monospace" fontWeight="bold">
                {src.code}
              </text>
              <text x="62" y={src.y + 24} fill="#E2E2E9" fontSize="12" fontFamily="monospace">
                {src.label}
              </text>
            </g>
          ))}

          {/* Center AI Drafting Hub */}
          <motion.polygon
            points="360,54 416,86 416,130 360,162 304,130 304,86"
            fill="#12151B"
            stroke="#C5A059"
            strokeWidth="2"
            animate={{ scale: [0.98, 1.03, 0.98] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '360px 108px' }}
          />
          <text x="360" y="103" textAnchor="middle" fill="#C5A059" fontSize="12" fontFamily="monospace" fontWeight="bold">
            {isEs ? 'IA' : 'AI'}
          </text>
          <text x="360" y="120" textAnchor="middle" fill="#E2E2E9" fontSize="11.5" fontFamily="monospace">
            {isEs ? 'BORRADOR' : 'DRAFT'}
          </text>

          {/* Right validated documentation outputs */}
          {[
            { y: 24, label: isEs ? 'Guía / README claro' : 'Clear Guide / README', accent: '#22E584' },
            { y: 88, label: isEs ? 'Ejemplos Request/Resp' : 'Request/Resp Examples', accent: '#22E584' },
            { y: 152, label: isEs ? 'Revisión humana final' : 'Human Final Validation', accent: '#C5A059' },
          ].map((out, i) => (
            <g key={out.label}>
              <motion.path
                d={`M 420 108 C 455 108, 460 ${out.y + 20}, 500 ${out.y + 20}`}
                stroke={out.accent}
                strokeOpacity="0.7"
                strokeWidth="1.8"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.2, delay: i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <rect x="500" y={out.y} width="200" height="40" rx="5" fill="#20242D" stroke={out.accent} strokeOpacity="0.75" />
              <text x="600" y={out.y + 24} textAnchor="middle" fill="#E2E2E9" fontSize="12" fontFamily="monospace">
                {out.label}
              </text>
            </g>
          ))}
        </svg>
      );

    /* 02.5 · CI/CD Pipeline: PR -> Read-Only AI Summary -> Deterministic Gates -> Human Deploy */
    case '02.5':
      return (
        <svg viewBox="0 0 720 210" className="w-full h-auto max-h-[265px]" fill="none" aria-hidden="true">
          {/* Pipeline backbone */}
          <line x1="90" y1="95" x2="630" y2="95" stroke="#22E584" strokeOpacity="0.3" strokeWidth="2" />
          <motion.line
            x1="90"
            y1="95"
            x2="630"
            y2="95"
            stroke="#22E584"
            strokeWidth="2.5"
            strokeDasharray="10 10"
            animate={{ strokeDashoffset: [0, -40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
          />

          {[
            {
              x: 22,
              code: '01',
              title: isEs ? 'PR & Diff' : 'PR & Diff',
              sub: isEs ? 'Cambio acotado' : 'Scoped change',
              color: '#BACBBB',
            },
            {
              x: 192,
              code: '02',
              title: isEs ? 'Resumen IA' : 'AI Summary',
              sub: isEs ? 'Solo lectura / Riesgos' : 'Read-only / Risks',
              color: '#C5A059',
            },
            {
              x: 362,
              code: '03',
              title: isEs ? 'Gates CI' : 'CI Gates',
              sub: isEs ? 'Tests · Lint · Build' : 'Tests · Lint · Build',
              color: '#22E584',
            },
            {
              x: 532,
              code: '04',
              title: isEs ? 'Merge Humano' : 'Human Merge',
              sub: isEs ? 'Aprobación y Deploy' : 'Sign-off & Deploy',
              color: '#22E584',
            },
          ].map((stage) => (
            <g key={stage.code}>
              <rect
                x={stage.x}
                y="46"
                width="160"
                height="98"
                rx="6"
                fill="#20242D"
                stroke={stage.color}
                strokeOpacity="0.75"
                strokeWidth="1.5"
              />
              <text x={stage.x + 16} y="70" fill={stage.color} fontSize="12" fontFamily="monospace" fontWeight="bold">
                {stage.code}
              </text>
              <text x={stage.x + 16} y="96" fill="#E2E2E9" fontSize="13.5" fontFamily="monospace" fontWeight="bold">
                {stage.title}
              </text>
              <text x={stage.x + 16} y="120" fill="#BACBBB" fontSize="12" fontFamily="monospace">
                {stage.sub}
              </text>
            </g>
          ))}

          {/* Bottom safety bar */}
          <rect x="192" y="166" width="500" height="28" rx="4" fill="#12151B" stroke="#C5A059" strokeOpacity="0.45" />
          <text x="442" y="184" textAnchor="middle" fill="#C5A059" fontSize="12" fontFamily="monospace">
            {isEs
              ? 'REGLA DE ORO: IA INFORMA · CHECKS DETERMINISTAS BLOQUEAN · HUMANO APRUEBA'
              : 'GOLDEN RULE: AI INFORMS · DETERMINISTIC CHECKS BLOCK · HUMAN APPROVES'}
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 720 210" className="w-full h-auto max-h-[265px]" fill="none" aria-hidden="true">
          <circle cx="360" cy="105" r="68" stroke="#22E584" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="360" cy="105" r="38" fill="#22E584" fillOpacity="0.12" stroke="#22E584" strokeWidth="2" />
          <text x="360" y="101" textAnchor="middle" fill="#22E584" fontSize="12" fontFamily="monospace" fontWeight="bold">
            100%
          </text>
          <text x="360" y="117" textAnchor="middle" fill="#E2E2E9" fontSize="11.5" fontFamily="monospace">
            OWNERSHIP
          </text>

          {[
            { x: 60, y: 24, label: isEs ? '01 · Contexto en repo' : '01 · Repo context' },
            { x: 480, y: 24, label: isEs ? '02 · Pre-review autor' : '02 · Author pre-review' },
            { x: 60, y: 146, label: isEs ? '03 · Cero secretos' : '03 · Zero secrets' },
            { x: 480, y: 146, label: isEs ? '04 · Commit humano' : '04 · Human commit' },
          ].map((node) => (
            <g key={node.label}>
              <rect x={node.x} y={node.y} width="180" height="40" rx="5" fill="#20242D" stroke="#22E584" strokeOpacity="0.6" />
              <text x={node.x + 90} y={node.y + 24} textAnchor="middle" fill="#E2E2E9" fontSize="11.5" fontFamily="monospace">
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      );
  }
};

export const PainsContextDiagram: React.FC<{ lang: Lang }> = ({ lang }) => {
  const isEs = lang === 'es';
  const leftNodes = [
    { y: 26, code: '01', label: isEs ? 'Uso disperso' : 'Isolated usage' },
    { y: 78, code: '02', label: isEs ? 'Cuellos en PRs' : 'PR bottlenecks' },
    { y: 130, code: '03', label: isEs ? 'Incidentes lentos' : 'Slow incidents' },
    { y: 182, code: '04', label: isEs ? 'Desvío al estimar' : 'Estimation drift' },
  ];
  const rightPillars = [
    { y: 38, code: '01', label: isEs ? 'CRITERIO COMÚN' : 'SHARED JUDGMENT' },
    { y: 104, code: '02', label: isEs ? 'FLUJOS REALES' : 'REAL WORKFLOWS' },
    { y: 170, code: '03', label: isEs ? 'ACUERDOS DE EQUIPO' : 'TEAM AGREEMENTS' },
  ];

  return (
    <svg viewBox="0 0 740 246" className="w-full h-auto max-h-[260px]" fill="none" aria-hidden="true">
      {/* Friction lines converging to central Workshop Hex */}
      {leftNodes.map((n, i) => (
        <motion.path
          key={n.code}
          d={`M 206 ${n.y + 19} C 268 ${n.y + 19}, 280 123, 322 123`}
          stroke="#C5A059"
          strokeOpacity="0.6"
          strokeWidth="1.75"
          strokeDasharray="5 4"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: [0.45, 0.9, 0.45] }}
          transition={{
            pathLength: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
            opacity: { duration: 2.2, delay: i * 0.15, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      ))}

      {/* Left friction nodes */}
      {leftNodes.map((n) => (
        <g key={n.code}>
          <rect
            x="16"
            y={n.y}
            width="190"
            height="38"
            rx="5"
            fill="#20242D"
            stroke="#C5A059"
            strokeOpacity="0.55"
          />
          <text x="32" y={n.y + 23} fill="#C5A059" fontSize="12" fontFamily="monospace" fontWeight="bold">
            {n.code}
          </text>
          <text x="58" y={n.y + 23} fill="#E2E2E9" fontSize="12" fontFamily="monospace">
            {n.label}
          </text>
        </g>
      ))}

      {/* Central Transformation Hex Hub */}
      <motion.polygon
        points="370,66 418,94 418,152 370,180 322,152 322,94"
        fill="#12151B"
        stroke="#22E584"
        strokeWidth="2"
        animate={{ scale: [0.98, 1.03, 0.98] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '370px 123px' }}
      />
      <polygon
        points="370,78 408,100 408,146 370,168 332,146 332,100"
        fill="#22E584"
        fillOpacity="0.1"
        stroke="#22E584"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <text x="370" y="119" textAnchor="middle" fill="#22E584" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
        WORKSHOP
      </text>
      <text x="370" y="135" textAnchor="middle" fill="#BACBBB" fontSize="9.5" fontFamily="monospace">
        {isEs ? 'BASE COMÚN' : 'BASELINE'}
      </text>

      {/* Emerald output lines to 3 team pillars */}
      {rightPillars.map((p, i) => (
        <motion.path
          key={p.code}
          d={`M 418 123 C 466 123, 474 ${p.y + 21}, 524 ${p.y + 21}`}
          stroke="#22E584"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0.5 }}
          animate={{ pathLength: 1, opacity: [0.6, 1, 0.6] }}
          transition={{
            pathLength: { duration: 0.6, delay: 0.2 + i * 0.1, ease: 'easeOut' },
            opacity: { duration: 2, delay: 0.2 + i * 0.15, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      ))}

      {/* Right team pillars */}
      {rightPillars.map((p) => (
        <g key={p.code}>
          <rect
            x="524"
            y={p.y}
            width="200"
            height="42"
            rx="5"
            fill="#12151B"
            stroke="#22E584"
            strokeOpacity="0.7"
          />
          <circle cx="542" cy={p.y + 21} r="4" fill="#22E584" />
          <text x="556" y={p.y + 25} fill="#E2E2E9" fontSize="11.5" fontFamily="monospace" fontWeight="bold">
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
};
