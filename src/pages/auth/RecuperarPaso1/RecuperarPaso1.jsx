import { useNavigate } from 'react-router-dom'
import HeaderBlue from '../../../components/HeaderBlue'
import '../../../styles/common.css'
import './RecuperarPaso1.css'

function RecuperarPaso1() {
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/recuperar-paso2')
  }

  return (
    <div className="recovery-layout">
      <HeaderBlue />
      <div className="recovery-container">
        <div className="recovery-card">
          <form onSubmit={handleSubmit}>
            <h2>Ingresa tu código</h2>
            <p>Ingresa el código que se envió a tu correo:</p>

            <div className="input-group">
              <input type="text" className="custom-input" placeholder="Código" required />
            </div>

            <button type="submit" className="btn-verify">
              Verificar
            </button>
          </form>

          <div className="step-indicators">
            <span className="active"></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecuperarPaso1

