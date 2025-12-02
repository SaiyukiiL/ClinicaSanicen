import { useNavigate } from 'react-router-dom'
import HeaderBlue from '../../../components/HeaderBlue'
import '../../../styles/common.css'
import './RecuperarPaso2.css'

function RecuperarPaso2() {
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/login')
  }

  return (
    <div className="recovery-layout">
      <HeaderBlue />
      <div className="recovery-container">
        <div className="recovery-card">
          <div className="lock-icon">🔄🔒</div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="line-input-label">Ingresa Contraseña Nueva</label>
              <input type="password" className="line-input" placeholder="******" required />
            </div>

            <div className="input-group">
              <label className="line-input-label">Confirma Contraseña Nueva</label>
              <input type="password" className="line-input" placeholder="******" required />
            </div>

            <button type="submit" className="btn-save">
              Guardar Contraseña
            </button>
          </form>

          <div className="step-indicators">
            <span></span>
            <span className="active"></span>
            <span></span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecuperarPaso2

