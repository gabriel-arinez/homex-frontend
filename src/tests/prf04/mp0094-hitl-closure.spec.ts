import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import TranscriptEvidence from '@/modules/capturas/components/TranscriptEvidence.vue'
import { categorizeEvidenceLabel } from '@/modules/capturas/voiceEvidence'
import EspecificacionForm from '@/modules/proformas/components/EspecificacionForm.vue'
import {
  confirmarEspesorComponente,
  hayConflictoEspesorComponente,
  pendienteResuelto,
  puedeAplicarEspesor,
  puedeConfirmarEspesorComponente,
  puedeCorregirEspesor,
  reemplazarEspesorComponente,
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

  it('enforces reactive preconditions, detects thickness conflicts, and avoids arbitrary DIMENSIONES_NUEVAS closure', () => {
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

    // Direct confirmation works when empty, rejects when conflicting thickness exists
    const mesonInferred: PendienteAsistida = {
      codigo: 'ESPESOR_SIN_COMPONENTE',
      ruta: 'pieza-1.espesor',
      seccion: 'estructura',
      mensaje: '¿El mesón tiene 30 mm de espesor?',
      resolucion: { tipo: 'COMPONENTE', uid: 'uid-meson', campo: 'espesor', valor: '30 mm' },
    }
    expect(seccionDePendiente(mesonInferred)).toBe('estructura')
    expect(puedeConfirmarEspesorComponente(mesonInferred, componentes)).toBe(true)
    expect(hayConflictoEspesorComponente(mesonInferred, componentes)).toBe(false)
    expect(confirmarEspesorComponente(mesonInferred, componentes)).toBe('uid-meson')
    expect(componentes[0]!.espesor).toBe('30 mm')

    // Conflict: estante already has 18 mm vs proposed 30 mm
    const estanteConflict: PendienteAsistida = {
      ...mesonInferred,
      resolucion: { tipo: 'COMPONENTE', uid: 'uid-estante', campo: 'espesor', valor: '30 mm' },
    }
    expect(puedeConfirmarEspesorComponente(estanteConflict, componentes)).toBe(false)
    expect(hayConflictoEspesorComponente(estanteConflict, componentes)).toBe(true)
    expect(confirmarEspesorComponente(estanteConflict, componentes)).toBeNull()
    expect(reemplazarEspesorComponente(estanteConflict, componentes)).toBe('uid-estante')
    expect(componentes[1]!.espesor).toBe('30 mm')

    // Arbitrary measures must NOT auto-resolve DIMENSIONES_NUEVAS targeted at specific axes
    const dimPending: PendienteAsistida = {
      codigo: 'MISSING_AXIS',
      ruta: 'dimensiones',
      mensaje: 'Indique ejes y unidades.',
      propuesta: { ejes: ['lado_1'] },
      resolucion: { tipo: 'DIMENSIONES_NUEVAS', cantidad: 1 },
    }
    expect(
      pendienteResuelto(
        dimPending,
        [{ clave: 'ancho', valor: '120', unidad: 'cm' }],
        componentes,
        [],
      ),
    ).toBe(false)
  })

  it('preserves dropdown selection on equivalent updates, filters by section, and emits real evidence_ids', async () => {
    const pendings: PendienteAsistida[] = [
      {
        id: 'pending-espesor_sin_componente-abc12345',
        codigo: 'ESPESOR_SIN_COMPONENTE',
        seccion: 'estructura',
        gravedad: 'REVIEW',
        bloqueante: true,
        ruta: 'pieza-1.espesor',
        mensaje: '¿El mesón tiene 30 mm de espesor?',
        evidencias: ['c9'],
        resolucion: { tipo: 'COMPONENTE', uid: 'uid-meson', campo: 'espesor', valor: '30 mm' },
      },
      {
        id: 'pending-espesor_sin_componente-def67890',
        codigo: 'ESPESOR_SIN_COMPONENTE',
        seccion: 'estructura',
        gravedad: 'REVIEW',
        bloqueante: true,
        ruta: 'especificacion.datos_tecnicos.componentes',
        mensaje: 'Se detectaron 18 mm de espesor.',
        evidencias: ['c10'],
        resolucion: { tipo: 'ESPESOR_SIN_COMPONENTE', valor: '18 mm' },
      },
    ]
    const wrapper = mount(EspecificacionForm, {
      props: {
        studio: true,
        activeSection: 'general',
        voiceCaptureId: 42,
        detalle: {
          nombre: 'Escritorio en L',
          cantidad: '10',
          unidad: 10,
          precio_unitario: '4600.00',
          descuento: '0.00',
        },
        especificacion: {
          id: 1,
          proforma_detalle: 1,
          tipo_mueble: 1,
          tipo_mueble_info: { id: 1, codigo: 'ESCRITORIO', nombre: 'Escritorio' } as never,
          observaciones: 'Color a elección',
          datos_tecnicos: {
            componentes: [
              { uid: 'uid-meson', nombre: 'mesón', espesor: '' },
              { uid: 'uid-estante', nombre: 'estante', espesor: '' },
            ],
            caracteristicas_generales: {
              dimensiones: {
                ancho: { valor: '160', unidad: 'cm' },
                alto: { valor: '75', unidad: 'cm' },
                profundidad: { valor: '60', unidad: 'cm' },
              },
              atributos: [{ nombre: 'Material', valor: 'Melamina' }],
            },
            accesorios: ['Bandeja para teclado'],
          },
        },
        pendientesAsistencia: pendings,
        tipos: [{ id: 1, codigo: 'ESCRITORIO', nombre: 'Escritorio' }] as never,
        unidades: [{ id: 10, codigo: 'PIEZA', nombre: 'Pieza' }] as never,
      },
    })
    await flushPromises()

    // General section should NOT show estructura pendings
    expect(wrapper.findAll('.pending-card')).toHaveLength(0)

    // Switch to estructura -> both estructura pendings appear
    await wrapper.setProps({ activeSection: 'estructura' })
    expect(wrapper.findAll('.pending-card')).toHaveLength(2)

    // Select a component in the unassigned thickness dropdown
    const select = wrapper.get('select#espesor-destino-1')
    await select.setValue('uid-meson')
    expect((select.element as HTMLSelectElement).value).toBe('uid-meson')

    // Equivalent array reference update AND reordering must NOT wipe out the dropdown selection
    await wrapper.setProps({
      pendientesAsistencia: [structuredClone(pendings[1]!), structuredClone(pendings[0]!)],
    })
    await nextTick()
    expect((wrapper.get('select#espesor-destino-0').element as HTMLSelectElement).value).toBe(
      'uid-meson',
    )

    // Direct confirm "Confirmar 30 mm" resolves meson pending and records evidence_ids ['c9']
    const confirmBtn = wrapper.findAll('button').find((b) => b.text().includes('Confirmar 30 mm'))
    expect(confirmBtn).toBeTruthy()
    await confirmBtn!.trigger('click')
    await nextTick()
    expect(wrapper.findAll('.pending-card')).toHaveLength(1)

    // Assign the second pending (18 mm -> estante) so all pendings are resolved and save can emit
    const assignBtn = wrapper.findAll('button').find((b) => b.text().includes('Asignar espesor'))
    expect(assignBtn).toBeTruthy()
    await select.setValue('uid-estante')
    await nextTick()
    await assignBtn!.trigger('click')
    await nextTick()
    expect(wrapper.findAll('.pending-card')).toHaveLength(0)

    // Trigger form submit and verify 'save' emits evidence_ids ['c9'] and ['c10'], not []
    await wrapper.get('form').trigger('submit')
    const saveArgs = wrapper.emitted('save')?.[0] as
      | [
          {
            datos_tecnicos?: {
              revision_humana_voz?: Array<{
                decisiones?: Array<{ evidence_ids: string[]; estado: string; valor_final: string }>
              }>
            }
          },
          unknown,
        ]
      | undefined
    const decisiones = saveArgs?.[0]?.datos_tecnicos?.revision_humana_voz?.[0]?.decisiones ?? []
    const decMeson = decisiones.find(
      (d) => (d as { review_id?: string }).review_id === 'pending-espesor_sin_componente-abc12345',
    )
    expect(decMeson?.evidence_ids).toEqual(['c9'])
    expect(decMeson?.estado).toBe('confirmado')
    expect(decMeson?.valor_final).toBe('30 mm')
    const decEstante = decisiones.find(
      (d) => (d as { review_id?: string }).review_id === 'pending-espesor_sin_componente-def67890',
    )
    expect(decEstante?.evidence_ids).toEqual(['c10'])
  })
})
