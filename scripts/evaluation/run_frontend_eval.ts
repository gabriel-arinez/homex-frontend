import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
import { reviewProjection } from '../../src/modules/capturas/reviewProjection.ts'
import {
  buildFurnitureTranscriptEvidence,
  evidenceSegments,
  type HumanReviewStatus,
  type NlpCandidateLike,
  type VoiceEvidence,
} from '../../src/modules/capturas/voiceEvidence.ts'

type Proposal = Parameters<typeof reviewProjection>[0]
type Options = {
  mode: 'A_AUDIO_REAL' | 'B_GUION_ORIGINAL'
  provenance: 'original_flawed_asr_replay' | 'new_service_evaluation'
}
const record = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
const message = (error: unknown) => (error instanceof Error ? error.message : String(error))

/** Replay frontend consumers only; this function never transcribes audio or calls NLP. */
export function evaluateFrontendRow(row: Record<string, unknown>, options: Options) {
  const caseId = row.case_id ?? row.id ?? null
  const captureId = row.capture_id ?? null
  const request = record(row.request) ? row.request : null
  const transcriptSource =
    typeof row.texto_enviado_nlp === 'string'
      ? 'texto_enviado_nlp'
      : typeof request?.texto === 'string'
        ? 'request.texto'
        : null
  const transcript =
    transcriptSource === 'texto_enviado_nlp'
      ? (row.texto_enviado_nlp as string)
      : transcriptSource === 'request.texto'
        ? (request!.texto as string)
        : null
  const sourceErrors = {
    errors: row.errors ?? [],
    error_fatal: row.error_fatal ?? null,
    error_asr: row.error_asr ?? null,
    error_nlp: row.error_nlp ?? null,
    error_proyeccion: row.error_proyeccion ?? null,
  }
  const upstreamFailed = Boolean(
    (Array.isArray(sourceErrors.errors) ? sourceErrors.errors.length : sourceErrors.errors) ||
    sourceErrors.error_fatal ||
    sourceErrors.error_asr ||
    sourceErrors.error_nlp ||
    sourceErrors.error_proyeccion,
  )
  const nlp = record(row.resultado_nlp) ? row.resultado_nlp : null
  const projection = record(row.proyeccion_backend) ? row.proyeccion_backend : null
  const noProposal = nlp?.status === 'NO_PROPOSAL' && !projection && !upstreamFailed
  const candidates = Array.isArray(nlp?.candidates) ? nlp.candidates : []
  const pending = Array.isArray(projection?.pendientes) ? projection.pendientes : []
  const humanReviews = Array.isArray(row.humanReviews) ? row.humanReviews : []
  let review: ReturnType<typeof reviewProjection> | null = null
  let reviewError: string | null = null
  let evidenceError: string | null = null
  let evidence: VoiceEvidence[] = []
  let segments: ReturnType<typeof evidenceSegments> = []
  try {
    if (!projection && !noProposal) throw new Error('Missing backend projection')
    if (projection) review = reviewProjection(projection as Proposal)
  } catch (error) {
    reviewError = message(error)
  }
  try {
    if (!transcript?.trim())
      throw new Error(
        'Missing nonempty texto_enviado_nlp or request.texto; script fallback is forbidden',
      )
    if (!nlp) throw new Error('Missing NLP result')
    if (upstreamFailed) throw new Error('Upstream stage error; evidence replay unavailable')
    if (!Array.isArray(nlp.candidates)) throw new Error('Missing NLP candidates array')
    if (!noProposal && (!projection || reviewError))
      throw new Error('Backend projection unavailable or invalid')
    if (!noProposal && !Array.isArray(projection?.pendientes))
      throw new Error('Missing projection pendientes array')
    if (!noProposal)
      evidence = buildFurnitureTranscriptEvidence(
        transcript,
        projection as Proposal,
        pending as Parameters<typeof buildFurnitureTranscriptEvidence>[2],
        candidates as NlpCandidateLike[],
        humanReviews as HumanReviewStatus[],
      )
    segments = evidenceSegments(transcript, evidence)
  } catch (error) {
    evidenceError = message(error)
  }
  return {
    case_id: caseId,
    capture_id: captureId,
    source_id: row.id ?? null,
    modo: options.mode,
    provenance: options.provenance,
    evaluation_scope: 'frontend_replay_only',
    asr_verified: false,
    status:
      reviewError || evidenceError || upstreamFailed ? 'error' : noProposal ? 'no_proposal' : 'ok',
    nlp_status: nlp?.status ?? null,
    transcript,
    transcript_source: transcriptSource,
    source_asr: row.asr ?? null,
    source_errors: sourceErrors,
    has_projection: Boolean(projection),
    review_projection: review,
    review_error: reviewError,
    transcript_evidence: evidence,
    evidence_segments: segments,
    evidence_error: evidenceError,
    candidates: candidates.map((candidate: unknown) => ({
      case_id: caseId,
      capture_id: captureId,
      candidate_id: record(candidate) ? (candidate.candidate_id ?? null) : null,
      source_candidate: candidate,
    })),
    pending: pending.map((item: unknown) => ({
      case_id: caseId,
      capture_id: captureId,
      pending_id: record(item) ? (item.id ?? null) : null,
      source_pending: item,
    })),
    human_reviews: humanReviews,
  }
}

const usage =
  'Usage: node scripts/evaluation/run_frontend_eval.ts --input <jsonl> --output <new-jsonl> --mode <A_AUDIO_REAL|B_GUION_ORIGINAL> --provenance <original_flawed_asr_replay|new_service_evaluation>'

/** Explicit paths and exclusive creation keep archived results immutable. */
export function runFrontendEvaluation(args: string[]) {
  if (args.length === 1 && args[0] === '--help') return usage
  const flags = new Map<string, string>()
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i]!
    const value = args[i + 1]
    if (
      !['--input', '--output', '--mode', '--provenance'].includes(key) ||
      !value ||
      flags.has(key)
    )
      throw new Error(usage)
    flags.set(key, value)
  }
  const input = flags.get('--input')
  const output = flags.get('--output')
  const mode = flags.get('--mode')
  const provenance = flags.get('--provenance')
  if (
    !input ||
    !output ||
    !['A_AUDIO_REAL', 'B_GUION_ORIGINAL'].includes(mode ?? '') ||
    !['original_flawed_asr_replay', 'new_service_evaluation'].includes(provenance ?? '')
  )
    throw new Error(usage)
  if (fs.existsSync(output)) throw new Error('Output already exists; choose a new path')
  const rows = fs
    .readFileSync(input, 'utf8')
    .split(/\r?\n/)
    .filter((line) => line.trim())
  const results = rows.map((line, index) => {
    const row: unknown = JSON.parse(line)
    if (!record(row)) throw new Error(`Input line ${index + 1} is not an object`)
    return evaluateFrontendRow(row, { mode, provenance } as Options)
  })
  fs.writeFileSync(output, results.map((result) => JSON.stringify(result)).join('\n') + '\n', {
    flag: 'wx',
  })
  const failures = results.filter((result) => result.status === 'error').length
  const summary = `Wrote ${results.length} frontend replay records (${failures} errors); no ASR verification performed`
  if (failures) throw new Error(summary)
  return summary
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    console.log(runFrontendEvaluation(process.argv.slice(2)))
  } catch (error) {
    console.error(message(error))
    process.exitCode = 1
  }
}
