# Resume HOMEX integral contribution work

**Development resumed explicitly by the user: "continua con el desarrollo".**
The earlier stop and pre-publication checkpoint remain historical. Resume from
current task log L41, keeping038evaluated outputs separate from future039consumer.
No new price-confirmation policy, production change, merge or deployment authorized.

## Current verified continuation

- NLP relations HEAD `564322e`, version0.1.41:1727tests passed; wheel008 SHA256 `c6980936517e959ee23c9e6540d90646ece262d8ef2978a90ccd2b10cec7ffae`.
- Backend HEAD `5abdc0d`: consumer041 committed,975tests passed with one known warning; independent artifact and behavior probes passed.
- Frontend direct known-axis unit confirmation:524tests, type/lint/format, build and offline contract passed;4independent component probes passed. See L49–L50 for exact limits.
- Next: structured dimension operand/axis ownership and human decisions; full browser/API/persistence verification remains outstanding. No broad price-confirmation policy approved.
- Earlier tables/checkpoints below are historical. Current git status and L50 supersede their039/040candidate pointers. No remote push performed in this continuation.

## Read first

1. This file, then `odd/tasks/integral-aporte.md` (task table and L38; L1 retains
   the complete original request).
2. `~/Descargas/HOMEX_Evolucion_Integral_Aporte/checkpoint-005/resume.json`.
3. Actual candidate git status before any resumed work. Archives are evidence,
   not permission to deploy or overwrite working trees.

## Exact working boundaries

| Repository / directory under /home/gabriel/HOMEX | Candidate             | HEAD                                                   | Meaning                                                                      |
| ------------------------------------------------ | --------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| homex-frontend                                   | 04-acoustic-reference | see current git HEAD; final changes documentation only | Corrected evaluator and readable evidence helpers; no real-browser proof     |
| .worktrees/integral-backend                      | 06-service-inputs     | 287da61                                                | Installed **0.1.39**, full971passed; independent identity/behavior checked   |
| .worktrees/integral-nlp                          | 04-colors             | 8b8d6f5                                                | Frozen **0.1.38**, used in full audio experiment                             |
| .worktrees/integral-nlp-relations                | 05-relations          | ce6c1e6 + staged040                                    | Matrix22 committed; source/frame040 staged, independent verification pending |

Branch names have prefix `candidate/integral-aporte-`. Primary backend/NLP main
checkouts remain at audited ecd3966/aec079e. Do not confuse 039 source with the 038
experiment. Current full SHAs, patches and statuses are in checkpoint resume.json.

## Observed evaluation, not an accuracy claim

- Canonical Small CPU/int8 offline ASR: **158 audio + 158 script + 9 controls**,
  zero stage errors; 13:27.90 runtime. Audio89 proposals/69 abstentions;
  scripts93/65; controls8/1. Migration-only catalog is not verified production catalog.
- **523 input/model/wheel/installed-file hashes unchanged**. Original recordings,
  baselines and scripted references were not overwritten.
- Existing audio versus script comparison: **158 unique pairs**, accuracy/WER
  explicitly unscored. No complete aligned verified semantic reference exists yet.
- Frontend helper replay: **316 records, zero instrumentation errors**;
  182ok/134no_proposal. NOT browser, save/reopen or end-to-end HITL evidence.
- MP-0087: human heard3200; canonical ASR repeatedly13200. Both results retained,
  never corrected from the script. PIS-0009: ASR80mm; speech not human verified;
  both streams abstain. Agreement is not an acoustic confidence guarantee.

## Test evidence: preserve the distinctions

- Final color038 NLP suite1672passed, schema/Ruff passed; source/wheel independently checked.
- Backend038 full run928passed/36failed:33stale current-rules expectations,
  3executor evaluation-mode setup differences. Corrected scoped recheck97passed.
  Earlier29 identity/adapter checks passed. **No fresh final full-suite green claim.**
- Handle source before extra test1683passed. Final039full1683passed/1failed
  (new test incorrectly assumed lowercase literal name); corrected test-only
  casefold selection, scoped12passed. Source/wheel independently verified.
  **No fresh final039 full-suite green claim.**
- Instruments combined38passed. Prior frontend520tests/checks/build passed;
  no claim that these prove current browser behavior.

## Artifact map

All paths below are relative to `~/Descargas/HOMEX_Evolucion_Integral_Aporte/`:

| Path                                | Purpose                                                                                    |
| ----------------------------------- | ------------------------------------------------------------------------------------------ |
| effective-asr-full-038-001          | Complete canonical audio, script, candidate, pending and diagnostic-control records        |
| full-038-runtime-001                | Exact command/settings, timing, catalog, before/after hashes and stopped-cluster proof     |
| full-comparison-038-001             | 158-pair operational comparison; complete records/entities; explicitly unscored            |
| frontend-full-038-replay-001        | Corrected evidence/category/segment/state/message exports for316records                    |
| service-inputs-001/preparation.json | 157copied WAVs +1explicit missing-WAV recovery, hashes and converter command               |
| human-acoustic-reference-001.json   | Exact human MP0087price-fragment quote and audio hashes                                    |
| wheels-candidate-005                | Authoritative038wheel, SHA3e9152cee4c9ba7bb1e72ab3f40cd65778cc9b0d7d1e800deeb9d6da52bce274 |
| wheels-candidate-006                | Authoritative039wheel, SHA26a5789a276b3bee79520995528643e19023f513e6ddd5f876d6dffc8d46f0c0 |
| backend-038-verification            | Original failed full log and passing scoped recheck                                        |
| checkpoint-005                      | Latest handoff package contents, integrity manifest, code patches and resume state         |

Earlier intermediate037wheels003 are stale; authoritative037was wheel004.
Never silently replace historical same-version artifacts.

## Continuation priorities, only when work resumes

1. Reconcile task table, actual source and evaluated outputs; inspect the22-item
   MP0080–MP0101 matrix against original scripts before claiming semantic accuracy.
2. Preserve reviewed039handle fix; synchronize its consumer only in a separately
   identified candidate experiment, not retroactively in038results.
3. Finish contextual clauses, material/frame ownership, internal distributions,
   structured dimensions/thickness, catalog scope and evidence/severity contracts.
4. Complete typed HITL controls and actual browser, Redis/Celery, persistence,
   navigation and save/reopen verification. Helper replay is not a substitute.
5. Preserve real ASR metadata and investigate numeric risk independently of semantics.
   No validated selective confidence trigger exists; no arbitrary avg_logprob threshold
   or routine confirmation policy has been approved. Do not make the old question a
   blanket blocker for other work; disclose the unresolved design tradeoff.
6. Complete exact-candidate CI only after separate explicit remote authorization;
   consolidate final requested ZIP only when honestly complete.

## Safe local checks

```sh
cd /home/gabriel/HOMEX/.worktrees/integral-backend
git status --short
uv lock --offline --check
sha256sum --check vendor/homex_nlp-0.1.38.sha256
```

Do not run sync/install against primary or production environments. Existing isolated
backend .venv is retained. All task-owned PostgreSQL clusters are stopped and scratch
was removed after proof retention; archived /tmp paths are NOT live environments.
Recreate isolated services only if necessary for new checks. Do not rerun full ASR
just to reconstruct already saved results.

No production, Docker, Cloudflare, homex-deploy, push, PR or merge authorized.
Only prior unauthenticated public PyPI locked-download permission exists; no remote
CI/SSH/GitHub session permission is inferred. No authoritative Engram runtime identity
was available: attributed writes were prohibited, mirror pending, no substitute session.

## Later authorization: publish candidate branches only

After the development stop, the user explicitly authorized configured Git
credentials to push the14candidate branches to the three exact GitHub origins
(gabriel-arinez/homex-frontend, homex-backend and homex-nlp), and verify their refs.
No force, main changes, PR/merge, workflow dispatch or deployment authorized.
See task log L39 and artifact `remote-publication-001` for the observed result.
This supersedes the earlier no-push boundary only for this bounded publication;
it does not authorize more implementation or unrelated remote operations.

### Publication attempt outcome — not uploaded

The first read-only HTTPS `git ls-remote` failed after134seconds: could not connect
to github.com:443. **No push command was invoked. All14candidate branches remain
local; backend/NLP were not attempted.** Credentials were not tested. Publication
logs are in `remote-publication-001`; no remote SHA/main verification was possible.
After connectivity is restored, resume the already-authorized bounded candidate
push, without force/main changes/merge/deployment, and verify exact SHAs afterward.
Do not assume that the preceding authorization means publication succeeded.

## Resumed verification in progress

Read task log L41–L43 for current state. The consumer039full PostgreSQL suite is
running once; the matrix22literal reference unit has1708current-source NLP tests
passing. Original038ASRoutputs remain frozen. The old stop/install/push outcome
sections above are historical and do not override the resumed-state header.

## Latest resumed milestones

Backend287da61 consumes039 and passed971fulltests; it has not installed040. NLP
ce6c1e6 preserves the22literal reference matrix. Current staged040frame candidate
passed1722tests and preserves22existing semantic payloads except rules/latency.
Independent040verification and T8 dimension-action mapping are in progress; read
L44–L45 before editing. No extra candidate branches or ASR rerun were created.
