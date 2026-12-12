import { CopyButton } from '../lib/CopyButton'

type Props = {
  code: string
  lang?: string
  title?: string
  label?: string
}

export function CodeBlock({ code, lang = 'html', title, label = 'Copy' }: Props) {
  return (
    <div className="code">
      <div className="code__bar">
        <span className="code__lang">
          {title ? `${title} · ${lang}` : lang}
        </span>
        <CopyButton value={code} label={label} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  )
}
