import React from "react";
import './Login.css';
import logo from '../../assets/logoBeaClinica.png';

const LoginComponent = () => {
  return (
    <>
    <div className="login-page">
        <div className="login-container">
            <div className="login-top">
                <img src={logo} alt="Clínica Beatriz Alves" className="login-image" />
                <h2> Clínica Beatriz Alves</h2>
                <h3> Fisioterapia pelvica</h3>
            </div>
            <div className="login-form-container">
                <form className="login-form">
                    <label>E-mail:
                        <input type="email" name="username" defaultValue="email@email.com" required/>
                    </label>
                    <br />
                    <label>
                        Senha:
                        <input type="password" name="password" />
                    </label>
                    <br />
                    <input type="submit" value="Login" />
                </form>
            </div>
        </div>
    </div>
    </>
    );
}

export default LoginComponent;