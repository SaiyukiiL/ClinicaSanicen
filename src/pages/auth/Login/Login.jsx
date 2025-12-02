import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [formData, setFormData] = useState({
    usuario: '',
    contrasena: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(formData.usuario, formData.contrasena)
      navigate('/portal')
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión. Verifica tus credenciales.')
      console.error('Error en login:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-left"></div>

      <div className="login-right">
        <div className="login-content">
          <div className="login-logo">
            <h2 style={{ color: '#E8505B' }}>
              CLINICA <span style={{ color: '#2D9CDB' }}>SANICEN</span>
            </h2>
          </div>

          <h1>Iniciar Sesión</h1>
          <p className="subtitle">Bienvenido de nuevo a tu portal de salud</p>

          {error && (
            <div className="error-message" style={{ color: '#E8505B', marginBottom: '15px', padding: '10px', backgroundColor: '#ffe6e6', borderRadius: '5px' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <label>Nombre de Usuario</label>
            <input
              type="text"
              name="usuario"
              placeholder="ej: JPEREZ01"
              value={formData.usuario}
              onChange={handleChange}
              required
            />

            <label>Contraseña</label>
            <input
              type="password"
              name="contrasena"
              placeholder="********"
              value={formData.contrasena}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn-signin" disabled={loading}>
              {loading ? 'INGRESANDO...' : 'INGRESAR'}
            </button>
          </form>

          <div className="login-footer">
            <p>
              ¿Aún no tienes cuenta?{' '}
              <Link to="/registro" className="enlace-registro">
                REGISTRATE
              </Link>
            </p>
            <p>
              ¿Olvidaste tu contraseña?{' '}
              <Link to="/recuperar-paso1">RECUPÉRALO</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
