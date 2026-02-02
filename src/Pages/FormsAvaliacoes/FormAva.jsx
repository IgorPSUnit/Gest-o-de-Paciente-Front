import React from "react";
import './FormAva.css';

const FormAvaComponent = () => {
  return (
    <>
    <div className="form-ava-container">
        <fieldset className="form-pessoais">
            <legend>Dados Pessoais da Paciente</legend>
            <label>Nome Completo:
                <input type="text" name="nome" required/>
            </label>
            <br />
            <label>Idade:
                <input type="number" name="idade" required/>
            </label>
            <br />
            <label>Data da Avaliação:
                <input type="date" name="dataAvaliacao" required/>
            </label>
        </fieldset>

    </div>
    </>
  );
}

export default FormAvaComponent;