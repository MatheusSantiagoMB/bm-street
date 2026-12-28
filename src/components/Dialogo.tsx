import { useEffect, useRef, type ReactNode } from 'react'

interface Props {
  aberto: boolean
  aoFechar: () => void
  rotulo: string
  className: string
  children: ReactNode
}

/** <dialog> nativo: prende o foco, fecha com Esc e ao clicar fora. */
export function Dialogo({ aberto, aoFechar, rotulo, className, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (aberto && !d.open) d.showModal()
    if (!aberto && d.open) d.close()
  }, [aberto])
  return (
    <dialog
      ref={ref}
      aria-label={rotulo}
      onClose={aoFechar}
      onClick={(e) => e.target === ref.current && aoFechar()}
      className={className}
    >
      {aberto && children}
    </dialog>
  )
}
