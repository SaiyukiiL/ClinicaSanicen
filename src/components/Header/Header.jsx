import { Link } from 'react-router-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import './Header.css'

function Header() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleEspecialidadesClick = (e) => {
    e.preventDefault()
    if (location.pathname === '/') {
      // Si estamos en home, hacer scroll
      const especialidadesSection = document.getElementById('especialidades')
      if (especialidadesSection) {
        especialidadesSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      // Si estamos en otra página, ir a home y luego hacer scroll
      navigate('/')
      setTimeout(() => {
        const especialidadesSection = document.getElementById('especialidades')
        if (especialidadesSection) {
          especialidadesSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    }
  }

  return (
    <header>
      <div className="logo">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h2 style={{ color: '#e8505b', margin: 0 }}>
            CLINICA <span style={{ color: '#2d9cdb' }}>SANICEN</span>
          </h2>
        </Link>
      </div>

      <nav>
        <Link to="/">Inicio</Link>
        <a href="#especialidades" onClick={handleEspecialidadesClick}>
          Especialidades
        </a>
      </nav>

      <div className="header-buttons">
        <Link to="/login" className="btn-login">Iniciar Sesión</Link>
        <Link to="/contacto" className="btn-contact">Contáctanos</Link>
      </div>
    </header>
  )
}

export default Header
