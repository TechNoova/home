import type { ComponentType } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { DEMO } from '@/constants'
import type { DemoId } from '@/data/site'
import type { Lang } from '@/i18n/locales'
import './styles/shell.css'
import './styles/data.css'
import './styles/controls.css'
import './styles/modules.css'
import './styles/chat.css'
import { hydrate, openOrders, resetDemo, seedState } from './store'
import { Accounting } from './views/Accounting'
import { Assistant } from './views/Assistant'
import { Automation } from './views/Automation'
import { Crm } from './views/Crm'
import { Panel } from './views/Panel'
import { Pos } from './views/Pos'
import { Shop } from './views/Shop'
import { fill, setDemoText, t } from './text/runtime'
import type { DemoText } from './text/es'

interface Tab {
  id: DemoId
  View: ComponentType
}

const TABS: readonly Tab[] = [
  { id: 'panel', View: Panel },
  { id: 'pos', View: Pos },
  { id: 'shop', View: Shop },
  { id: 'crm', View: Crm },
  { id: 'accounting', View: Accounting },
  { id: 'automation', View: Automation },
  { id: 'assistant', View: Assistant },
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
  const text = t().app

  if (!asking) {
    return (
      <button type="button" class="d-btn quiet" onClick={() => setAsking(true)}>
        {text.reset}
      </button>
    )
  }
  return (
    <span class="d-confirm" role="group" aria-label={text.resetConfirm}>
      <span class="d-sub">{text.resetQuestion}</span>
      <button
        type="button"
        class="d-btn small primary"
        onClick={() => {
          resetDemo()
          setAsking(false)
        }}
      >
        {text.yes}
      </button>
      <button type="button" class="d-btn small" autoFocus onClick={() => setAsking(false)}>
        {text.no}
      </button>
    </span>
  )
}

interface Props {
  /** Only the page language's dictionary is sent to the browser. */
  text: DemoText
  lang: Lang
}

export default function DemoApp({ text, lang }: Props) {
  setDemoText(text, lang)
  seedState()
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
          app.technoova.es/<b>{text.app.paths[current.id]}</b>
        </div>
        <ResetButton />
      </div>
      <div class="d-shell">
        <div class="d-tabs" data-lenis-prevent role="tablist" aria-label={text.app.modules} aria-orientation="vertical" onKeyDown={onKeyDown}>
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
                {text.app.tabs[tab.id]}
                {count > 0 && (
                  <span class="d-tab-count" aria-label={fill(text.app.pending, { count })}>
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
