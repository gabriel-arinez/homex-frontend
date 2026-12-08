import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { evaluateFrontendRow } from '../../../scripts/evaluation/run_frontend_eval'

// Representative archived field names and shapes; no private audio paths are required.
const fixture = () => ({
  id: 'MP-0080',
  guion_original: 'Una cocineta con otro texto',
  texto_enviado_nlp: 'Una cocineta 3800',
  asr: {
    asr_service_meta: {
      asr_service_note: "'AsrService' object has no attribute 'transcribe_file'",
    },
  },
  resultado_nlp: {
    candidates: [
      {
        candidate_id: 'c15',
        label: 'PRECIO_AMBIGUO',
        start: 13,
        end: 17,
        text: '3800',
        decision: 'UNRESOLVED',
        reason: 'Confirm price mode',
      },
    ],
  },
  proyeccion_backend: {
    comercial: { nombre: 'Cocineta', cantidad: 1, precio_unitario: '3800.00' },
    especificacion: {
      datos_tecnicos: {
        caracteristicas_generales: {
          dimensiones: { ancho: { valor: 130, unidad: 'cm' } },
        },
        componentes: [],
      },
    },
    pendientes: [
      {
        id: 'pending-price',
        codigo: 'PRECIO_AMBIGUO',
        ruta: 'comercial.precio_unitario',
        evidencias: ['c15'],
        fragmento: '3800',
        mensaje: 'Confirm amount and mode',
      },
    ],
  },
})
const options = { mode: 'A_AUDIO_REAL', provenance: 'original_flawed_asr_replay' } as const

it('exports explicit NO_PROPOSAL as an abstention, not a furniture success or an instrument error', () => {
  const row = {
    ...fixture(),
    resultado_nlp: { status: 'NO_PROPOSAL', candidates: [] },
    proyeccion_backend: null,
  }
  const result = evaluateFrontendRow(row, options)
  expect(result.status).toBe('no_proposal')
  expect(result.review_error).toBeNull()
  expect(result.evidence_error).toBeNull()
  expect(result.transcript_evidence).toEqual([])
  expect(result.evidence_segments.map((part) => part.text).join('')).toBe(row.texto_enviado_nlp)
  expect(evaluateFrontendRow({ ...row, error_nlp: 'failed' }, options).status).toBe('error')
})

describe('corrected frontend evaluation', () => {
  it('replays actual NLP input with positional evidence, real projection and separate identities', () => {
    const row = fixture()
    const result = evaluateFrontendRow(row, options)
    expect(result.status).toBe('ok')
    expect(result.case_id).toBe('MP-0080')
    expect(result.capture_id).toBeNull()
    expect(result.review_projection?.dimensions).toEqual({ ancho: '130 cm' })
    expect(result.transcript_evidence).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          text: '3800',
          candidateId: 'c15',
          category: 'conflict',
          decision: 'UNRESOLVED',
          reason: 'Confirm price mode',
        }),
      ]),
    )
    expect(result.evidence_segments.map((part) => part.text).join('')).toBe(row.texto_enviado_nlp)
    expect(result.candidates[0]).toEqual({
      case_id: 'MP-0080',
      capture_id: null,
      candidate_id: 'c15',
      source_candidate: row.resultado_nlp.candidates[0],
    })
    expect(result.pending[0]).toEqual({
      case_id: 'MP-0080',
      capture_id: null,
      pending_id: 'pending-price',
      source_pending: row.proyeccion_backend.pendientes[0],
    })
    expect(result.source_asr).toEqual(row.asr)
    expect(result.provenance).toBe('original_flawed_asr_replay')
    expect(result.asr_verified).toBe(false)
  })

  it('prefers explicit case/capture identities without overwriting candidate or pending IDs', () => {
    const result = evaluateFrontendRow(
      { ...fixture(), case_id: 'corpus-case', capture_id: 'capture-9' },
      options,
    )
    expect(result.case_id).toBe('corpus-case')
    expect(result.source_id).toBe('MP-0080')
    expect(result.candidates[0]?.capture_id).toBe('capture-9')
    expect(result.candidates[0]?.candidate_id).toBe('c15')
    expect(result.pending[0]?.pending_id).toBe('pending-price')
  })

  it('passes human reviews without altering original candidates', () => {
    const row = fixture()
    const result = evaluateFrontendRow(
      { ...row, humanReviews: [{ field: 'precio_ambiguo', state: 'reviewed' }] },
      options,
    )
    expect(result.transcript_evidence.find((item) => item.candidateId === 'c15')).toMatchObject({
      decision: 'ACCEPTED',
      resolved: true,
      category: 'commercial',
      reason: 'Validado en revisión humana',
    })
    expect(result.candidates[0]?.source_candidate).toEqual(row.resultado_nlp.candidates[0])
  })

  it('does not substitute a script for absent or empty audio NLP text', () => {
    for (const text of [undefined, '']) {
      const result = evaluateFrontendRow(
        { ...fixture(), texto_enviado_nlp: text, error_asr: 'ASR failed' },
        options,
      )
      expect(result.status).toBe('error')
      expect(result.transcript_evidence).toEqual([])
      expect(result.evidence_error).toMatch(/texto_enviado_nlp/)
      expect(result.transcript).toBe(text ?? null)
    }
  })

  it('reports missing NLP and projection rather than synthesizing successful evidence', () => {
    const result = evaluateFrontendRow(
      { ...fixture(), resultado_nlp: null, proyeccion_backend: null },
      options,
    )
    expect(result.status).toBe('error')
    expect(result.review_error).toMatch(/projection/i)
    expect(result.evidence_error).toMatch(/NLP/)
    expect(result.transcript_evidence).toEqual([])
  })

  it('reports malformed projection and preserves exact failure details', () => {
    const result = evaluateFrontendRow(
      {
        ...fixture(),
        proyeccion_backend: { especificacion: { datos_tecnicos: null } },
        error_nlp: 'upstream failed',
      },
      options,
    )
    expect(result.status).toBe('error')
    expect(result.review_error).toMatch(/datos técnicos/)
    expect(result.source_errors.error_nlp).toBe('upstream failed')
    expect(result.transcript_evidence).toEqual([])
  })
})

it('runs explicitly with local Node and refuses existing output and incomplete arguments', () => {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'homex-frontend-eval-'))
  console.log(`Evaluation test scratch: ${scratch}`)
  const input = path.join(scratch, 'input.jsonl')
  const output = path.join(scratch, 'output.jsonl')
  fs.writeFileSync(input, JSON.stringify(fixture()) + '\n')
  const script = 'scripts/evaluation/run_frontend_eval.ts'
  const args = [
    script,
    '--input',
    input,
    '--output',
    output,
    '--mode',
    options.mode,
    '--provenance',
    options.provenance,
  ]
  const first = spawnSync(process.execPath, args, { encoding: 'utf8' })
  expect(first.stderr).toBe('')
  expect(first.status).toBe(0)
  expect(JSON.parse(fs.readFileSync(output, 'utf8')).case_id).toBe('MP-0080')
  const before = fs.readFileSync(output, 'utf8')
  const second = spawnSync(process.execPath, args, { encoding: 'utf8' })
  expect(second.status).toBe(1)
  expect(second.stderr).toContain('Output already exists')
  expect(fs.readFileSync(output, 'utf8')).toBe(before)
  const missing = spawnSync(process.execPath, [script], { encoding: 'utf8' })
  expect(missing.status).toBe(1)
  expect(missing.stderr).toContain('Usage:')
})

it('uses the archived B request payload and records transcript provenance', () => {
  const row = fixture()
  const archivedB = {
    ...row,
    texto_enviado_nlp: undefined,
    request: { texto: row.texto_enviado_nlp },
  }
  const result = evaluateFrontendRow(archivedB, { ...options, mode: 'B_GUION_ORIGINAL' })
  expect(result.status).toBe('ok')
  expect(result.transcript).toBe(row.texto_enviado_nlp)
  expect(result.transcript_source).toBe('request.texto')
  expect(result.evidence_segments.map((part) => part.text).join('')).toBe(row.texto_enviado_nlp)
  expect(evaluateFrontendRow({ ...archivedB, texto_enviado_nlp: '' }, options).status).toBe('error')
  expect(
    evaluateFrontendRow({ ...archivedB, texto_enviado_nlp: 'explicit input' }, options)
      .transcript_source,
  ).toBe('texto_enviado_nlp')
})

it('preserves new and legacy upstream errors and never highlights stale partial results', () => {
  const errors = [
    { stage: 'asr', type: 'RuntimeError', message: 'Service failed', details: { retry: false } },
  ]
  for (const failure of [
    { errors },
    { error_fatal: 'fatal failure' },
    { error_asr: 'ASR failed' },
    { error_nlp: 'NLP failed' },
    { error_proyeccion: 'Projection failed' },
  ]) {
    const result = evaluateFrontendRow({ ...fixture(), ...failure }, options)
    expect(result.status).toBe('error')
    expect(result.transcript_evidence).toEqual([])
    expect(result.evidence_segments).toEqual([])
    expect(result.evidence_error).toMatch(/upstream/i)
    expect(result.source_errors).toMatchObject(failure)
  }
})

it('runs archived B via Node and exports failed rows before exiting nonzero without script fallback', () => {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'homex-frontend-eval-'))
  console.log(`Evaluation correction scratch: ${scratch}`)
  const input = path.join(scratch, 'input.jsonl')
  const output = path.join(scratch, 'output.jsonl')
  const row = fixture()
  fs.writeFileSync(
    input,
    JSON.stringify({
      ...row,
      texto_enviado_nlp: undefined,
      request: { texto: row.texto_enviado_nlp },
    }) + '\n',
  )
  const args = [
    'scripts/evaluation/run_frontend_eval.ts',
    '--input',
    input,
    '--output',
    output,
    '--mode',
    'B_GUION_ORIGINAL',
    '--provenance',
    options.provenance,
  ]
  const success = spawnSync(process.execPath, args, { encoding: 'utf8' })
  expect(success.stderr).toBe('')
  expect(success.status).toBe(0)
  const failedOutput = path.join(scratch, 'failed.jsonl')
  args[4] = failedOutput
  fs.writeFileSync(
    input,
    JSON.stringify({
      ...row,
      texto_enviado_nlp: undefined,
      errors: [{ stage: 'asr', type: 'RuntimeError', message: 'failed' }],
    }) + '\n',
  )
  const failure = spawnSync(process.execPath, args, { encoding: 'utf8' })
  expect(failure.status).toBe(1)
  const exported = JSON.parse(fs.readFileSync(failedOutput, 'utf8'))
  expect(exported.status).toBe('error')
  expect(exported.transcript).toBeNull()
  expect(exported.transcript_source).toBeNull()
  expect(exported.transcript_evidence).toEqual([])
  expect(exported.source_errors.errors[0].message).toBe('failed')
  expect(JSON.parse(fs.readFileSync(output, 'utf8')).transcript_source).toBe('request.texto')
})
