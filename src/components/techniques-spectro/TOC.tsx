import { useState, useEffect } from 'react'

interface TOCItem {
  id: string
  label: string
}

interface TOCProps {
  items: TOCItem[]
}

export default function TOC({ items }: TOCProps) {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0px -60% 0px' }
    )

    items.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [items])

  const handleClick = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav
      className="hidden lg:block sticky top-24 w-[240px] shrink-0 self-start"
      style={{ paddingLeft: '24px' }}
    >
      <p
        className="font-medium uppercase tracking-wider mb-4"
        style={{ fontSize: '0.75rem', color: '#9A9389', letterSpacing: '0.05em' }}
      >
        目录导航
      </p>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleClick(item.id)}
              className="w-full text-left py-1.5 pl-3 transition-colors duration-200 border-l-2"
              style={{
                fontSize: '0.875rem',
                lineHeight: 1.5,
                color: activeId === item.id ? '#2A5A52' : '#9A9389',
                borderLeftColor: activeId === item.id ? '#2A5A52' : 'transparent',
              }}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
