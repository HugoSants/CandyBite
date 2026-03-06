import { Link } from 'react-router-dom'
import { Button } from '../components/Button'

export function NotFoundPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">Página não encontrada</h1>
      <p className="text-muted">A página que você tentou acessar não existe.</p>
      <Link to="/" className="inline-flex">
        <Button variant="secondary">Voltar para o início</Button>
      </Link>
    </div>
  )
}
