import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'
import './accordion.css'

export interface AccordionItemData {
  id: string
  title: string
  content: React.ReactNode
}

interface AccordionProps {
  items: AccordionItemData[]
  allowMultiple?: boolean
  defaultOpenId?: string
}

export function Accordion({ items, allowMultiple = false, defaultOpenId }: AccordionProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set(defaultOpenId ? [defaultOpenId] : []))

  function toggle(id: string) {
    setOpenIds((prev) => {
      const next = new Set(allowMultiple ? prev : [])
      if (prev.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openIds.has(item.id)
        return (
          <div key={item.id} className="accordion-item">
            <h3>
              <button
                className="accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={`panel-${item.id}`}
                id={`trigger-${item.id}`}
                onClick={() => toggle(item.id)}
              >
                <span>{item.title}</span>
                <ChevronDown
                  size={20}
                  className={cn('accordion-chevron', isOpen && 'accordion-chevron-open')}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`panel-${item.id}`}
              role="region"
              aria-labelledby={`trigger-${item.id}`}
              className={cn('accordion-panel', isOpen && 'accordion-panel-open')}
            >
              <div className="accordion-panel-inner">{item.content}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
