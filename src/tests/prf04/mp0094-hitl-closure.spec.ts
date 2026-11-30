import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TranscriptEvidence from '@/modules/capturas/components/TranscriptEvidence.vue'
import { categorizeEvidenceLabel } from '@/modules/capturas/voiceEvidence'
import {
  confirmarEspesorComponente,
  puedeAplicarEspesor,
  puedeCorregirEspesor,
  seccionDePendiente,
} from '@/modules/proformas/services/pendientesAsistencia'
import type { PendienteAsistida } from '@/generated/api'

describe('MP-0094 HITL closure', () => {
  it('classifies SELECCION_COLOR as info and inferred UNRESOLVED as review, never conflict', () => {
    expect(categorizeEvidenceLabel('SELECCION_COLOR', 'ACCEPTED')).toBe('info')
    expect(categorizeEvidenceLabel('ESPESOR', 'UNRESOLVED')).toBe('review')
    expect(categorizeEvidenceLabel('PRECIO_AMBIGUO', 'UNRESOLVED')).toBe('conflict')

    const wrapper = mount(TranscriptEvidence, {
      props: {
        text: 'Mesón engrosado a treinta. Color a elección.',
        evidence: [
          {
            label: 'ESPESOR',
            start: 18,
            end: 25,
            text: 'treinta',
            decision: 'UNRESOLVED',
            reason: 'Unidad inferida',
          },
          {
            label: 'SELECCION_COLOR',
            start: 27,
            end: 43,
            text: 'Color a elección',
            decision: 'ACCEPTED',
          },
        ],
      },
    })
    expect(wrapper.find('mark.cat--review').text()).toBe('treinta')
    expect(wrapper.find('mark.cat--info').text()).toBe('Color a elección')
    expect(wrapper.find('mark.cat--conflict').exists()).toBe(false)
  })

  it('enforces reactive preconditions for thickness assignment, correction, and direct confirmation', () => {
    const componentes = [
      { uid: 'uid-meson', nombre: 'mesón', espesor: '' },
      { uid: 'uid-estante', nombre: 'estante', espesor: '18 mm' },
    ]
    const unassigned: PendienteAsistida = {
      codigo: 'ESPESOR_SIN_COMPONENTE',
      ruta: 'especificacion.datos_tecnicos.componentes',
      mensaje: 'Se detectaron 15 mm de espesor.',
      resolucion: { tipo: 'ESPESOR_SIN_COMPONENTE', valor: '15 mm' },
    }
    expect(puedeAplicarEspesor(unassigned, undefined, componentes)).toBe(false)
    expect(puedeAplicarEspesor(unassigned, 'uid-meson', componentes)).toBe(true)
    expect(puedeCorregirEspesor(unassigned, 'uid-meson', componentes)).toBe(false)
    expect(puedeCorregirEspesor(unassigned, 'uid-estante', componentes)).toBe(true)

    const mesonInferred: PendienteAsistida = {
      codigo: 'ESPESOR_SIN_COMPONENTE',
      ruta: 'pieza-1.espesor',
      seccion: 'estructura',
      mensaje: '¿El mesón tiene 30 mm de espesor?',
      resolucion: { tipo: 'COMPONENTE', uid: 'uid-meson', campo: 'espesor', valor: '30 mm' },
    }
    expect(seccionDePendiente(mesonInferred)).toBe('estructura')
    expect(confirmarEspesorComponente(mesonInferred, componentes)).toBe('uid-meson')
    expect(componentes[0]!.espesor).toBe('30 mm')
  })
})
