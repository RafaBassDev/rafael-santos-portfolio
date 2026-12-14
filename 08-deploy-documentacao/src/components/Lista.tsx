interface ListaProps {
  items: string[]
  accent?: boolean
}

export default function Lista({
  items,
  accent = false,
}: ListaProps) {
  return (
    <ul className="list-none flex flex-col gap-3.5 m-0 p-0">
      {items.map((item) => (
        <li
          key={item}
          className={`font-display text-[17px] font-medium tracking-[-0.01em] flex items-center gap-2.5 ${
            accent ? 'text-bg' : 'text-fg'
          }`}
        >
          {accent && (
            <span className="text-accent text-xl leading-none">
              ·
            </span>
          )}

          {item}
        </li>
      ))}
    </ul>
  )
}
