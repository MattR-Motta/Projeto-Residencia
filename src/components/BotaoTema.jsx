import { Moon, Sun } from 'lucide-react'
import useTema from '../hooks/useTema'
import '../styles/botaoTema.css'

export default function BotaoTema() {
  const { tema, alternarTema } = useTema()

  const escuro = tema === 'escuro'
  const rotulo = escuro ? 'Ativar tema claro' : 'Ativar tema escuro'

  return (
    <button
      type="button"
      className="botao-tema"
      onClick={alternarTema}
      aria-label={rotulo}
      aria-pressed={escuro}
      title={rotulo}
    >
      {escuro ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
