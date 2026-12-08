# Integral intelligent contribution evolution

Objective: implement the user's HOMEX semantic, projection, acoustic-evaluation and HITL requirements across three candidate repositories without production changes.
Branch chain: `candidate/integral-aporte` → `candidate/integral-aporte-01-evaluation` (frontend); backend first candidate in isolated `.worktrees/integral-backend`. Delivery: `auto-chain`; approved chain strategy: `feature-branch-chain`. Forecast: substantially over 400 authored lines, sliced by coherent behavior; no push or PR creation authorized.
Verification: deterministic RED/GREEN regressions, existing repository suites, real local services/browser, exact-candidate CI when separately authorized; never infer passing results.

## Specs

The following requirement anchors quote the user's wording. The complete original request in the conversation remains authoritative; these anchors do not narrow its scope.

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

| ID  | Specs        | Unit                                                                                       | Route                                                                  | Status                                                        | Commit / evidence                                                       |
| --- | ------------ | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------- |
| T1  | S1,S2,S3,S16 | Preserve instruments and record exact baseline                                             | inline                                                                 | initial preservation complete; corpus/model inventory pending | `initial-integrity.json`; all three audited HEADs match                 |
| T2  | S2           | Correct ASR evaluator against effective service, fail visibly, preserve effective metadata | delegated: parallel independent evaluator units, disjoint repositories | in progress                                                   | RED/GREEN required                                                      |
| T3  | S3           | Correct frontend evidence evaluator and export identities                                  | delegated: parallel independent evaluator units, disjoint repositories | in progress                                                   | Original object call confirmed against positional signature             |
| T4  | S2,S14       | Correct comparisons; inventory all ingestions, historical audio and semantic references    | inline; explorer only for bounded map uncertainty                      | pending                                                       | Audio archive completeness unverified                                   |
| T5  | S4,S5        | Monetary semantics, currency, percentage discounts, acoustic-risk separation               | inline                                                                 | pending                                                       | Must pin negative cases and decimal behavior                            |
| T6  | S6,S7        | Context segmentation, colors, normalized recovery and nonblocking conditions               | inline                                                                 | pending                                                       | No corpus-ID exceptions                                                 |
| T7  | S8           | Component/material/accessory scope and internal quantities                                 | inline                                                                 | pending                                                       | Mandatory 22-case matrix                                                |
| T8  | S9,S11       | Structured dimensions/thickness and historical compatibility                               | inline                                                                 | pending                                                       | Independent verification required for persisted/shared contract changes |
| T9  | S10          | Approved catalog equivalents and supported product flows                                   | inline                                                                 | pending                                                       | No automatic category creation                                          |
| T10 | S11          | Evidence IDs, destinations, typed actions, shared severity and human-decision traceability | inline                                                                 | pending                                                       | Shared-contract risk requires independent verification                  |
| T11 | S9,S12       | Typed HITL controls, reactive review states and browser coverage                           | inline                                                                 | pending                                                       | Browser proof not yet run                                               |
| T12 | S13          | Critical-audio inspection and independently controlled acoustic evaluation                 | inline; long runs delegated when applicable                            | pending                                                       | Must locate MP-0087/PIS-0009 originals before conclusions               |
| T13 | S14          | Full local stack, persistence/reopen, manual/catalog compatibility and exact-candidate CI  | bounded verification delegates as applicable                           | pending                                                       | Remote session/destination authorization not established                |
| T14 | S15,S16      | Unique package/wheel version, hashes, reproducibility and final ZIP                        | inline                                                                 | pending                                                       | No wheel built; no final ZIP claimed                                    |

## Log

### L1 — Original authorization and scope

Source: user message titled “HOMEX — Evolución integral del aporte inteligente: semántica, proyección y Human-in-the-Loop”, sections 1–14, in this conversation. The full original message has not been exported to disk; recover it from the conversation before extending this specification. All its requirements remain in scope, including acceptance criteria not repeated in the anchors above.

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
