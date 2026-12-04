import { Link } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'
import SEO from '../utils/SEO'
import './NotFound.css'

export default function NotFound() {
  return (
    <>
      <SEO
        title="404 — Page introuvable | Aziz Aabbour"
        description="La page que vous recherchez n'existe pas. Retournez à l'accueil du portfolio d'Aziz Aabbour."
        path="/404"
      />
      <section className="notfound">
        <div className="container notfound-inner">
          <span className="notfound-code">404</span>
          <h1>Cette page s'est égarée dans le vide.</h1>
          <p>
            Le lien que vous avez suivi est peut-être cassé ou la page a été déplacée.
            Revenons à l'essentiel.
          </p>
          <div className="notfound-actions">
            <Link to="/" className="btn btn-primary">
              <Home size={18} /> Retour à l'accueil
            </Link>
            <button className="btn btn-ghost" onClick={() => window.history.back()}>
              <ArrowLeft size={18} /> Page précédente
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
