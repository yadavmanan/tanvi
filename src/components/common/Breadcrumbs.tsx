import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import './breadcrumbs.css'

export interface BreadcrumbItem {
  label: string
  href?: string
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {items.map((item, i) => (
          <li key={i}>
            {item.href ? (
              <Link to={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
            {i < items.length - 1 && <ChevronRight size={14} aria-hidden="true" className="breadcrumb-sep" />}
          </li>
        ))}
      </ol>
    </nav>
  )
}
