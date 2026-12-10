import { Link, NavLink, Outlet } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

export function Layout() {
  const { itemCount } = useCart()

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="brand" aria-label="Vitrine, página inicial">
            <span className="brand__logo" aria-hidden="true">🛍️</span>
            Vitrine
          </Link>
          <nav aria-label="Principal" className="nav">
            <NavLink to="/" end>
              Produtos
            </NavLink>
            <NavLink to="/carrinho" className="nav__cart">
              Carrinho
              <span
                className="badge"
                aria-label={`${itemCount} ${itemCount === 1 ? 'item' : 'itens'} no carrinho`}
              >
                {itemCount}
              </span>
            </NavLink>
          </nav>
        </div>
      </header>
      <main id="conteudo" className="container main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">
          Projeto de demonstração. Nenhuma compra é real. Dados de{' '}
          <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer">
            Fake Store API
          </a>{' '}
          com preços convertidos para BRL.
        </div>
      </footer>
    </>
  )
}
