import { cn } from '../../utils/cn'
import './tabs.css'

interface Tab {
  id: string
  label: string
}

interface TabsProps {
  value: string
  onValueChange: (value: string) => void
  tabs: Tab[]
}

export function Tabs({ value, onValueChange, tabs }: TabsProps) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={value === tab.id}
          className={cn('tab-btn', value === tab.id && 'tab-btn-active')}
          onClick={() => onValueChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
