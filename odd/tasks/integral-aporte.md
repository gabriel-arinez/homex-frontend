# Integral intelligent contribution evolution

Objective: implement the user's HOMEX semantic, projection, acoustic-evaluation and HITL requirements across three candidate repositories without production changes.
Branch chain: local cumulative candidates — frontend04-acoustic-reference, backend06-service-inputs/041, frozen NLP04-colors/038 plus NLP05-relations/041. Delivery: `auto-chain`, approved `feature-branch-chain`; candidate-only push authorized; no PR, merge or deployment authorized.
Verification: deterministic RED/GREEN regressions, existing repository suites, real local services/browser, exact-candidate CI when separately authorized; never infer passing results.

## Specs

The following requirement anchors quote the user's wording. The complete original request is retained verbatim in L1; these anchors do not narrow its scope.

- S1: "Mantener estable producción. Trabajar en ramas candidatas, preservar datos históricos y no actualizar Docker ni fusionar sin aceptación."
- S2: "Corregir `run_eval_a_b.py`: `AsrService` dispone de `transcribe()`, no de `transcribe_file()`." "No ocultar fallos de una etapa mediante resultados alternativos no identificados." "Conservar la línea base anterior sin sobrescribirla. Distinguir resultados originales, corregidos y nuevas evaluaciones."
- S3: "Corregir `run_frontend_eval.ts`: `buildFurnitureTranscriptEvidence()` recibe `transcript`, `proposal`, `pendientes`, `candidatos` y `humanReviews`." "Separar `case_id`, `capture_id`, `candidate_id` y `pending_id` para evitar que se sobrescriban durante la exportación."
- S4: "Resolver automáticamente el precio sin modalidad explícita cuando la cantidad comercial dictada sea uno, exista un único importe válido y no haya descuentos, contradicciones u otras condiciones que afecten la equivalencia." "Conservar la procedencia inferida de la modalidad sin afirmar que se dictó expresamente un precio unitario."
- S5: "Corregir CTRL-05_DESCUENTO: «10 por ciento» se clasifica actualmente como DIMENSION y genera MISSING_AXIS." "No utilizar la eliminación de la ambigüedad aritmética para suprimir controles necesarios frente a importes acústicamente inciertos."
- S6: "Implementar segmentación contextual generalizada" "Preservar el texto original y sus offsets." "No introducir excepciones basadas en identificadores del corpus ni en frases completas memorizadas."
- S7: "Regularizar colores y condiciones adicionales" "Solicitar revisión solamente cuando exista una incertidumbre, contradicción o decisión comercial real."
- S8: "Mejorar relaciones semánticas y ámbitos" "No permitir que «jalador metálico» convierta una puerta en metálica ni elimine la melamina del mueble." "Utilizar la matriz de los 22 muebles MP-0080 a MP-0101 como conjunto obligatorio de regresión."
- S9: "Regularizar dimensiones y espesores" "Si valor, eje y propietario están reconocidos, no exigir su reintroducción para confirmar una unidad." "Corregir la incompatibilidad entre `propuesta.operandos` y `propuesta.ejes`."
- S10: "Regularizar catálogo y alcance del motor" "No crear automáticamente tipos ni asignar categorías incompatibles." "No ampliar el alcance del motor sin justificación ni convertir abstenciones correctas en falsos positivos."
- S11: "Regularizar la proyección y el contrato HITL" "No fabricar evidencia para datos realmente ausentes." "Establecer una política autoritativa y compartida de gravedad y bloqueo." "Mantener la trazabilidad y validación de las decisiones humanas, incluyendo identificadores históricos."
- S12: "Completar la experiencia Human-in-the-Loop" "Unificar `criticalPending`, `bloqueante`, estados de navegación, revisión final y habilitación del guardado." "Comprobar todos los escenarios mediante navegador real y no solamente funciones auxiliares."
- S13: "Investigar el reconocimiento acústico de datos críticos" "Verificar lo efectivamente pronunciado antes de atribuir una discrepancia al modelo." "Mantener Faster-Whisper Small CPU/int8 salvo que una comparación controlada justifique otra configuración o modelo." "Cualquier cambio acústico debe evaluarse independientemente de los cambios semánticos."
- S14: "Todos los defectos confirmados de la auditoría deben contar con una corrección y una prueba específica." "No afirmar precisión universal del 100%." "Ejecutar CI completo sobre las revisiones candidatas exactas."
- S15: "Si se modifica el paquete NLP, utilizar una versión nueva inequívoca, preferentemente 0.1.36 si está disponible." "Entregar un expediente consolidado en `~/Descargas/HOMEX_Evolucion_Integral_Aporte.zip`." "No actualizar producción, Docker, Cloudflare ni homex-deploy."
- S16: "ve documentando tu avance, en caso de que se te acaben los créditos se sepa desde donde continuar."

## Tasks

| ID  | Specs        | Unit                                                       | Route                                                 | Status                                                                                | Commit / evidence                                                                                                         |
| --- | ------------ | ---------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| T1  | S1,S2,S3,S16 | Preserve baseline and record integrity                     | inline                                                | baseline preserved; declared corpus inventoried                                       | initial-integrity.json; input-inventory-001.json; no universal-host coverage claim                                        |
| T2  | S2           | Effective-service evaluator and explicit stage failures    | delegated: independent evaluator units                | implemented; full158 execution completed                                              | backend85677d9; canonical transcribe/temp copies; no direct-model fallback                                                |
| T3  | S3           | Frontend evidence evaluator and separate identities        | delegated: independent evaluator units                | implemented; helper replay verified, not browser                                      | frontendef347033/e6f92a452; corrected replay76: 46proposal/30abstention/0instrument errors                                |
| T4  | S2,S14       | Comparisons, complete declared audio, semantic references  | inline plus bounded map/independent comparison writer | partial: comparison/preparation done; semantic references open                        | backend8ec8805/f3c69bf;158prepared (157copies+1declared derivative); full158ASR completed                                 |
| T5  | S4,S5        | Monetary semantics and acoustic-risk separation            | inline                                                | partial: quantity-one/percentage/correction guards implemented                        | NLPf734457/d095d61; decimal negatives verified; currency and acoustic policy remain open                                  |
| T6  | S6,S7        | Context segmentation, colors and conditions                | inline plus independent color writer                  | partial: bounded color-choice contradiction fixed                                     | NLP8b8d6f5/038; generalized segmentation/conditions/recovery remain open                                                  |
| T7  | S8           | Component/material/accessory scope and quantities          | inline plus bounded mapper/verifier                   | partial: singular handles/material links fixed                                        | NLP5154ae5/039 consumed; ce6c1e6 literal22matrix; frame041 committed/consumed; broader relations/distributions incomplete |
| T8  | S9,S11       | Structured dimensions/thickness, historical compatibility  | inline                                                | partial: known-axis unit confirmation verified; structured operand binding incomplete | frontend f417532; remaining shared/persisted dimension contract not completed                                             |
| T9  | S10          | Approved catalog equivalents and supported flows           | inline                                                | pending                                                                               | no automatic category creation; migration-only evaluation catalog is not production catalog                               |
| T10 | S11          | Evidence, typed actions, severity and human decisions      | inline                                                | pending                                                                               | shared-contract risk; prior035decision compatibility already tested as regression                                         |
| T11 | S9,S12       | Typed HITL, reactive states and browser                    | inline                                                | partial: readable price/discount evidence labels                                      | frontend e6f92a452; actual browser/controls/navigation/save invariants pending                                            |
| T12 | S13          | Critical audio and controlled acoustic evaluation          | inline; long runs delegated                           | partial: critical service/segments/human price reference; full158 completed           | MP0087spoken3200human versus ASR13200; PIS0009speech unverified; no calibrated confidence signal                          |
| T13 | S14          | Full local stack, persistence/reopen and exact CI          | bounded verification delegates                        | partial: real PostgreSQL suites; remaining services/browser/CI open                   | backend041 full975passed; final stack/remote checks recorded in final-close                                               |
| T14 | S15,S16      | Versions, wheels, integrity, reproducibility and final ZIP | inline                                                | partial: candidate038/039 wheel identities verified                                   | wheel008041 installed/verified;040 superseded; final delivery in final-close                                              |

## Log

### L1 — Original request (verbatim)

```text
# HOMEX — Evolución integral del aporte inteligente: semántica, proyección y Human-in-the-Loop

## 1. Objetivo y alcance

- Priorizar la utilidad real del aporte: capturar información mediante voz, interpretarla, autocompletar la ficha y permitir resolver exclusivamente las incertidumbres justificadas.
- Trabajar coordinadamente en `homex-nlp`, `homex-backend` y `homex-frontend`.
- Utilizar como referencia los commits auditados: NLP `aec079e`, backend `ecd3966` y frontend `872da060`.
- La auditoría ya identificó las causas principales. No repetir investigaciones generales; reproducir únicamente los escenarios necesarios para implementar y verificar las soluciones.
- Mantener estable producción. Trabajar en ramas candidatas, preservar datos históricos y no actualizar Docker ni fusionar sin aceptación.

## 2. Regularizar los instrumentos de evaluación

- Corregir `run_eval_a_b.py`: `AsrService` dispone de `transcribe()`, no de `transcribe_file()`. Los 38 registros anteriores utilizaron una transcripción directa del modelo después de fallar la llamada al servicio.
- Procesar las capturas utilizando el flujo efectivo de HOMEX, incluidos los mecanismos de validación, normalización y tratamiento de errores aplicables.
- No ocultar fallos de una etapa mediante resultados alternativos no identificados.
- Corregir `run_frontend_eval.ts`: `buildFurnitureTranscriptEvidence()` recibe `transcript`, `proposal`, `pendientes`, `candidatos` y `humanReviews`. La llamada actual genera `transcript.trim is not a function` en los 76 registros.
- Exportar correctamente las evidencias visuales, segmentos, categorías, estados y mensajes.
- Separar `case_id`, `capture_id`, `candidate_id` y `pending_id` para evitar que se sobrescriban durante la exportación.
- Corregir las rutas utilizadas para comparar tipos y propuestas.
- Verificar el inventario de todas las ingestas, no solamente los 38 casos del lote 02. Recuperar las grabaciones históricas disponibles.
- Registrar hashes de audios, guiones, modelo, wheel instalado, configuración, catálogo, commits completos y estado de los repositorios.
- Conservar la línea base anterior sin sobrescribirla. Distinguir resultados originales, corregidos y nuevas evaluaciones.

## 3. Regularizar la semántica monetaria

- Resolver automáticamente el precio sin modalidad explícita cuando la cantidad comercial dictada sea uno, exista un único importe válido y no haya descuentos, contradicciones u otras condiciones que afecten la equivalencia.
- Conservar la procedencia inferida de la modalidad sin afirmar que se dictó expresamente un precio unitario.
- El expediente contiene 34 pendientes de este tipo correspondientes a 17 casos procesados en audio y texto.
- Mantener la revisión de modalidad cuando la cantidad sea mayor que uno y no exista información suficiente.
- Utilizar la moneda de la cabecera de la proforma cuando no se dicte una moneda y el contexto sea válido.
- Si coincide la moneda dictada con la proforma, no solicitar confirmación monetaria innecesaria.
- Si existe incompatibilidad, indicar cómo corregirla. No convertir importes ni modificar la moneda de la proforma automáticamente.
- Regularizar precios totales, unitarios, rectificaciones y valores alternativos. Aplicar las reglas existentes de aritmética decimal, descuentos y redondeos.
- Corregir CTRL-05_DESCUENTO: «10 por ciento» se clasifica actualmente como DIMENSION y genera MISSING_AXIS.
- Separar descuentos porcentuales de dimensiones. Representarlos fielmente y convertirlos al descuento monetario existente únicamente cuando la base de cálculo esté inequívocamente definida.
- Incorporar controles de escala monetaria y errores de transcripción sin inventar precios ni utilizar rangos comerciales no respaldados.
- Caso crítico MP-0087: Bs 3.200 en el guion frente a Bs 13.200 en la transcripción. Investigar la grabación y utilizarlo como prueba de riesgo monetario.
- No utilizar la eliminación de la ambigüedad aritmética para suprimir controles necesarios frente a importes acústicamente inciertos.

## 4. Implementar segmentación contextual generalizada

- Reducir la dependencia de puntos y comas introducidos por Whisper.
- Distinguir cambios de cláusula, conectores, enumeraciones, ámbito estructural, negaciones y rectificaciones.
- Evitar que una cláusula de color absorba garantías, instalación, traslado o precio.
- Diferenciar cantidades comerciales, cantidades internas, distribución, porcentajes, unidades físicas, capacidades, duraciones y valores monetarios.
- Reconocer variantes con números escritos en palabras, cifras, unidades mixtas y puntuación irregular.
- Preservar el texto original y sus offsets.
- No introducir excepciones basadas en identificadores del corpus ni en frases completas memorizadas.

## 5. Regularizar colores y condiciones adicionales

- Corregir el conflicto entre SELECCION_COLOR y COLOR_NO_RESUELTO en `furniture_knowledge.py`.
- Aceptar expresiones equivalentes a «color a elección» con singular, plural, puntuación y conectores válidos.
- Evitar que una expresión aceptada genere simultáneamente un candidato contradictorio.
- Representar colores simples, combinaciones y descripciones genéricas, conservando información literal cuando no exista un código específico.
- No asignar arbitrariamente un color concreto a descripciones genéricas.
- Generalizar el reconocimiento de garantías utilizando el lector numérico existente, incluyendo meses, años, cantidades y cobertura.
- Separar garantía, entrega, traslado, instalación, procedencia, plazos y condiciones según diseño.
- Conservar las condiciones explícitas válidas como información no bloqueante.
- Solicitar revisión solamente cuando exista una incertidumbre, contradicción o decisión comercial real.
- Corregir la recuperación léxica para que el valor normalizado se utilice coherentemente en la propuesta, los campos, las evidencias y la decisión humana.

## 6. Mejorar relaciones semánticas y ámbitos

- Revisar `semantics.py`, `compositions.py`, `rules.py` y `furniture_knowledge.py`.
- Sustituir asociaciones basadas exclusivamente en proximidad y límites de oración por relaciones contextuales.
- Diferenciar material general, material de componente, material de accesorio, recubrimiento, acabado y decoración.
- No permitir que «jalador metálico» convierta una puerta en metálica ni elimine la melamina del mueble.
- No tratar melamina, vidrio y aluminio como contradictorios cuando pertenecen a partes diferentes.
- Asociar correctamente rieles, jaladores, cerraduras, ruedas, luminarias, pasacables y tapacantos.
- No asociar accesorios al último componente mencionado cuando exista un cambio de ámbito.
- Preservar cantidades internas, subconjuntos, distribuciones y relaciones de pertenencia.
- MP-0090: tres cajones incluyen dos papeleros y un archivador; no son seis piezas independientes.
- MP-0087: seis cajones distribuidos tres por lado.
- MP-0080: cuatro cajones del gabinete inferior.
- Conservar funciones, ubicación, movilidad, ajustes, acabados y demás especificaciones explícitas.
- Aprovechar las estructuras técnicas existentes y extenderlas solamente cuando resulte necesario.
- Evitar duplicar componentes y accesorios para representar la misma información.
- No eliminar información reconocida al consolidar entidades.
- Utilizar la matriz de los 22 muebles MP-0080 a MP-0101 como conjunto obligatorio de regresión.

## 7. Regularizar dimensiones y espesores

- Representar cada dimensión de componente de forma independiente mediante eje, valor, unidad, destino, procedencia y evidencias.
- Sustituir el campo único de texto para dimensiones de piezas por un editor estructurado compatible con el diseño actual.
- Mantener compatibilidad con dimensiones históricas y consumidores de datos técnicos.
- Precompletar sugerencias reconocidas, sin considerarlas confirmadas hasta que corresponda.
- Solicitar únicamente la información realmente incierta.
- Si valor, eje y propietario están reconocidos, no exigir su reintroducción para confirmar una unidad.
- Diferenciar unidades explícitas, compartidas por enumeración, inferidas y desconocidas.
- No aplicar inferencias de unidad como datos explícitos.
- Corregir la incompatibilidad entre `propuesta.operandos` y `propuesta.ejes`.
- Sustituir la validación de DIMENSIONES_NUEVAS basada exclusivamente en cantidad de medidas modificadas por correspondencia de operandos y decisiones humanas.
- Conservar los espesores múltiples cuando su distribución sea incierta.
- Evitar sugerencias incompatibles, sobrescrituras silenciosas y asignaciones ficticias.
- Mantener las mejoras de geometrías en L y extender los controles a otras geometrías soportadas.

## 8. Regularizar catálogo y alcance del motor

- Diferenciar tipo reconocido, tipo disponible y tipo no reconocido.
- Auditar el catálogo activo y los sinónimos comerciales autorizados.
- Incorporar equivalencias justificadas para cocineta, atril, estación de trabajo, recepción, cubo móvil, aguatero y demás tipos observados, únicamente cuando correspondan a categorías aprobadas.
- No crear automáticamente tipos ni asignar categorías incompatibles.
- Corregir nombres comerciales con concordancia singular/plural, incluyendo «Mesa circulares».
- Regularizar el alcance de muebles a pedido frente a productos de catálogo.
- Investigar SIL-0032, que genera una propuesta incompleta de sillón ejecutivo mientras otros casos SIL son excluidos.
- Evaluar sillas, pisos y otros productos mediante los flujos realmente soportados.
- No ampliar el alcance del motor sin justificación ni convertir abstenciones correctas en falsos positivos.

## 9. Regularizar la proyección y el contrato HITL

- Corregir `proyeccion_prf03.py`, serializadores, validadores, contratos y consumidores.
- Utilizar los valores normalizados cuando corresponda y conservar el valor original.
- Diferenciar entidades, relaciones, información adicional, sugerencias, conflictos y resoluciones humanas.
- Incorporar evidencia real a MISSING_UNIT, ESPECIFICACION, COLOR_NO_RESUELTO, RECUPERACION_LEXICA y CONFLICTING_VALUES.
- Actualmente estas cinco familias concentran los 103 pendientes sin identificadores de evidencia.
- No fabricar evidencia para datos realmente ausentes.
- Mantener identificadores semánticos estables, destinos precisos y acciones tipadas.
- Evitar depender del contenido del mensaje para determinar el comportamiento.
- Consolidar observaciones por necesidad semántica, no solamente por texto o código.
- Diferenciar los conflictos de ámbito de los conflictos entre valores realmente incompatibles.
- Regularizar el tratamiento de ROL_MATERIAL: 46 candidatos UNRESOLVED corresponden a esta etiqueta. No equiparar automáticamente incertidumbre especializada con ausencia de material.
- Establecer una política autoritativa y compartida de gravedad y bloqueo.
- Mantener la trazabilidad y validación de las decisiones humanas, incluyendo identificadores históricos.

## 10. Completar la experiencia Human-in-the-Loop

- Mantener la identidad visual de HOMEX.
- Utilizar controles específicos para cada tipo de revisión.
- Implementar confirmaciones directas de unidades, dimensiones, espesores y valores sugeridos cuando los destinos sean conocidos.
- Para precios ambiguos reales, presentar opciones explícitas de unitario y total con su efecto monetario.
- Permitir corregir valores sin reintroducir información innecesariamente.
- No mostrar botones de descarte para datos obligatorios cuando el descarte no sea válido.
- Deshabilitar acciones sin precondiciones satisfechas.
- Mostrar mensajes breves, comprensibles y asociados al campo correspondiente.
- Unificar `criticalPending`, `bloqueante`, estados de navegación, revisión final y habilitación del guardado.
- Corregir indicadores como «Importe listo» cuando existe un pendiente comercial.
- Diferenciar estados completado, informativo, sugerido, por confirmar, conflicto, error y resuelto.
- Garantizar que los resaltados reflejen la información y su estado real.
- Comprobar desplegables nativos y personalizados, navegación, foco, reordenamientos y actualizaciones reactivas.
- Resolver interferencias residuales de `vVoiceFields` sin introducir regresiones.
- Mantener acciones alineadas y una distribución responsive consistente.
- Comprobar todos los escenarios mediante navegador real y no solamente funciones auxiliares.

## 11. Investigar el reconocimiento acústico de datos críticos

- Utilizar el servicio ASR correcto y conservar sus metadatos efectivos.
- Investigar MP-0087, PIS-0009 y demás discrepancias numéricas relevantes.
- Verificar lo efectivamente pronunciado antes de atribuir una discrepancia al modelo.
- Estudiar segmentación, normalización numérica y recuperación léxica.
- Evaluar mecanismos de revisión de fragmentos acústicos críticos y, cuando resulte viable, retranscripción selectiva.
- No interpretar `avg_logprob` como una probabilidad de exactitud de un precio ni fijar umbrales arbitrarios sin validación.
- No reemplazar automáticamente importes o unidades utilizando valores del guion de referencia.
- Mantener Faster-Whisper Small CPU/int8 salvo que una comparación controlada justifique otra configuración o modelo.
- Cualquier cambio acústico debe evaluarse independientemente de los cambios semánticos.

## 12. Evaluación y pruebas obligatorias

- Preparar referencias semánticas verificadas para los campos explícitos, relaciones y pendientes esperados.
- Utilizar los guiones originales, transcripciones reales, variantes de puntuación y entradas históricas disponibles.
- Mantener casos independientes reservados para evaluar generalización.
- Reproducir los nueve controles diagnósticos y ampliar las pruebas monetarias, semánticas y acústicas pertinentes.
- Comprobar conservación de información, precisión de entidades, asociaciones, autocompletado, revisión, persistencia e intervenciones humanas.
- No utilizar generación de propuestas ni reducción de pendientes como sustitutos de exactitud.
- Probar todos los defectos mediante casos RED/GREEN, incluyendo controles negativos.
- Ejecutar pruebas reales del sistema completo con PostgreSQL, Redis, Celery, backend y frontend.
- Procesar audio real, texto limpio, confirmar sugerencias, corregir conflictos, guardar y reabrir.
- Verificar las fichas persistidas contra sus referencias semánticas.
- Acreditar el funcionamiento de todas las familias de pendientes, no solamente MP-0094.
- Mantener compatibilidad con fichas históricas, captura de catálogo y creación manual.
- Ejecutar CI completo sobre las revisiones candidatas exactas.

## 13. Criterios de aceptación

- Todos los defectos confirmados de la auditoría deben contar con una corrección y una prueba específica.
- Cero pérdida de información explícita en los casos conocidos aprobados.
- Cero asociaciones incorrectas introducidas para evitar pendientes.
- Cero descuentos interpretados como dimensiones.
- Cero falsas contradicciones causadas por materiales de accesorios en los escenarios evaluados.
- Cero advertencias de color a elección provocadas únicamente por puntuación.
- Cero revisiones monetarias de modalidad innecesarias para cantidad uno en condiciones aritméticamente equivalentes.
- Cero modificaciones silenciosas de precios o unidades.
- Cero observaciones sin evidencia cuando exista una evidencia textual identificable.
- Cero contradicciones entre estados de revisión, indicadores y guardado en los escenarios probados.
- Cero pérdidas de decisiones humanas durante la navegación, guardado y reapertura.
- Mejora verificable de la exactitud, cobertura y utilidad del aporte.
- No exigir que desaparezcan todas las observaciones: las incertidumbres auténticas deben mantenerse y poder resolverse correctamente.
- No afirmar precisión universal del 100%.

## 14. Versiones, entrega y publicación

- Si se modifica el paquete NLP, utilizar una versión nueva inequívoca, preferentemente 0.1.36 si está disponible.
- Actualizar artefactos, wheel, SHA-256, identificación de reglas, contratos y dependencias.
- Mantener los cambios en ramas candidatas hasta la aceptación del usuario.
- Entregar un expediente consolidado en `~/Descargas/HOMEX_Evolucion_Integral_Aporte.zip`.
- Incluir la matriz de hallazgos y correcciones, resultados comparativos completos, referencias semánticas, evidencias acústicas y visuales, respuestas API, fichas persistidas, pruebas y CI.
- Incorporar scripts reproducibles y manifiestos de integridad.
- Documentar las limitaciones, decisiones técnicas y comportamientos fuera del alcance.
- Entregar comandos seguros para sincronizar y verificar el ambiente de evaluación.
- No actualizar producción, Docker, Cloudflare ni homex-deploy.

El objetivo definitivo es que el encargado de tienda pueda utilizar la captura por voz para obtener una ficha comercial y técnica correcta, con el menor trabajo manual posible y sin sacrificar exactitud, trazabilidad ni seguridad comercial.
ve documentando tu avance, en caso de que se te acaben los créditos se sepa desde donde continuar.
```

### L2 — Workspace choice

User: "Utiliza homex-frontend como workspace de Engram para centralizar el contexto de esta tarea."

Resolved Engram project: `homex-frontend`; resolved directory `/home/gabriel/HOMEX/homex-frontend`. No authoritative registered runtime identity is available. Attributed Engram mutations, including the task mirror and session summary, are prohibited until the host restores registration. Mirror `odd/integral-aporte/tasks`: PENDING, not saved. Do not invent a session, call `mem_session_start`, or retry writes without an identity. `mem_review` was blocked by the host hook; no lifecycle state was changed.

### L3 — Verified initial state

- NLP: `aec079e1933e1dc3955645181118e76b981378fe`.
- Backend: `ecd3966d119fe1a1cdbd6b1143cf0979f97ec13c`.
- Frontend: `872da060d4e0a644d18b1f1a489a1465a2d09463`.
- All primary repositories were clean on `main` before this work. Only frontend has switched to `candidate/integral-aporte`; no source implementation has changed.
- Read-only explorer mapped the existing evaluation, not a new general audit. Parent spot-checked both harnesses and the consumer signature.
- Original scripts: `/home/gabriel/Descargas/HOMEX_Evaluacion_Exhaustiva/09_REPRODUCIBILIDAD/scripts/`.
- Original ASR harness invokes the private model directly, then the nonexistent service method, suppressing its exception. Those outputs cannot be treated as verified effective-service results.
- Original frontend harness passes an object cast to `any`; the actual function at `src/modules/capturas/voiceEvidence.ts:336` accepts five positional arguments. Current application call sites use the positional API.
- Evaluation archive audio-real rows contain `id`, `audio_path`, `guion_original`, `asr`, `resultado_nlp`, `proyeccion_backend`, and stage errors. Projection keys include `version_proyeccion`, `comercial`, `especificacion`, `pendientes`.
- Do not infer missing recordings from a bounded archive scan: recording availability is still unverified.

### L4 — Preserved original instruments

Artifact root: `/home/gabriel/Descargas/HOMEX_Evolucion_Integral_Aporte/`.
`baseline-original/` holds byte-identical copies of the three original evaluation/comparison scripts. `initial-integrity.json` records SHA-256, sizes, source/copy locations, full repository commits and initial status. Original scripts and historical evaluation results remain untouched. These are instrument-preservation records, not a full experiment manifest; audio/model/wheel/config/catalog inventory remains pending.

### L5 — Resume checkpoint / next action

No source fix, functional test, browser run, service startup, package change, commit, CI dispatch, remote operation, Docker change or deployment has occurred.

Before the next implementation commit, resolve the delivery chain strategy because the requested multi-repository evolution clearly exceeds 400 authored lines. Recommended: feature-branch chain, keeping the integrated feature off main until acceptance. Alternative: independent stacked slices targeting main, still without merging before acceptance. No PR creation/push is authorized by local development alone.

Then start T2/T3 with isolated RED reproductions, add candidate versions of the harnesses under version control (never overwrite originals), use a separate corrected-results directory, and verify service/projection DTOs rather than inventing adapters. Inspect canonical ASR invocation before changing the harness. Use existing local runners; do not download tooling with `npx --yes` implicitly. Keep test scratch outside the worktree.

Documentation-only checkpoint: RED is not applicable; structural readback and preserved-copy SHA-256 comparison are the proportional checks. Source-risk assessment and functional suites remain pending until there is an implementation candidate.

### L6 — Approved chain and first implementation batch

User: "Acepto organizar el desarrollo como una cadena de ramas candidatas acumulativas."

Decision: accumulate candidate slices with no production update or merge. Frontend tracking branch remains `candidate/integral-aporte`, first slice is `candidate/integral-aporte-01-evaluation`. Backend first slice uses a fresh worktree based on its verified main (`ecd3966...`); the primary backend checkout stays untouched.

T2 and T3 are delegated together because they are independent evaluator behaviors, each with its own code/tests/docs and disjoint edit surfaces. Writers own no git operations, installs, global formatters or production access. Common identity invariant: `case_id` is corpus identity, `capture_id` is an explicit capture identity or null (not fabricated), candidate and pending identifiers remain separate from both. Corrected/new outputs must never overwrite original archives. Parent owns integration, reported-command spot checks and native assessment. Mirror remains pending due to absent registered runtime identity.

### L7 — Evaluator slice implementation and observed checks

T2 backend files (isolated worktree): `scripts/evaluation/run_eval_a_b.py`, its README, `tests/test_integral_evaluation.py`. Uses actual `AsrService.transcribe()` and a temporary byte-identical copy because that service deletes its input in `finally`, including validation failures. No private model fallback. ASR/NLP/projection errors are explicit and failed batches exit nonzero. `evaluation_id` is separate from explicit-or-null `capture_id`; original entity payloads and canonical `candidate_id` survive export. Original nine controls retained. Runner currently accepts the comma-delimited lote02 schema; historical manifest support remains T4. No full effective-ASR corpus run yet.

Observed RED: original `transcribe_file` raises AttributeError; identity correction reproduced 4 failures. Final parent spot check: 17 passed, ruff check passed. Existing non-DB ASR cache suite: writer reported 15 passed, parent did not repeat it. Backend full suite and real services remain pending.

T3 frontend files: `scripts/evaluation/run_frontend_eval.ts`, its README, `src/tests/prf04/frontend-evaluation.spec.ts`. Positional evidence API; archived B input recovered from the actual `request.texto`, never from a reference-script fallback. Stage failures cannot produce stale successful highlights. Explicit NLP NO_PROPOSAL produces `no_proposal`, not a furniture success or broken evaluator. Original candidate/pending payloads remain available.

Observed RED: object signature produced 6 failures; payload/error correction produced 3 failures; parent abstention regression produced 1 failure. Final parent focused tests: 14 passed. Final runner: `npm run check:all` passed (517 tests / 88 files, typecheck/lint/format), build-only passed, contract:check passed. Earlier lint and tracking-document formatting failures were fixed and rechecked. Browser, accessibility, real-stack integration, acoustic correctness and remote CI are NOT established by these checks.

Replay artifacts: `/home/gabriel/Descargas/HOMEX_Evolucion_Integral_Aporte/corrected-frontend-replay-002/`. Each mode has 38 rows: 23 with furniture evidence, 15 explicit NO_PROPOSAL abstentions, zero instrumentation errors. All 76 preserve complete transcript text through display segments. Original archive had 76 `transcript.trim is not a function` errors; original scripts remain hash-identical. `summary.json` records output/original SHA-256. Every row explicitly says frontend-only replay and `asr_verified: false`; this is NOT corrected acoustic evaluation. Intermediate replay001 is retained, including its misclassified missing-projection errors, not overwritten.

Native review switch is explicitly globally OFF. Initial required delegated-write assess failed closed on untracked-file declaration, not a candidate defect or proof of low risk; no native review lifecycle was started or mode changed. Parent will assess staged/committed candidate bytes. These new isolated instruments change no production APIs or behavior: Risk: none.

### L8 — Corpus location map, not yet a complete hashed inventory

Historical manifest `HOMEX_Guiones_Evaluacion_Voz/manifiesto.csv`: 120 cases, UTF-8 BOM/semicolon. Lote02 `HOMEX_Ingesta_Lote_02/manifiesto.csv`: 38 disjoint case IDs, comma delimiter. All 120 historical AAC and all 38 lote02 AAC are locally available. Primary historical WAV count is 119; missing SIL-0010.wav still has its AAC original. Never count derived copies as independent cases. The historical 120 and lote02 38 are different cases, not 158 verified semantic gold references. Reading scripts are explicitly not verified transcriptions by listening.

Critical originals located: `/home/gabriel/Descargas/HOMEX_Audios_Lote_02/MP-0087.aac` and `PIS-0009.aac`; categorized AAC/WAV copies exist. They have NOT been listened to or newly transcribed in this work. Installed backend package is NLP0.1.35; local Small model snapshot exists at `/home/gabriel/.cache/huggingface/hub/models--Systran--faster-whisper-small/snapshots/536b0662742c02347bc0e980a01041f333bce120`. No active model configuration or model accuracy claimed. Keep CPU/int8.

Commercial ingestion report roots v05/v06 report zero captures and no regular audio in their inspected storage archives. Those are not additional acoustic corpus cases. Full hash/config/catalog/model inventory and T4 historical-runner support remain pending.

### L9 — First commits and second slice routing

Frontend first evaluator slice: `ef34703339d6ed76d2b1f3f9c309fb531ac90080` (661 added lines including task document). Backend first evaluator slice: `85677d9a96c6e825247c03c105d890bd8a041aae` (496 added lines). These are local coherent instrument/test/docs units; no PR/push/merge occurred. They exceed the approximate 400-line planning heuristic; scripts/tests stay together. Before any future PR, make one cohesive slicing pass or explicitly request a size exception rather than deleting tests or minifying.

Staged candidate assessment succeeded after explicit staging: frontend medium/under_budget; backend high/process_boundary due to the read-only git metadata subprocess. Native review remains disabled/unmanaged because the user-owned global switch is OFF. No high-risk item1–6 is touched by these isolated new tools; no independent semantic verifier was added merely for the native tier.

Second slice: backend `candidate/integral-aporte-02-inventory` follows its evaluator commit, frontend tracking `candidate/integral-aporte-02-foundations` follows its evaluator commit, isolated NLP `.worktrees/integral-nlp` starts at the audited main under `candidate/integral-aporte-02-money`. T4 writer owns only backend evaluator/inventory scripts and tests; parent handles T5 NLP inline. These independent behaviors use disjoint files/repositories. NLP monetary contract changes, if made, require Risk:item3 verification before delivery; package/dependency changes additionally require item5. No production or deployment actions authorized.

### L10 — T4 instrument commit and hashed input inventory

Backend historical/inventory slice: `4b928bc90f91aed96f0aa5ff081cc59235a81f44`; parent spot check 24 tests passed. Native assessment high/process_boundary, user-owned review OFF, no lifecycle. `input-inventory-001.json` was actually generated with zero skipped/errors across the explicitly selected historical/lote02 roots, model blobs, source-script references, both package wheels and NLP resource catalogs/config. It records 1,924,843,338 selected bytes including repeated role selections and derived copies; this is NOT independent disk usage or independent case count. Both manifests remain separately scoped (120 and 38). Dataset semantic/voice validation is still pending. The first candidate0.1.36 wheel in `wheels-candidate/` is an intermediate build superseded by qualifier-scope correction; retain it and do not install it.

### L11 — T5 quantity-one subunit, not completion of monetary evolution

Parent implements NLP in isolated `.worktrees/integral-nlp`, baseline `aec079e1933e1dc3955645181118e76b981378fe`. Adds `UnitPrice.origin=INFERRED_SINGLE_ITEM_EQUIVALENCE` only for explicit commercial quantity1, one positive valid amount, no recognized commercial modifiers/conflicts, compatible context currency and no competing unresolved component/accessory scope. Existing unit/total explicit origins, amount text/offsets, invalid/degraded marker controls and currency refusal remain. Inferred origin contract refuses quantity other than1. New candidate label `PRECIO_EQUIVALENTE` preserves evidence without claiming a spoken unit marker. No sentence/script/case-ID memorization.

Observed RED: 7 new failures for quantity-one behavior, then 1 for component-owned amount, then 1 for an unrelated technical `hasta90cm` range being mistaken for a price condition. Corrections scope condition terms to the monetary expression and preserve component ownership uncertainty. Full pre-reconciliation suite exposed65 failures (schema/current-version and old intentionally replaced monetary expectations); expectations were reviewed, not globally ignored. Current own final checks:1604 tests passed; ruff check/format passed; schema check passed. Quantity greater than1, component price uncertainty, discounts, incompatible currency, explicit unit modes and acoustic degraded-marker review remain in targeted20 tests.

Source version/lock updated to0.1.36, rules `prf04-rules-context-6-single-item`, schema snapshots regenerated, original0.1.35 release manifest retained. Current wheel is `/home/gabriel/Descargas/HOMEX_Evolucion_Integral_Aporte/wheels-candidate-002/homex_nlp-0.1.36-py3-none-any.whl`, SHA256 `a25f96638f6acf09f9e229f4163709a4f5aedb48b28529d34e8f1653db75d0e6`. Built offline with `SOURCE_DATE_EPOCH=0`. Not published, installed in primary backend, or deployed. Backend matching candidate dependency update and reciprocal contract proof are still pending.

Risk:item3 — extended public serialized origin enum and shared engine behavior; Risk:item5 — candidate package/wheel/dependency identity. Independent verifier is required after these own checks. S4 is only partially implemented; percentage discounts, total/rectification refinements and acoustic-critical amount review remain unfinished S5/T5/T12, not silently accepted as solved. Full feature remains open.

### L12 — Independent verification and exact-environment prerequisite

NLP quantity-one slice committed locally as `f7344570354881a941ec17569536a4429969fb4b` (322 authored changed lines, schemas/version/tests/docs included). Independent verifier used baseline/candidate public extraction probes and actual extracted0.1.36 wheel; no blocker reproduced in this subunit. It confirmed greater/absent quantity, duplicate amounts, discounts, commercial conditions, component ownership, incompatible currency and degraded-marker risk retain review; schema and exact wheel SHA match. Its whole-feature verdict correctly leaves later semantic/acoustic/HITL/CI requirements unfinished; package-only S2/S3 verdicts do not undo the separately proven evaluator commits. Native assessment high/item3; review globally OFF, so no native lifecycle.

Backend candidate `candidate/integral-aporte-03-money` now has UNCOMMITTED dependency changes: only `pyproject.toml`, `uv.lock`, new `vendor/homex_nlp-0.1.36-py3-none-any.whl`. The0.1.35 wheel remains intact. `uv lock --offline` succeeded with only the NLP version/source/hash change. No dependency upgrade beyond the requested NLP candidate was introduced.

`uv sync --offline --locked --extra dev --extra worker --python /home/gabriel/HOMEX/homex-backend/.venv/bin/python` FAILED because the exact locked `filelock==4.3.3` wheel is absent from cache. It created only a96KB candidate `.venv`; no usable exact environment was installed. The primary backend environment was NOT modified. Auditing its installed metadata found filelock4.2.4 although repository lock requires4.3.3; it is not an exact candidate-runtime substitute. Optional/platform packages async-timeout and colorama are absent there. Do not hide this mismatch by claiming the borrowed interpreter proves the complete lock.

The resolver also warned that existing locked av18.1.0 was yanked for custom-channel-layout decoding memory corruption and recommends18.1.1. This is observed tool output about an existing pinned dependency, not a verified new candidate regression. No AV upgrade or dependency-wide repair was performed silently. Preserve the warning for the separate safety decision/evidence needed before acoustic execution.

CURRENT BLOCKER: explicit authorization is missing for public package downloads from `pypi.org` / `files.pythonhosted.org`, unauthenticated, solely into the isolated backend evaluation environment. Remote/download authorization cannot be inferred from local development permission. No network retry, ambient credential inspection, GitHub operation, deployment or model download was performed. Ask one focused question and stop pending the answer.

After permission: populate the isolated environment from its exact lock (no upgrades), prove installed NLP wheel/hash and resolved versions, run reciprocal quantity-one projection tests using an ephemeral PostgreSQL cluster, then run critical audio and the remaining corpus/control evaluations. Local PostgreSQL16 and redis-server binaries are available, but NO cluster/server/Celery/browser session was started in this work. The announced critical-audio run has NOT happened. Baseline/current scripts and all historical recordings remain untouched.

Remaining work: percentage discounts, generalized clause segmentation, component/material/color/condition fixes, structured dimensions, approved catalog scope, shared HITL evidence/severity, real-browser controls/persistence, audio listening validation, full exact-candidate CI and final ZIP. The final requested `HOMEX_Evolucion_Integral_Aporte.zip` is NOT complete and must not be claimed as delivered. Checkpoint archive, if generated, is explicitly separate. Engram mirror/session summary still PENDING because no registered runtime identity has been supplied.

### L13 — Public dependency download authorization and isolated runtime

User: "SI" in response to the explicit public-PyPI-only isolated-environment question. Authorized destinations `pypi.org` and `files.pythonhosted.org`, unauthenticated package downloads for the exact existing lock only. This does NOT authorize GitHub/CI credentials, publication, deployment, model downloads or other remote work.

First sync attempt mistakenly used `--no-sources`, disabling the local NLP wheel; it failed resolving the private/unpublished package from PyPI. Corrected once by retaining project sources. `uv sync --locked --extra dev --extra worker --python /home/gabriel/HOMEX/homex-backend/.venv/bin/python --index-url https://pypi.org/simple --keyring-provider disabled` succeeded in the isolated backend worktree. Metadata confirms NLP0.1.36, filelock4.3.3, Django5.2.17, faster-whisper1.2.1 and existing av18.1.0. The primary backend environment remains unchanged. No lock upgrades were performed.

New backend reciprocal tests added in `tests/integration/test_single_item_equivalence.py`, pending PostgreSQL execution. Dependency/source tests use installed wheel, not PYTHONPATH substitution. RED for the extraction behavior was previously observed against0.1.35; these new consumer tests pin propagation and negative monetary cases, not a new parser implementation.

Important effective-service discovery: the canonical ASR service rejects `.aac` suffixes. Existing lot02 source AAC (MP0087 probed as standard stereo44100Hz) must remain preserved and tested as rejected input; actual model runs must explicitly select the already-recorded WAV derivatives using the runner option, not silently fallback/rename AAC. This will exercise the service stage, not claim the entire capture-upload workflow. No acoustic run yet.

### L14 — Percentage-discount subunit started

NLP next cumulative branch: `candidate/integral-aporte-03-discounts` from verified quantity-one commit. Parent implements S5/T5 inline: preserve numeric/word percentage evidence, exclude percentage spans from dimension chains, retain monetary discounts unchanged, and derive a monetary discount only when an explicit unambiguous base can be demonstrated using existing Decimal/money helpers. Unspecified base must stay percentage, not fabricate money or lose literal conditions. Installed backend0.1.36 tests remain isolated from these source changes. Independent high-risk verification will apply to shared semantic/dimension code after own tests.

### L15 — Real backend admission regression found and corrected

Exact installed candidate audit matched104 active Linux packages, zero missing/version mismatches, and39 installed NLP files matched the0.1.36 wheel. Temporary PostgreSQL16 was created under `/tmp/homex-backend-pg-eval-oHKRv3`, loopback60573, user evaluation_test, base homex_evaluation; test data/media/audio/cache are isolated and dotenv disabled.

Reciprocal projection-only tests first showed32 GREEN, but the full backend suite exposed253 failures/13 errors because `VERSION_PAQUETE_SOPORTADA` still required0.1.35. Parent changed the new consumer tests to call the actual adapter, observed5 RED, then updated strict admission and current wheel identity scripts/tests to0.1.36 without disabling guards. Own31 tests passed. Blocker-only recheck271:228 passed,43 failed,0 errors. Remaining33 rules-version pins,9 legacy quantity-one pending assumptions and one real correction amount discrepancy (900 suggestion becameNone) require explicit reconciliation, not blanket test deletion. Full backend is NOT yet green.

### L16 — Actual effective-service critical audio and selective retranscription

Artifacts `effective-asr-critical-001/`: original AACs rejected by canonical validation (AUDIO_INVALID, exit1), explicitly selected existing WAVs processed through actual service→adapter→projection (exit0), both critical cases and9 controls without stage errors. Service model Small CPU/int8, offline, NLP0.1.36; total runtime18.44sec. PIS0009 is explicit supported-engine abstention NO_PROPOSAL, not an instrument error. Isolated homex_acoustic DB has migration-seeded catalog, explicitly NOT verified production catalog. Four AAC/WAV original hashes matched before/after.

Observed MP0087 whole-audio transcription includes13mil200 vs reading-script3mil200. PIS0009 includes80mm vs script8mm. These are transcript/script discrepancies, NOT verified spoken truth. No reference price/unit replacement was done. Source-stage errors are visible, no private-model fallback, no model or ASR configuration change.

Artifacts `critical-segment-review-001/`: same canonical service and model on MP0087 price segment71.56–75.16sec and context56.56–75.16sec both produce13.200, same normalized13200 as whole audio. Runtime5.37sec. No numeric instability observed in these three contexts; agreement does NOT prove acoustic accuracy. Listening clip: `MP-0087-segment.wav`,3.6sec PCM16 mono16k. Human listening is still required to determine whether the spoken amount or reference script is wrong. No arbitrary probability threshold or automatic3200 substitution is justified.

### L17 — Percentage/active-correction source candidate0.1.37 ready for independent verification

Own RED→GREEN covers CTRL05 percentages, spoken/digit decimal rates, percentage-vs-dimension spans, exact per-unit/line-total rounding, conditional discounts and shared enumerations. Invalid/unknown rate/base remains reviewable with original evidence; known bases derive only monetary DESCUENTO using Decimal. Alternatives are not added/composed automatically. Technical dimension chains retain their meaning.

The backend recheck revealed that count-of-all-mentions unnecessarily prevented an already unambiguous corrected final amount from quantity-one equivalence. Parent reproduced RED for `mil bolivianos, perdón, de novecientos bolivianos`, then requires every prior→next transition to satisfy the existing price-correction parser: superseded1000 remainsREJECTED, active900 is accepted with inferred origin. Conflicts, unqualified repetitions, incompatible currency, uncertain owner and degraded-marker controls still retain review.

Current own package checks:1625 tests passed; ruff check/format passed; schema check passed. Source0.1.37/rules `prf04-rules-context-7-percentage-discounts`; existing0.1.36 manifest preserved. Current wheel `wheels-candidate-004/homex_nlp-0.1.37-py3-none-any.whl`, SHA256 `0de0bee4cea546ed48c809b8afc2b4173093c75531fe8899c1a987b70a27257e`. Earlier0.1.37 wheel003 is superseded intermediate, retain not install. Risk:item3 shared semantics/dimension behavior; item5 package/dependency. Independent check and backend0.1.37 admission/consumer synchronization pending. Acoustic experiments above remain exact0.1.36 and are independent of these semantic changes.

### L18 — Exact backend0.1.37 checks and newly reproduced frontend compatibility gap

NLP percentage/correction slice committed as `d095d61074bdf8818eea4c3361bd108948ff8252`; final1626 package tests passed after adding the independent CTRL05 regression. Independent package/source verification found no blocker.

Backend now installs exact0.1.37 fromwheel004; strict admission, active identity scripts/hashes and current rules-version assertions are synchronized. Historical test packets retain old engine metadata. New static `tests/fixtures/quantity_one_review_0135.json` was actually captured from the unchanged0.1.35 installed producer, not regenerated by0.1.37. Its5 trusted confirmation/correction cases still validate/persist/reject and preserve source IDs under the existing server audit. Current quantity-one API expectations were updated without dropping the old review behavior. Targeted64 tests passed.

The final test executor reached its usage limit while returning, but parent recovered the completed on-disk evidence: `full.log` says952 passed,1 expectedduplicate-ZIP warning,412.28sec; status.tsv confirms full exit0. Identity audit confirms104 exactactive dependencies, strictadapter/module/distribution0.1.37,40 installed package files byte-equal wheel, matching vendor/reference/lock SHA0de0bee4...27257e. Initial fullruff checks failed on2 long new test strings and4 unformatted earlier evaluator/test files. Parent normalized only those files, proved identical AST for4 instrument/test files, fixed the2 test literal line wraps, then repo-wide Ruff check/format passed and33 focused tests passed. The full952 run preceded AST-identical instrument normalization; remote CI is still NOT run. Proofs remain in `/tmp/homex-backend-final037-qHHusr` and the previous PostgreSQL scratch until checkpointed.

Backend consumer independent verification is pending; one executor quota failure does not erase completed test proof or authorize a false independent verdict. No new long-suite executor will be retried blindly.

Read-only public frontend probe reproduced a compatibility gap: `PRECIO_UNITARIO` with human reviewfield `precio_unitario` returns resolvedtrue/Spanishlabel; new `PRECIO_EQUIVALENTE` returns raw `PRECIO EQUIVALENTE` and ignores that same human edit. Parent will add the narrow canonical price-field alias and friendly labels, preserving all previous label behavior and not conflating percentage-rate review with monetary-discount review. Route inline, Risk:item3 shared consumer helper; fresh independent verification required after own checks. Frontend cumulative slice03-price-evidence follows slice02-foundations.

### L19 — Frontend monetary-label subunit and final own checks

Parent observed2 RED tests for new labels, then added only `PRECIO_EQUIVALENTE`→canonical `precio_unitario` human-review binding plus friendly Spanish labels `Importe equivalente` and `Descuento porcentual`. It does NOT conflate a percentage-rate review with a monetary-discount edit. Existing labels retain prior behavior and source amounts/offsets/candidate IDs remain untouched. Focused16 tests passed; `npm run check:all` passed with519 tests/88 files plus type/lint/format checks. Browser/reactive-state verification remains pending; this is helper-level proof only.

Current backend own checks: full952 tests passed on the exact installed0.1.37 dependency set; after AST-identical normalization, repo-wide Ruff check andformat passed,33 instrument/reciprocal tests passed. Own targeted64 tests cover the adapter/identity/current-vs-historical APIs. Backend consumer and frontend shared-helper independent verification is the remaining gate for these candidate units. The earlier test executor hit a usage limit while summarizing; raw completed logs were recovered rather than inventing outcomes. No blind long-suite retry.

Current frontend source branch03-price-evidence and backend branch03-money have uncommitted candidate units; NLP branch03-discounts is committed atd095d61. User said "continue"; scope and prior public-PyPI-only authorization remain unchanged, no publishing/remoteCI authorization added.

### L20 — Independent consumers verified; current cumulative commits

Independent consumer verifier completed without reproduced blockers, using fresh frontend baseline/candidate public probes and read-only actual backend adapter/projection calls on the isolated homex_acoustic database. It confirmed new equivalent-price canonical review binding, readable non-explicit label, Unicode offsets/full transcript, unchanged existing-label controls, and that a monetary-discount edit does NOT resolve an unknown percentage/base. Backend actualmodule/distribution/strictguard037,40 installed files and wheelhashmatched; unknown0.1.999was refused; static035fixture keptnullprice,oldengine andoriginalc1/c2/c3IDs. No data/source mutations or suite reruns by that verifier. Its2 harness mistakes (Unicode offset lookup; historical ID object) were corrected once in their respective probes and recorded, not product corrections.

Added its Unicode regression to frontend; final focused17 passed and `npm run check:all` passed520 tests/88 files plus type/lint/format. Frontend build-only passed, contract:check passed. Backend offline wheel/sdist build passed. Canvas stubs/chunk-size warnings are nonblocking; no browser evidence is implied. Existing unknown-package guard test already covers9.0.0, so no duplicate guard test was added.

Backend commits: `756eedf` AST-identical instrument formatting (490changedlines, no behavior change); `020d4ce4b11bf6afa0c555338c97e99f72a593c5` exact037dependency/admission/identity and current/historical review tests (273authored lines; wheels generated). NLP finalcommit remains `d095d61074bdf8818eea4c3361bd108948ff8252` (467changedlines, coherent tests/docs/package unit). Larger coherent formatting/instrument units exceed the approximate400-line heuristic; no code/test shrinking or new PR authorization inferred. Native assessments high for named3/5; user-owned review globallyOFF, no native lifecycle or fabricated approval.

Primary backend and NLP checkouts remain clean on main at the audited SHAs; only isolated candidate worktrees were changed. Frontend remains local candidate. No production, Docker, Cloudflare, homex-deploy or GitHub operations occurred. Public package download authorization remains PyPI-only; remote CI/publishing still requires explicit destination/session authorization.

CURRENT HUMAN FACT NEEDED for acoustic diagnosis: whole/segment/context Small ASR all yield13200 for MP0087, reading script3200. The original utterance has NOT been verified by listening. Clip at `~/Descargas/HOMEX_Evolucion_Integral_Aporte/critical-segment-review-001/MP-0087-segment.wav` (3.6sec); context clip is preserved alongside it. Ask what amount is actually spoken; do not replace model output with the script value or label it an ASR error before that evidence. This question does not cancel the remaining authorized integral work.

Still unfinished: full158-input effective evaluation and corrected comparative instruments; verified semantic references/holdout; generalized clauses/colors/conditions and component/material relations; structured dimensions/thickness; approved catalog scope; authoritative evidence/severity/HITL control policy; real browser, Redis/Celery capture→save→reopen; exact-candidate remoteCI; final consolidated ZIP. Source/own suites here are not a claim of universal accuracy or final feature acceptance. Engram mirror/session summary remains unavailable because no authoritative registered runtime identity has been supplied. A new local checkpoint will preserve proofs and exact resume state before handing off the listening question.

### L21 — Durable original and current resume boundary

The original fourteen-section request is now retained verbatim in L1 rather than depending on chat recovery. No requirement was removed by the short S# anchors. Parent independently reran the consumer probe outputs as spot checks: frontend alias/Unicode/rate separation and prior-label equivalence passed; read-only backend installed-wheel/strict-guard/legacy/quantity-one/percentage probe passed. Output JSONs are saved in the artifact root. Final frontend520 tests passed after the added Unicode regression. Every source candidate is committed and clean before the checkpoint; only passive checkpoint documentation follows.

### L22 — Clean local checkpoint handoff

The isolated PostgreSQL cluster was stopped successfully with pg_ctl against its own `/tmp/homex-backend-pg-eval-oHKRv3/pgdata`, not a system/production service. No Redis/Celery/browser process was started. Do NOT reuse archived `/tmp/environment.sh` paths as live state: recreate an isolated cluster/settings/media/audio/cache before DB checks. The locked backend candidate .venv is retained for resumption; primary backend/NLP environments and checkouts were not modified.

Checkpoint destination: `~/Descargas/HOMEX_Evolucion_Integral_Aporte_CHECKPOINT_002.zip`, explicitly NOT the final requested archive. It will retain the full original/task log, source patches/changed files, exact HEADs/branches, installed identity, successful and earlier failed test logs, independent probes, real ASR/segment evidence and integrity hashes. State/cleanup JSON is authoritative for final archive/cleanup completion. Original checkpoint001 and baseline results are preserved.

On user reply, first record the exact listening feedback and provenance for MP0087 without substituting script truth. Resume remaining authorized T4–T14 work; the listening question is a factual HITL checkpoint, not cancellation or completion of the integral objective. No new external destination/account consent is inferred.

### L23 — Human listening confirmation (MP0087 price only)

User: "se escucha: de tres mil doscientos bolivianos". Later: "continue". This is the requested human listening confirmation of the3.6sec price fragment, not an assertion that the assistant listened. Parent verified the clip SHA against the original selective-run record and the recorded model text. Human words normalize to3200.00BOB; recorded whole/segment/context Small outputs13200.00BOB. The numeric discrepancy is now supported by human listening, not merely reading-script disagreement. No precise acoustic root cause or calibrated probability threshold is established.

Immutable reference `human-acoustic-reference-001.json` records the exact user quote, clip/source hashes,71.56–75.16sec interval, normalized amount and verification scope. Existing ASR/model/proposal outputs remain unchanged; no3200 replacement, production case-ID exception, currency conversion or automatic unit edit is introduced. Material/thickness/other words and the remaining recordings are NOT human-verified by this feedback.

This establishes a concrete false-negative risk for using repeat/context agreement as a price-confidence gate. Agreement alone must not approve a numeric amount. Resume already-authorized work: regularize reproducible comparisons/complete corpus evidence and remaining semantic/HITL controls; keep acoustic evaluation separate from semantics and preserve this case as a risk regression rather than a parser memorization. Engram writes remain prohibited without the missing registered runtime identity; local log/reference are saved.

### L24 — Next parallel units (no repeated general audit)

Backend cumulative04-comparisons follows020d4ce; NLP cumulative04-colors followsd095d61. T4 comparison/export instrument and T6/S7 bounded color-choice contradiction are independent behaviors with disjoint repositories/edit surfaces, each owning code/tests/docs. Both will be launched together as bounded writers; parent owns git, release/version/wheel synchronization and final verification. T6 generic segmentation remains open; the color unit must not masquerade as its completion. All real-audio/history outputs stay immutable. Human acoustic reference001 is also version-controlled under odd/evidence/integral-aporte for recovery.

### L25 — Corrected comparative export verified

Backend cumulative04 comparison unit committed as `8ec8805`: complete `resultado_nlp.item_proposal` and `proyeccion_backend` paths; separate source/capture/candidate/pending identities and recognized type versus catalog ID; unique-only pairing; raw records and entity envelopes preserved; stage errors, legacy fallback disclosure and abstentions distinct. Operational agreement is explicitly unscored, not accuracy; no script or acoustic reference changes prices. Parent observed33 focused instrument tests passing and Ruff/check-only format/diff checks passing. Writer observed RED on legacy wrong-path/collision scenarios before GREEN and a real38-versus2-record smoke (2paired/36unpaired).

Risk: none for the isolated optional comparison instrument. Native assessment reports high from a process-boundary signal; review mode remains globallyOFF and no lifecycle was started. Unit is556 authored lines (code/tests/docs coherent); no PR created or size exception assumed. Rollback removes the new standalone comparator/tests and README section, not ASR/runtime behavior.

Parent public color probes found remaining clear-choice failures before accepting the color unit: independently negated warranty/installation caused contradictory unknown color, and punctuation between plural color and choice dropped the condition. One scoped writer correction batch is in progress, retaining real negations/uncertainties. No038 version or wheel has yet been published/built/installed; candidate037 remains the last packaged boundary. Memory mirror remains pending because runtime session identity is unavailable; no attributed memory mutation attempted.

### L26 — Contextual color-choice correction and candidate038

The bounded correction reproduced6 failures before GREEN45. Parent observed45 focused passing; independent verifier found no blocker for public baseline/candidate positive, negative and punctuation probes. It independently added a useful malformed-negation control, which parent retained (46focused passing). Corrected full suite1671passed before this extra test; final source038 plus the extra test1672passed. Ruff and check-only schema/format passed. The final six-second suite was run inline despite the large-task suite-delegation convention; this is a routing deviation, not an unobserved result.

NLP commit `8b8d6f5` on cumulative04-colors: 0.1.38, rules `prf04-rules-context-8-color-choice`. Authoritative wheel005 SHA256 `3e9152cee4c9ba7bb1e72ab3f40cd65778cc9b0d7d1e800deeb9d6da52bce274`. Build setup initially failed: unqualified python missing, project interpreter lacked build/hatchling. No downloads or speculative installs followed; existing uv offline isolated build succeeded with SOURCE_DATE_EPOCH=0. Previous037 release manifest is preserved separately. Independent extracted-wheel verification confirmed33Python files equal current src, metadata/engine/manifest/hash consistent, public behavior and offsets correct. No acoustic changes or package publication.

Risk: items3/5 shared extraction evidence and package identity; independent source and wheel checks completed. Native review remains globallyOFF. This fixes the tested color-choice contradiction only: generic segmentation, additional-condition projection and broad color grammar remain open. Negative service text retained in original is NOT proof that it was structurally projected.

Backend cumulative05-consumer-038 follows comparator8ec8805. Local guard/lock/vendor/identity scripts/tests synchronized to038; offline lock/hash checks pass and29focused identity/adapter tests pass, including3actual installed-wheel choice cases. Independent consumer verification and isolated full PostgreSQL suite are the next bounded checks, not yet claimed completed. No production/primary environment changed. Engram mirror remains prohibited/pending without runtime identity.

### L27 — Consumer038 full-suite findings retained, scoped recheck

Independent consumer verification found no blocker: installed module/distribution038 and40package files match vendored wheel, lock/hash/script constants agree, unknown9.9.9 refused, adapter preserves choice/price/offsets, and historical035fixture is byte-identical to baseline. No DB assertion was inferred from those probes.

The isolated full PostgreSQL backend run completed once with928passed/36failed/10warnings in401.10s (964total). All failures were classified from actual traces:33current rules-version assertions still expected context7 rather than context8;3identity assertions were caused by the executor setting evaluation mode true while the tests expect false. Neither category proves a behavior regression; neither result is hidden as success. Exact raw failed log and environment/cluster-stop evidence are preserved in backend-038-verification. The owned isolated PG cluster stopped cleanly.

Parent corrected only the nine current rules-version assertion files, not historical payloads or expected commercial behavior. One scoped recheck of those failing families plus their direct regressions is authorized with default evaluation-mode false. No new full sweep or full-backend-green claim is made. Consumer synchronization remains uncommitted until this bounded check returns. Source/identity tests29passed earlier; full sourceNLP0381672passed remains valid. No production/Docker/remote operations occurred.

### L28 — Consumer038 correction verified; complete-corpus preparation starts

Scoped PostgreSQL recheck97passed/6test-secret warnings in19.13s; original fullrun remains928passed/36failed, not relabeled fullgreen. All previously reported failing families passed after rules-identity expectation update and evaluation-mode setup correction. Owned cluster again stopped. Backend consumer commit `b3c28e4` includes version/wheel/guard/lock/identity checks and current-rules expectations; historical035fixture unchanged. Risk3/5 independently checked. No native review lifecycle because globallyOFF.

Next T4 inline unit on cumulative06-service-inputs: explicit new derivative corpus preparation, reusing inventory manifest/reference/script readers and hashing helpers, not modifying source corpora. Map confirms historical120originalAAC and119WAV; SIL0010solemissing compatibleWAV. Lote0238rawAAC and38categorizedWAV exist, but ingestion manifest audio paths require explicit different roots. Neither manifest declares capture_id; do not invent captureidentity. Original JSONL scripts remain unverified speech, except separately documented MP0087price human fragment. Preparation must fail visibly unless missing-WAV recovery is explicitly selected; ffmpeg conversion only in new output, trace hashes/command, no evaluator fallback. This starts bounded reproducible preparation, not an accuracy claim or broad completed ingestion audit.

### L29 — Explicit complete-corpus derivatives and effective run

Backend `f3c69bf` cumulative06-service-inputs adds optional isolated preparation CLI, tests and usage. RED observed import failure before implementation; GREEN4 then5tests and combined instruments38passed; Ruff/diff passed. Reuses inventory manifest/reference/script/audio-selection/hash helpers without changing them. Risk:none (new optional tool, new outputs only; no shared runtime or stored historical formats changed). Native assessment process-boundary risk does not enable review while modeOFF.

Actual preparation `service-inputs-001` completed158records:157byte-identical compatible copies plus1explicitmissing-compatible derivative recovery (SIL0010AAC to monoPCM16/16kHzWAV through localffmpeg), all outside originalcorpora. Source/manifest/script/converter/derivative hashes and conversioncommand/diagnostics retained in preparation.json; missing-WAV fact remains explicit. No capture_id invented. `service-input-spec-001.json` retains exact roots/path fields; lot02manifest paths required distinct declared WAV/AACroots. Historical120+lot0238 count is verified for these declared corpora, not a universalhostinventory.

Full158 effectiveASR and separate script-text evaluation launched with exact backend/NLP038, canonical AsrService, unchanged Small CPU/int8 offline, isolatedPostgreSQL migrationcatalog and ninecontrols. Output targets effective-asr-full-038-001/full-038-runtime-001. CPU forecast sent; result pending, no accuracy claim. Migrationcatalog is not productioncatalog. Executor must preserve originals/hashes and failures, stop its cluster. Separate read-only next-material-scope mapping is authorized because T7 context crosses several parsermodules; no writer/sourcechange during acousticrun.

### L30 — In-flight acoustic identity and next relation map

Full158 run setup succeeded: own PG16 scratch `/tmp/homex-full038-asr.UofWPR/pgdata`, port53237, databasehomex_full038, started01:18:32UTC. Before-run523 input/model/wheel/installed files hashed and prepared-source hashes matched. Exact clean backendf3c69bf/NLP8b8d6f5/frontend82eaa8c78189ce772c2f003847707674f9497519; runtime038/faster-whisper1.2.1/CT2 4.8.2/CPUint8/offline snapshot. No final outcome yet. Runner exports after completing in-memory collection, so no invented progress counter. Do not stop or delete cluster while executor owns it; require its final stop proof. Frontend passive log may advance and must appear in after-run status.

Read-only T7 map reproduced door material contamination through public RulesEngine: 'gabinete de melamina con puerta de madera y jalador metálico' attaches madera+metálico to puerta; 'puerta de vidrio y marco de aluminio' attaches both materials to puerta. Genuine 'puerta metálica' is a positive same-owner control. Root map semantics.py368–401 broad component material ownership,529–533 accessoryspan assignment; compositions.py260–276 only rescopes material already inside recognized accessory; rules.py1029–1082 accessory recognition misses the relevant handle form. Next bounded correction must reuse typed relationships/evidence, test actual same-owner conflict, preserve general melamina, original offsets and no corpus-ID rules. No T7 source edit or package039 made yet.

### L31 — Next isolated source unit while acoustic candidate stays frozen

Parent creates fresh NLP worktree `.worktrees/integral-nlp-relations`, cumulative05-relations based8b8d6f5; original038worktree and installed backend wheel stay unchanged for the in-flight run. T7 inline bounded first correction: singular/plural handle recognition equivalence and explicit accessory material evidence links using existing Accessory.evidence_ids, not a new schema. Public probe confirms singularjalador is absent and itsmetálico becomes doorMATERIAL; pluraljaladores is already recognized and rescaled MATERIAL_ACCESORIO, but material evidence is not linked to accessoryevidence_ids. Genuine door material/general furnituremelamina must remain separate. Broader glass/aluminum frame ownership and full22matrix remain open. Risk3 shared accessory recognition/composition helper; require independent verification after own RED/GREEN.

### L32 — Handle/accessory material source candidate, package boundary unchanged

New isolated relation unit RED9failures, GREEN9 then11newtests; focused61passed and full1683passed in15.06s with concurrentASRCPUload. Added generic singular/plural jalador/tirador regexes and linked existing MATERIAL_ACCESORIO candidate IDs through Accessory.evidence_ids without changing schema or replacing component/furniture materials. True same-owner multiple materials are retained, not hidden as accessory; this does not yet resolve their commercial conflict. Ruff/diff passed. Native assessment high via nameditem3; globallyOFF so no lifecycle. Independent public baseline/candidate verification pending before committing. Frozen038source worktree/installedwheel/acousticrun unchanged. New relation worktree is staged but uncommitted and unversioned futurecandidate; do not build/claim038release includes this unit. Next final package must use a new version after acceptance of source checks.

### L33 — Handle source039 independently verified, not installed in acoustic consumer

Independent baseline/candidate verifier found no new blocker: singular/plural handle ownership and unique material links, genuine door material/generalmelamina, quantities, negation, compound controls and original offsets preserved. Same-owner conflictingmaterials remain unchanged/open. Added its uppercaseJalador unique-link test; first final039fullrun1683passed/1failed because test assumed lowercase despite literal-uppercase name. Corrected testselection withcasefold (no productchange); scoped12passed. Prior038sourcehandlefull1683passed remains separate; no freshall-green039fullrun claimed. Ruff/schema/diffpassed.

Offlinewheel006039 SHA256 `26a5789a276b3bee79520995528643e19023f513e6ddd5f876d6dffc8d46f0c0`, rulescontext9-accessory-material. Independent extractedwheel identity confirms33Pythonfiles equal source, metadata/rules/manifest agree, previous038manifest preserved; publicprobe materiallinks unique and ownership/offsets correct. Sourceunit committed in isolatedrelationworktree, not installed in backend and not included in ongoing038fullacousticoutputs. Risk3/5 verified; native reviewgloballyOFF. Future consumer synchronization039 remains pending until038audioexperiment closes. No production/remote changes.

### L34 — Recovery table reconciled

Refreshed stale task-table/header statuses from observed commits and proof in L1–L33; the table no longer incorrectly says no wheel exists or that corrected evaluator units are unimplemented. No requirement narrowed; partial tasks remain open and no final acceptance inferred. Engram mirror is still pending/prohibited without authoritative runtime identity.

### L35 — In-flight recovery checkpoint and monetary acoustic policy gap

Created and integrity-checked `~/Descargas/HOMEX_Evolucion_Integral_Aporte_CHECKPOINT_003_INFLIGHT.zip`,1931190bytes,SHA256be537552136145690b62fcab15182e21d1a9615344d7c85cd6797a3848bedac0. It is explicitly incomplete, not the final requested archive. Includes exact clean repo states/patches, full task log, wheels038/039, original failed and scoped-passing backend logs, comparison/preparation proof and sole explicitly recoveredWAV. Active full158ASR outputs are intentionally NOT snapshotted while growing. resume.json identifies worker/cluster/output/nextsteps. No original checkpoint overwritten. NLP039 source commit5154ae5 is independently checked but NOT installed in the acoustic consumer.

Bounded monetary-safety map plus parent code spotcheck verified a real policy gap: FasterWhisper adapter yields only start/end/text; public TranscriptionResult has no acoustic confidence fields; pipeline persists only transcript/model/latency. No validated selective critical-amount uncertainty trigger exists. Existing quantity-one arithmetic/conditions and PRECIO_AMBIGUO controls address modality/commercial semantics, not acoustic numeric correctness. MP0087human3200 versus stableASR13200 proves agreement alone insufficient; it does not calibrate a threshold or justify invented probability. Additional ASR metadata preservation/calibration is still needed independently of semantic changes.

Consequential policy decision remains open before automatic commercial-acceptance redesign: require a direct acoustic amount confirmation for dictated critical prices until a validated selective mechanism exists (extra human friction), or retain automatic acceptance with the explicitly known uncalibrated detection limitation. This is distinct from unnecessary unit/total modality review for quantityone. No policy chosen on the user's behalf and no arbitrary avg_logprob threshold or scripted-price replacement introduced. Ask one focused question at the clean experiment handoff; do not claim the integral task complete.

### L36 — Full158 effective run closed; human safety decision required

Canonical full158 run completed once, exit0,13min27.90sec. Parent independently counted158audio/158script/9control rows with0stageerrors. Audio89projections/69NO_PROPOSAL abstentions; script93/65; controls8/1 (pérgola excluded). These are execution/coverage counts, NOT accuracy. All523input/model/wheel/installed-file hashes unchanged and migrationcatalog hashunchanged (not productioncatalog). Parent separately observed pg_ctl no server running; owned cluster stopped, no Redis/Celery/browser proof implied. Exactruntime/sourceidentity retained in full-038-runtime-001; frozen038experiment does NOT include future039handle changes.

MP0087wholeASR again says13200.00 while separate human listening reference says3200.00; script stream independently remains3200.00. No automatic replacement or acoustic-error concealment. PIS0009still says80millimeters and remains unsupported/no-item in bothstreams; actual utterance is not humanverified. Instrument success is not semantic correctness or product acceptance.

Needs your decision: absent a validated selective acoustic numeric signal, should every dictated price require a direct amount confirmation until such a control is validated? This is a commercial-safety/manual-friction tradeoff, NOT unit-versus-total modality review for quantityone. No policy is imposed; no avg_logprob threshold or probability invented. Ask one focused question and stop for the user's decision. On response, record it verbatim, update affected S5/S12 intent and resume remaining authorized T4–T14; no generic continue required. New full comparison/frontend-helper replay,039consumer synchronization, complete semantic references/22matrix, dimensions/catalog/HITL/browser/persistence and exactCI/finalZIP remain open.

Final recovery checkpoint004 will contain this closed experiment and exact resume state; prior checkpoints remain preserved. Agent-attributed Engram writes remain prohibited because runtime identity is absent; local task file is authoritative and mirror pending.

### L37 — Clean checkpoint004 handoff

Verified `~/Descargas/HOMEX_Evolucion_Integral_Aporte_CHECKPOINT_004.zip`:2417236bytes,SHA256a3702f096d0914fbf1523a57d4966df799a816af67a45de15e2831cd40d0ca8b,57integrity-manifest entries. Archive retains the closed158experiment/fullruntime/catalog/input/modelhash proof and failed/scoped test logs, exact sourcepatches/HEADs, unique candidatewheels and fullrecoverytasklog throughL36. This passive entry follows archiveHEADfrontend9350d0e; no runtime/source bytes changed. Previous checkpoint003_INFLIGHT remains explicitly superseded, not overwritten. Final requested HOMEX_Evolucion_Integral_Aporte.zip is NOT ready and NOT claimed.

Parent confirmed stopped ownedclusters before deleting only the exact task-owned scratch directories/logs after proof retention. Cleanup result is checkpoint-004-cleanup.json; global pytest scratch, originalcorpora, modelcache, primaryrepos and candidateenvironments remain untouched. Rebuild isolatedPG for futuretests; archived /tmp paths are not live environments. No active agent/process/cluster remains for this slice. Engram attribution/mirror remains unavailable, not silently replaced by another identity.

## Local handoff summary (runtime memory writes prohibited)

Goal: continue integral voice/semantic/projection/HITL evolution safely on cumulative candidates.
Instructions: no production/Docker/Cloudflare/homex-deploy/remotes/push/merge; preserve baseline/audio/decisions; record progress for resumption.
Discoveries: real full158service execution succeeds but does not establish accuracy; MP0087numeric ASRerror persists despite stable retranscription; no validated selective acoustic-amount trigger exists; singularhandles caused material ownership leakage.
Accomplished: comparisoninstrument8ec8805; color0388b8d6f5+consumerb3c28e4; explicit158preparationf3c69bf; full038experiment with0stageerrors and523unchangedfiles; isolated039handle5154ae5+w006 verified, not installed; checkpoints003/004 and cleanup.
Next: wait for one commercial acoustic-confirmation policy decision, log exact answer and resume T4–T14. Run fullcomparisons/frontendhelperreplay,039consumerexperiment, complete semanticreferences/22matrix/relations/dimensions/catalog/HITL/browser/save-reopen and separately authorized exactCI. Do not ask genericcontinue.
Relevant files: odd/tasks/integral-aporte.md; odd/evidence/integral-aporte/human-acoustic-reference-001.json; backend scripts/evaluation/{build_comparisons_and_reports,prepare_service_inputs,run_eval_a_b}.py; NLP furniture_knowledge.py/rules.py/compositions.py; artifact effective-asr-full-038-001/full-038-runtime-001; checkpoint004resume.json.
Risk: items3/5 for shared NLP/consumer identity changes, independently checked; none for new isolated comparison/preparation tools. No universalprecision or whole-feature acceptance inferred.

### L38 — User stops development; existing-result evaluation and final handoff

User (verbatim): "SOLO EVALUA LO QUE HAY Y YA, AHORA YA NO HAY MUCHOS CREDITOS, DEJA TODO BIEN DOCUMENTADO Y LISTO PARA QUE OTRO AGENTE CONTINUE".

This supersedes the prior request for a new acoustic-confirmation policy decision: do NOT ask it again as a prerequisite, do NOT impose that policy, and do NOT continue implementation in this session. It is neither acceptance nor rejection of the proposed policy. Only inexpensive evaluation of existing outputs and documentation were performed. No new ASR, model comparison, suite, browser, service, package install or source change.

Compared existing038audio/script streams:158unique pairs, no unpaired keys. Accuracy/WER remain explicitly unscored because aligned verified semantic annotations are incomplete and scripts are not verified speech. Ran corrected frontend helper on those existing records: audio158=89ok/69no_proposal/0errors; scripts158=93ok/65no_proposal/0errors. This is helper replay, NOT real browser or full HITL proof. New outputs full-comparison-038-001 and frontend-full-038-replay-001 preserve all original results and source identities.

Development is stopped at the user's explicit request for this handoff. Next agent starts at odd/HANDOFF_INTEGRAL_APORTE.md, then reads the full task file and exact artifact resume state; it must not repeat expensive completed runs merely to reconstruct context. Remaining T4–T14 stays incomplete. No all-green final suite, accuracy percentage, final acceptance or completed integral release is claimed. Engram write/mirror remains unavailable due missing registered runtime identity; local handoff is authoritative.

### L39 — Explicit candidate push authorization

User: "tu avance esta en local, sube las ramas a los repos reomotos". Assistant asked authorization to use configured Git authentication to push only candidate branches to gabriel-arinez/homex-frontend, homex-backend and homex-nlp origin, without main changes, merge or deployment. User: "si".

Scope: push the14local candidate/integral-aporte-* branch refs to those exact HTTPS origins and verify remote commit identities/main before-after using the configured Git authentication. No force pushes, branch deletion, PR/merge, workflow_dispatch, production or deployment operations. Existing push-triggered repository CI may run automatically; its completion is not claimed. Checked local workflow definitions: existing CI checks/builds, no deployment operation introduced or invoked. This authorization does not reopen stopped implementation or authorize unrelated remote execution.

Local handoff checkpoint005 remains a preserved pre-publication snapshot; source candidates are unchanged. Exact publication results and remote ref verification will be retained under artifact remote-publication-001. If a push fails, preserve partial successes, report the error and do not silently force or retry unknown outcomes.

### L40 — Candidate publication blocked before any push

Authorized Git HTTPS preflight failed: `fatal: unable to access 'https://github.com/gabriel-arinez/homex-frontend.git/': Failed to connect to github.com port 443 after 134060 ms: Couldn't connect to server`.

The failure occurred in the first read-only ls-remote, BEFORE git push was invoked. Therefore zero pushes were attempted, no remote branches/main were changed by this operation, and backend/NLP were not attempted. Authentication was not reached or tested; do not misreport a credential failure. No blind retry, force, alternate credential/session or SSH fallback. Four frontend, six backend and four NLP candidate branches remain local. The configured-Git authorization from L39 remains limited to those exact destinations/operations; production/merge/deploy remain forbidden.

Evidence: ~/Descargas/HOMEX_Evolucion_Integral_Aporte/remote-publication-001/{publication.json,frontend-before.stderr.log,outcome.json}. Next agent must first restore/verify HTTPS connectivity to GitHub, then resume the already-authorized candidate-only push and verify exact remote SHAs/main unchanged. Do not infer successful publication from branch names, local upstream configuration or this request. Development remains stopped; only the explicitly requested publication and documentation were attempted. Engram writes remain prohibited without authoritative runtime identity.

### L41 — Development explicitly resumed

User: "bien, continua"; after assistant interpreted publication-only, user clarified verbatim: "continua con el desarrollo". Development is now resumed under the original scope, superseding the L38 stop. No routine confirmation policy was approved. No production/main/merge/deployment permission is inferred. The interrupted previous turn only performed a successful read-only ls-remote of frontend main (872da060); it did not push anything. Previous failed-publication evidence remains historical, not proof of current network failure.

Next bounded unit T7/T14 inline: synchronize the independently verified039wheel with the isolated backend consumer, strict guard/lock/identity scripts/current assertions and exact installed-source checks. Do not rerun ASR or overwrite038outputs. Reuse existing candidate branch rather than create more branches. Risk3/5 requires independent verification after own checks. In parallel, a read-only bounded mapping of the existing22case scripts/reference evidence will prepare the required semantic matrix; no general re-audit or corpus-ID exceptions. Engram writes remain prohibited without registered runtime identity; local log remains authoritative.

### L42 — Consumer039 RED/GREEN and mandatory matrix preparation

Parent observed RED2 public adapter cases with038 (singular handles absent), then installed exact independently checked039wheel locally/offline and aligned guard/lock/current tests/identity scripts. Focused31passed; fullrepoRuff, check-onlylock/hash and diffpassed. Normalized source before the single fullsuite; isolatedPG039executor is running once with evaluationmodefalse and proper test-only secret. No ASR rerun, new branch, production or remote mutation. Independent consumer verification follows own checks. Existing branch06 contains staged uncommitted consumer work until checks return.

Read-only matrix map located all22original scripts and independent reference annotator tools/annotate_real_voice.py. Scripts are pre-recording, not acoustic truth. Next T4 inline data/test unit on existing NLP05branch: preserve all22literal scripts with source hashes, manual commercialquantity/price expectations and exact spans; reuse existing independent annotation/number helpers to verify literal scalars. Keep component relations explicitly pending structured verification, not auto-gold from parser output. A text-only public-engine observational report may expose mismatches but must not turn proposal counts into precision. No runtime source or packageversion change is needed for this reference fixture/test unit.

### L43 — Matrix22 literal references and source-distribution check

Preserved all22original JSONL scripts with TXT/JSONL/text hashes and exact quantity/price spans in NLP data/evaluation/integral-matrix22-v1.json. Each TXT matched its JSONL text before copying. Commercial quantities/stated amounts/explicit-unit modalities/currency are manual expectations independently checked by existing annotate_real_voice helpers; no RulesEngine output became its own oracle. All22carry relation-verification obligations, NOT certified relationships or acousticgold. No production corpus-ID logic added.

Initial scaffold23failures were missing fixture failures, not engine-regression evidence. A separate real packaging RED showed shippedtests required a fixture absent from explicit sdist includes. Added only that fixture include; focused49passed and actual offline039sdist contains it. Runtime33Python library files and existing039wheel remain unchanged; no semantic packageversion bump or consumer install was caused by the reference unit. Full current NLPsuite1708passed in7.92s (now a real current-source fullgreen result), Ruff/diff passed. This supersedes the old lack of a fresh039source-suite result, not historical logs.

New reproducible matrix22-literal-039-001 text-only observational report:22proposals and no differences/unavailable values for the checked quantity/statedamount/currency scalars. Overall semantic/relationship/acoustic accuracy explicitly NOT_ASSESSED; relations and the other technical fields remain open. This is not final22furniture acceptance. Packaging risk5 requires an independent bounded verification before committing; native review remains globallyOFF. Backend039fullsuite still pending separately.

### L44 — Resumed units committed; frame ownership is next

Backend full039suite971passed/1deliberate duplicateZIPwarning in425.75s; own PG16cluster stopped and parent confirmed no server. Source state unchanged during run. Independent consumer checker verified43installedfiles/wheel/hash/guard/lock and baseline-versuscurrent handle/quantity/negation/control probes, no blocker. One script-call probe remained unverified in that actor due missing test settings/secret; parent ran actual verify_nlp_artifact with explicit test environment and verified43files, then reran31focusedpassed. No source correction or suite replay. Optional duplicate positive/negative regression proposal was not added: existing source tests and this consumer's positive regressions already cover the behavior. Backend commit287da61 now consumes039;038acousticrecords remain immutable.

Matrix unit independently checked22original TXT/JSONL hashes/text/lines and actual039sdistfixture/test/helper; no runtime source change. Parent spotcheckpackaging passed; NLPcommitce6c1e6 retains all22literal references/tests/docs and sdistinclude. Fullcurrent NLP1708passed; unit is730lines mainly copied scripts/provenance fixture, kept coherent rather than artificial branches or omitted cases. Literal scalar matches are not relationship/acoustic accuracy. One independent actor unnecessarily reran49existingfocusedtests despite no-suite-rerun instruction; those results do not replace its original-source/hash checks. Engram lookup ambiguity in that actor did not grant reads/writes or resolve runtime identity.

Next T7 inline on existing NLP05branch: recognize literal physical frames separately from doors, preserve actual glass/aluminum material owners and explicit nested-frame accessory scope. No new public schema initially needed; use current component/evidence/ref structures and existing number/material/negation readers. Negative tests must retain actual same-owner materials, negated frames and nonphysical brand/reference mentions. No case-ID/whole-utterance production exceptions. Risk3 shared semantic parser, independent source/consumer verification after own checks. Do not apply an unapproved price-confirmation policy or repeat ASR.

### L45 — Frame/material contextual correction and packaged040 candidate

Frame unit RED8failed/4passed before implementation; after separate-frame recognition and positive local attachment scope, sourcecontrols passed. An additional comma-before-con test reproduced1failure; corrected generic positive-link punctuation without crossing sentence/negative boundaries. Final14new frame tests plus prior handle/semantic controls76passed. No corpus IDs/whole-utterance production exceptions, no schema extension. Frame material has its own component; nested frame does not steal the enclosing door's handle, while an explicit frame-with-rails link can own its rails. Nonphysical reference/brand, negated frame and actual same-owner materials remain controls. Flat component-parent graph serialization is not implemented by this unit.

Source0.1.40/rulescontext10-component-frames metadata staged on existing NLP05branch, no extra branch. First fullsuite1721passed/1failed because package manifest still identified039 during package preparation; preserved log. After packaging manifest finalized, currentfull1722passed in6.61s; Ruff/schema/format/diff checks passed. All22raw semantic payloads remain byte-equivalent after removing ONLY rulesidentity and latency; no other engine flags ignored. Manualscalar matches remain22/22cases, not overall semantic accuracy. Seven actual CLI baseline/current stdout/stderr/exit comparisons passed for positional/stdin frame input, unaffected text, currency, help and invalidcurrency; only intended semantic/rules/latency deltas allowed.

Offline040wheel007 SHA25689b3f75e12c6f16a893de51bac62bfb05c020afd7b5474d1bda2e48875ace472. Found packaging gotcha: building sdist before updating current release manifest embedded stale039release JSON. Preserved that firstsdist/integrity as intermediate-before-release-manifest, rebuilt final040sdist after manifest update, then rebuilt wheel from extracted finalsdist and proved identical authoritativewheel SHA. Do NOT use intermediate archive. Previous039manifest retained. Finalintegrity/rebuildproof in wheels-candidate-007. Independent source/wheel/distribution verification is next; backend stays verified039 until a separately checked040consumer unit. No ASR/model/production/remote change.

### L46 — Parent spotcheck caught conceptual-frame false positives; one correction

Independent040checks confirmed the originally bounded material/accessory cases and package identity, but parent added two meaningful negative-context spotchecks: 'En el marco de una promoción' and 'Según el marco legal del contrato' both invented a physical frame. This is an introduced error, not a verified physical entity. Added RED2fails (and3physical-preservation controls passing), then applied one generic positive-physical-evidence guard: direct material, contiguous typed measurement, explicit accessory attachment, or a bare frame positively attached to an established physical owner. Removed the reference-phrase-specific exclusion; no production blacklist of complete sentences/IDs.

Candidate040 was never installed in backend and is superseded, not silently overwritten. wheels-candidate-007/STATUS.json marks it not for consumer installation. Corrected unique source041/rulescontext11-physical-frames wheel008 SHA256c6980936517e959ee23c9e6540d90646ece262d8ef2978a90ccd2b10cec7ffae; previous040manifest retained. All19frame tests plus controls81passed; currentfullNLP1727passed in7.52s. Schema/Ruff/diff passed. Final041sdist rebuilt after test-only formatting; pre-format archive preserved separately, final wheel/source and sdist/source bytes matched. Build order lesson: normalize all source/tests before final archive generation; never substitute an intermediate archive as final evidence.

Nine publicCLI baseline039/candidate041 comparisons passed, including conceptual promotion/legal contexts unchanged from039. Matrix22literal quantity/amount/currency still matches; no overall relation/acoustic accuracy claimed. Artifacts frame-scope-041-001 and wheels-candidate-008; raw failed/corrected040/041logs retained. Targeted independent recheck of this single correction and final041artifact identity is next, not another broad sweep. Backend remains verified039. No new branches/model/ASR/production/remote operation.

T8read-only map clarified that actual unit-only MP0002 uses resolucionDIMENSION/clavealto, notDIMENSIONES_NUEVAS; actual MP0001chain is unknown-axis and has no proposal. No038serialized operandos-chain example was found. Next T8implementation must reproduce the projector's operand contract with a controlled public input and retain real unknown-axis review; do not assume allchains meanunit-only or invent operand-axis assignments from counts. Existing typed human-review events/evidence/history invariants must be retained.

### L47 — Corrected frame041 committed; direct unit confirmation is next

Scoped independent040→041recheck reproduced the two040conceptual falsepositives and confirmed041fix with only direct regressions (bareun/dosframes, contiguous500mmmeasure, nesteddoorhandle/frameownrails, negation/offsets). Wheel/finalsdist/source bytes and embedded041manifest/matrixfixture agree, no blocker. Parent19frame tests passed; NLPcommit564322e nowcontains the coherent041correction, existingbranch05 (no new branch). Backend039was separately committed287da61/971fullgreen; current staged041consumer RED1physicalframefailed039 with2conceptnegative controls passing, then34focusedpassed041. A real captureAPIregression was added before normalization/fullsuite; one isolated backend041fullsuite is running. No ASR/model/production/push operation.

T8next inline frontend unit is deliberately narrow and real: knownaxis MISSING_UNIT/DIMENSION suggestion already has value/axis/owner, so provide direct confirmation without retyping. Existing valid corrections must keep their workflow; incomplete dimensions must not enable confirmation; saved exact-capture/evidence-bound human decisions must reopen unchanged. Reuse current individual-confirmation snapshots and voice-field resolver, no new backend event schema. This does NOT solve unknown-axis operand assignment or replace component text-dimension editor; those remain open rather than inferred from operand order/count. Public031/041NLPprobes (explicit correct interpreter) established modernchainoperands {value,unit}, axesunknown; mapper's later systemPython/pydantic setupfailure was not a product or missing-environment blocker.

### L48 — Real direct-unit RED/GREEN and backend041 full suite

Known-unit UI fixture must use datos_tecnicos.caracteristicas_generales.dimensiones, not invented root/general keys. Two early fixture attempts failed their value precondition and are NOT product regression evidence. After correcting the actual schema and asserting prefilled75/cm, valid RED3 reproduced silent closure/missing direct action/formatting shortcut. Added narrow MISSING_UNIT+DIMENSION direct Confirmar unidad action, positive-unit readiness, voice-field resolver and existing evidence/snapshot history. Genuine valid corrections retain the prior workflow; numeric formatting alone does not confirm inferred units.

A further direct regression reproduced a real correction being blocked after earlier confirmation; centralized meaningful-correction check now precedes stale snapshot handling and emits corregido rather than reusing a stale confirmado state. Restore only matching known-unit confirmations so older unmatched history cannot override the current accepted snapshot. Existing history is never rewritten. A roundtrip-test expectation initially assumed no new record after an actual reversion/reconfirmation; trace showed a legitimate new immutable confirmation, so assertion was corrected to preserve old prefix + verify the new confirmation and unchanged subsequent reopen, not demand equal history length after real user action. No backend decision schema or DIMENSIONES_NUEVAS behavior changed by this unit.

Backend041fullsuite975passed/1deliberate duplicateZIPwarning in465.76s; exact source unchanged, ownPG16stopped and parentconfirmed no server. Rawlogs saved backend-041-verification-001. Physical-frame captureAPI regression passed in that real DB suite. Native review remains globallyOFF; independent consumer041 checks follow own checks. No ASR/weights/production/remote changes or new branches. Unknown-axis operands and component text-editor replacement remain openT8work; no axis inferred from operand order. UI component tests are not browser proof.

### L49 — Frontend verification compatibility correction

The complete frontend check stopped at type-check: three new test uses of `Array.at` are unsupported by the configured TypeScript library target (TS2550). Replaced with `slice(-1)[0]` without changing the project target or runtime behavior. Downstream checks were not run. Evidence: `/tmp/homex-frontend-unit-suite.Je48Xn`. Full verification rerun pending. Engram mirror pending: runtime session registration unavailable.

### L50 — Verified consumer041 and direct unit confirmation

Backend candidate commit `5abdc0d`: exact NLP0.1.41 wheel consumed; full isolated PostgreSQL suite975passed, one deliberate duplicate-ZIP warning. Independent artifact/guard/lock/public-adapter probes passed; parent artifact check verified43installedfiles. Historical035artifact unchanged. RDD globally off; assessment medium/under_budget, no native review started.

Frontend corrected compatibility check passed: type/lint/format,524tests across88files, build and offline OpenAPI contract. Independent isolated component probes4/4passed, repeated by parent: alto1.25m direct confirmation, incomplete-target protection, correction/history/reopen, cross-capture rejection. No browser or full persistence acceptance implied. Warnings: jsdom canvas/navigation limitations and build chunk size. Evidence copied to `frontend-unit-verification-002`, `backend-041-verification-001`, `unit-confirmation-independent-001` under the Downloads artifact root.

Risk: items3/5 for backend consumer/dependency; item3 for shared frontend form. These bounded units verified independently; the broader dimensions/relations/HITL/browser/CI requirements remain open. No production, Docker, remote push or new branches in this continuation. Engram mirror remains pending: no registered runtime identity.

### L51 — Definitive scope freeze and delivery

User: "No quiero otra propuesta, otro plan maestro, otra campaña experimental ni otro checkpoint como resultado principal. Quiero la finalización efectiva de la tarea y la entrega de los resultados definitivos."

This final pass freezes NLP0.1.41/564322e, backend5abdc0d and frontendf417532 unless actual integrated execution identifies a blocking fault. Existing full suites and independent scoped proofs are reused, not rerun. Two bounded actions: equivalent-input final NLP evaluation using frozen ASR and actual isolated integration checks. No new architecture, model, price policy, catalog categories, or intermediate checkpoints. Uncompleted original requirements are disclosed as limitations or critical blockers, not marked complete through lower pending counts. Final output: `~/Descargas/HOMEX_Evolucion_Integral_Aporte_FINAL.zip`. Candidate-only remote publication and available CI inspection authorized; no merge/main/force/deploy. Engram writes unavailable because host runtime registration is absent.
