export function Tag({ tone, children }: { tone: 'positive' | 'warning' | 'danger'; children: string }) {
  return <span className={`tag tag--${tone}`}>{children}</span>
}
