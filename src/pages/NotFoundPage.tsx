import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="empty">
      <h1>Página não encontrada</h1>
      <p>O endereço que você acessou não existe.</p>
      <Link to="/" className="btn btn--primary">
        Voltar para a vitrine
      </Link>
    </div>
  )
}
