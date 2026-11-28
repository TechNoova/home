import type { ComponentType } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { DEMO } from '@/constants'
import type { DemoId } from '@/data/site'
import './styles/shell.css'
import './styles/data.css'
import './styles/controls.css'
import './styles/modules.css'
import './styles/chat.css'
import { hydrate, openOrders, resetDemo } from './store'
import { Accounting } from './views/Accounting'
import { Assistant } from './views/Assistant'
import { Automation } from './views/Automation'
import { Crm } from './views/Crm'
import { Panel } from './views/Panel'
import { Pos } from './views/Pos'
import { Shop } from './views/Shop'

interface Tab {
  id: DemoId
  label: string
  path: string
  View: ComponentType
}

const TABS: readonly Tab[] = [
  { id: 'panel', label: 'Panel', path: 'panel', View: Panel },
  { id: 'pos', label: 'Ventas e inventario', path: 'pos', View: Pos },
  { id: 'shop', label: 'Tienda online', path: 'tienda', View: Shop },
  { id: 'crm', label: 'CRM', path: 'crm', View: Crm },
  { id: 'accounting', label: 'Contabilidad', path: 'contabilidad', View: Accounting },
  { id: 'automation', label: 'Automatizaciones', path: 'automatizaciones', View: Automation },
  { id: 'assistant', label: 'Asistente IA', path: 'asistente', View: Assistant },
]

function tabFromHash(): DemoId | null {
  const hash = window.location.hash
  if (!hash.startsWith(DEMO.hashPrefix)) return null
  const id = hash.slice(DEMO.hashPrefix.length)
  return TABS.some((tab) => tab.id === id) ? (id as DemoId) : null
}

/** Two-step reset inside the page: no native browser dialogs. */
function ResetButton() {
  const [asking, setAsking] = useState(false)

  if (!asking) {
    return (
      <button type="button" class="d-btn quiet" onClick={() => setAsking(true)}>
        Restablecer datos
      </button>
    )
  }
  return (
    <span class="d-confirm" role="group" aria-label="Confirmar restablecer">
      <span class="d-sub">¿Volver a los datos iniciales?</span>
      <button
        type="button"
        class="d-btn small primary"
        onClick={() => {
          resetDemo()
          setAsking(false)
        }}
      >
        Sí
      </button>
      <button type="button" class="d-btn small" autoFocus onClick={() => setAsking(false)}>
        No
      </button>
    </span>
  )
}

export default function DemoApp() {
  const [active, setActive] = useState<DemoId>('panel')

  useEffect(() => {
    hydrate()
    const sync = () => {
      const fromHash = tabFromHash()
      if (fromHash) setActive(fromHash)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const current = TABS.find((tab) => tab.id === active) ?? TABS[0]!
  const { View } = current

  const onKeyDown = (event: KeyboardEvent) => {
    const index = TABS.findIndex((tab) => tab.id === active)
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    }
    const step = keys[event.key]
    if (step === undefined) return
    event.preventDefault()
    const next = TABS[(index + step + TABS.length) % TABS.length]!
    setActive(next.id)
    document.getElementById(`demo-${next.id}`)?.focus()
  }

  return (
    <div class="d-app">
      <div class="d-chrome">
        <div class="d-url" aria-hidden="true">
          app.technoova.es/<b>{current.path}</b>
        </div>
        <ResetButton />
      </div>
      <div class="d-shell">
        <div class="d-tabs" role="tablist" aria-label="Módulos de la demo" aria-orientation="vertical" onKeyDown={onKeyDown}>
          {TABS.map((tab) => {
            const count = tab.id === 'automation' ? openOrders.value.length : 0
            return (
              <button
                key={tab.id}
                id={`demo-${tab.id}`}
                type="button"
                role="tab"
                class="d-tab"
                aria-selected={tab.id === active}
                aria-controls="demo-panel"
                tabIndex={tab.id === active ? 0 : -1}
                onClick={() => setActive(tab.id)}
              >
                {tab.label}
                {count > 0 && (
                  <span class="d-tab-count" aria-label={`${count} pendientes`}>
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <div class="d-body" id="demo-panel" role="tabpanel" aria-labelledby={`demo-${active}`}>
          <View />
        </div>
      </div>
    </div>
  )
}
