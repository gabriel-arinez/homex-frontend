# Replay frontend evidence without overwriting baselines

This evaluator fixes the archived instrument's object-call bug using the actual
positional evidence API and `reviewProjection`. It does **not** run ASR, NLP, or
backend projection. Original scripts and results remain unchanged.

## Run with explicit paths

Use the installed Node 24 runtime; no dependency download or `tsx` is needed.
Run once per mode, always choosing a new output file:

```sh
node scripts/evaluation/run_frontend_eval.ts \
  --input /path/to/audio-results.jsonl \
  --output /path/to/new-corrected-frontend.jsonl \
  --mode A_AUDIO_REAL \
  --provenance original_flawed_asr_replay
```

Use `B_GUION_ORIGINAL` for script-mode records. Both modes use the recorded
`texto_enviado_nlp` string, otherwise `request.texto` (the actual submitted NLP
payload used by archived B records). An explicitly empty string remains invalid;
neither mode substitutes `guion_original`. `transcript_source` identifies the
selected payload field. The output
parent directory must already exist; existing outputs are refused, including a
race at creation time. Invalid arguments/JSON or write failures exit nonzero.
Per-row failures are exported with `status: error`; a completed batch can contain
errors, whose count is printed. A batch containing errors exits nonzero **after**
exporting its records. Inspect them before making aggregate claims.

## Interpret provenance and identities

| Output                             | Meaning                                                                                                                      |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `original_flawed_asr_replay`       | Corrected frontend replay of archived inputs from the flawed ASR instrument, not corrected ASR results.                      |
| `new_service_evaluation`           | Replay of separately generated service-evaluation records; service execution and its provenance must be verified separately. |
| `evaluation_scope`, `asr_verified` | Always `frontend_replay_only`, `false`; no end-to-end acoustic correctness is asserted.                                      |
| `case_id`                          | Explicit corpus `case_id`, otherwise legacy `id`; original `id` remains `source_id`.                                         |
| `capture_id`                       | Only explicit `capture_id`, otherwise null; a corpus case is not a capture.                                                  |
| `candidates`, `pending`            | Separate identity envelopes with untouched `source_candidate` / `source_pending` records.                                    |

Each row exports the real review projection, original candidate/pending messages,
full transcript evidence (including categories, decisions and resolved states),
and exact display segments. Evidence retains consumer-native `candidateId`;
identity envelopes expose `candidate_id` and `pending_id` without overwriting
source IDs. Optional `humanReviews` passes through unchanged. Missing NLP,
projection, candidates, pending arrays, or actual NLP text yields an explicit
error rather than a successful empty evaluation. Upstream errors and ASR metadata
remain visible. New `errors: [{stage, type, message, ...}]` and legacy
`error_fatal`, `error_asr`, `error_nlp`, `error_proyeccion` are preserved under
`source_errors`. Any upstream failure suppresses evidence even when stale partial
NLP/projection objects exist. Importing the module does not execute a batch.

## Verify

```sh
./node_modules/.bin/vitest run src/tests/prf04/frontend-evaluation.spec.ts src/tests/prf04/voice-evidence.spec.ts
```

The archived-shape fixture covers offsets, messages, review state and independent
identities. Negative tests cover failed audio without transcript substitution,
missing NLP/projection, malformed projection, and exclusive CLI output creation.

Explicit NLP `NO_PROPOSAL` without upstream failure is exported as
`status: no_proposal`, not as a furniture proposal or a broken evaluation.
Its transcript segments remain neutral and original candidates remain available
in their identity envelopes. This preserves the engine abstention; it does not
certify that its scope decision was semantically correct. Missing projection
without explicit `NO_PROPOSAL`, or any upstream failure, remains an error.
