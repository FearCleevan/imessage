import { React, useState } from 'react'
import UserLoginPage from './userLoginPage/userLoginPage'
import RegistrationPage from './registrationPage/registrationPage'
import styles from './loginPage.module.css'

const LoginPage = ({ onLogin }) => {
  const [currentPage, setCurrentPage] = useState('login')
  const [showConfirmation, setShowConfirmation] = useState(false)

  const handleRegistrationSuccess = () => {
    setShowConfirmation(true)
    setTimeout(() => {
      setShowConfirmation(false)
      setCurrentPage('login')
    }, 3000)
  }

  const handleLoginSuccess = (userData) => {
    onLogin(userData)
    console.log('User logged in:', userData)
  }

  return (
    <div className={styles.container}>
      {/* Confirmation Popup */}
      {showConfirmation && (
        <div className={styles.confirmationOverlay}>
          <div className={styles.confirmationPopup}>
            <div className={styles.confirmationIcon}>✓</div>
            <h3 className={styles.confirmationTitle}>Registration Sent!</h3>
            <p className={styles.confirmationText}>
              A message confirmation for registration will be sent to your email along with your username and password.
              <br />
              <span className={styles.adminNote}>(Super Admin or Admin Role only can accept registration for security)</span>
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={styles.contentWrapper}>
        <div className={styles.loginContainer}>
          {currentPage === 'login' ? (
            <UserLoginPage 
              onLogin={handleLoginSuccess}
              onSwitchToRegister={() => setCurrentPage('register')}
            />
          ) : (
            <RegistrationPage 
              onRegistrationSuccess={handleRegistrationSuccess}
              onSwitchToLogin={() => setCurrentPage('login')}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default LoginPage