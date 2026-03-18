import React from "react";
import './FormAva.css';


const FormAvaComponent = () => {
  return (
    <>
    <div className="form-ava-top">
      <h1>Avaliação Feminina</h1>
      <p>Preencha todos os campos para registrar avaliação da paciente</p>
    </div>
    <div className="form-ava-card-pessoais">
      <fieldset className="form-pessoais">
        <legend>Dados Pessoais da Paciente</legend>
        <div className="row">
          <div>
            <label htmlFor="nome">Nome Completo:</label>
            <input type="text" id="nome" name="nome" defaultValue="Nome da Paciente" required />
          </div>
        </div>
        <div className="row grid-2">
          <div>
            <label htmlFor="peso">Peso:</label>
            <input type="number" id="peso" name="peso" required />
          </div>
          <div>
            <label htmlFor="altura">Altura:</label>
            <input type="number" id="altura" name="altura" required />
          </div>
        </div>
        <div className="row grid-2">
          <div>
            <label htmlFor="dataAvaliacao">Data de Nascimento:</label>
            <input type="date" id="dataAvaliacao" name="dataAvaliacao" required />
          </div>
          <div>
            <label htmlFor="estadoCivil">Estado Civil:</label>
            <select id="estadoCivil" name="estadoCivil" defaultValue="Selecione">
              <option value="Solteira">Solteira</option>
              <option value="Casada">Casada</option>
              <option value="Divorciada">Divorciada</option>
              <option value="Viúva">Viúva</option>
            </select>
          </div>
        </div>
        <div className="row grid-2">
          <div>
            <label htmlFor="telefone">Telefone:</label>
            <input type="text" id="telefone" name="telefone" defaultValue="(00) 00000-0000" required />
          </div>
          <div>
            <label htmlFor="email">E-mail:</label>
            <input type="email" id="email" name="email" placeholder="email@exemplo.com" autoComplete="email" />
          </div>
        </div>
        <div className="row grid-2">
          <div>
            <label htmlFor="cpf">CPF:</label>
            <input type="text" id="cpf" name="cpf" defaultValue="000.000.000-00" required />
          </div>
          <div>
            <label htmlFor="profissao">Profissão:</label>
            <input type="text" id="profissao" name="profissao" defaultValue="Profissão da Paciente" />
          </div>
        </div>
        <div className="row grid-1">
          <div>
            <label htmlFor="endereco">Endereço Completo:</label>
            <input
              type="text"
              id="endereco"
              name="endereco"
              defaultValue="Rua, número, complemento, bairro, cidade, estado..."
            />
          </div>
        </div>
      </fieldset>
    </div>
    <div className="form-ava-card-historico">
      <fieldset className="form-historico">
        <legend>Histórico e hábitos</legend>

        <div className="row grid-3">
          <div>
            <input type="checkbox" id="fumante" name="fumante" value="Sim" />
            <label htmlFor="fumante">Fumante</label>
          </div>

          <div>
            <input type="checkbox" id="hipertensa" name="hipertensa" value="Sim" />
            <label htmlFor="hipertensa">Hipertensa</label>
          </div>

          <div>
            <input type="checkbox" id="diabetica" name="diabetica" value="Sim" />
            <label htmlFor="diabetica">Diabética</label>
          </div>

          <div>
            <input type="checkbox" id="alergica" name="Alergica" value="Sim" />
            <label htmlFor="alergica">Alérgica</label>
          </div>

          <div>
            <input type="checkbox" id="medicamentos" name="medicamentos" value="Sim" />
            <label htmlFor="medicamentos">Medicamentos</label>
          </div>

          <div>
            <input type="checkbox" id="cardiopatia" name="cardiopatia" value="Sim" />
            <label htmlFor="cardiopatia">Cardiopatia</label>
          </div>

          <div>
            <input type="checkbox" id="atividadeFisica" name="atividadeFisica" value="Sim" />
            <label htmlFor="atividadeFisica">Realiza atividade física</label>
          </div>

          <div>
            <input type="checkbox" id="filhos" name="filhos" value="Sim" />
            <label htmlFor="filhos">Filhos</label>
          </div>

          <div>
            <input
              type="checkbox"
              id="habitosalimentares"
              name="habitosalimentares"
              value="Sim"
            />
            <label htmlFor="habitosalimentares">Hábitos alimentares</label>
          </div>

          <div>
            <input type="checkbox" id="dst" name="dst" value="Sim" />
            <label htmlFor="dst">DSTs</label>
          </div>

          <div>
            <input type="checkbox" id="corrimento" name="corrimento" value="Sim" />
            <label htmlFor="corrimento">Corrimento vaginal com frequência</label>
          </div>

          <div>
            <input type="checkbox" id="cirurgia" name="cirurgia" value="Sim" />
            <label htmlFor="cirurgia">Cirurgias ginecológicas</label>
          </div>

          <div>
            <input type="checkbox" id="diu" name="diu" value="Sim" />
            <label htmlFor="diu">DIU</label>
          </div>
        </div>

        <div className="row" style={{ marginTop: 16 }}>
          <div>
            <label htmlFor="queixa">Queixa principal:</label>
            <textarea id="queixa" name="queixa" rows={4}></textarea>
          </div>
        </div>
      </fieldset>
    </div>
    <div className="form-ava-perda-urinaria">
        <fieldset className="form-perda-urinaria">
          <legend>Investigação de Perda Urinária</legend>
            <div className="row grid-2">
                <div>
                    <input type="checkbox" id="perdaUrinaria" name="perdaUrinaria" value="Sim" />
                    <label htmlFor="perdaUrinaria">Há queixa de perda urinária</label>
                </div>
                <div>
                    <input type="checkbox" id="perdaUrinaria2" name="perdaUrinaria2" value="Sim" />
                    <label htmlFor="perdaUrinaria2">Já ocorreu anteriormente?</label>
                </div>
                <div>
                  <fieldset className="situacaoPerda">
                    <legend>Situação que ocorre perda</legend>
                    <input type="checkbox" id="tosse" name="tosse" value="Sim" />
                  <label htmlFor="tosse">Tosse</label>
                  <input type="checkbox" id="espirro" name="espirro" value="Sim" />
                  <label htmlFor="espirro">Espirro</label>
                  <input type="checkbox" id="riso" name="riso" value="Sim" />
                  <label htmlFor="riso">Riso</label>
                  <input type="checkbox" id="exercicioFisico" name="exercicioFisico" value="Sim" />
                  <label htmlFor="exercicioFisico">Exercício físico</label>
                  <input type="checkbox" id="urgenciaMic" name="urgenciaMic" value="Sim" />
                  <label htmlFor="urgenciaMic">Urgência miccional</label>
                  </fieldset>
                </div>
                <div>
                    <label htmlFor="obsUrinaria">Observação:</label>
                    <textarea id="obsUrinaria" name="obsUrinaria" rows={4} placeholder="Caso não haja obsevações, deixe em branco"></textarea>
                </div>
                <div>
                  <input type="checkbox" id="absorvente" name="absorvente" value="Sim" />
                  <label htmlFor="absorvente">Uso de absorvente</label>
                </div>
                <div>
                  <label htmlFor="frequenciaPerda">Frequencia da Perda</label>
                  <select id="frequenciaPerda" name="frequenciaPerda" defaultValue="Selecione">
                    <option value="Selecione">Selecione a Frequência</option>
                    <option value="raramente">Raramente</option>
                    <option value="vezes">Ás vezes</option>
                    <option value="frequentemente">Frequentemente</option>
                    <option value="sempre">Sempre</option></select>
                </div>
            </div>
        </fieldset>
    </div>
    <div className="form-ava-hist-sexual">
        <fieldset className="form-hist-sexual">
          <legend>Histórico Sexual</legend>
            < div className="row grid-1">
                <div>
                    <input type="checkbox" id="vsexual" name="vsexual" value="Sim" />
                    <label htmlFor="vsexual">Vida sexual ativa?</label>
                </div>
                <div>
                  <label htmlFor="queixaRelacao">Apresenta alguma queixa durante as relações?</label>
                  <input type="checkbox" id="dor" name="dor" value="Sim" />
                  <label htmlFor="dor">Dor</label>
                  <input type="checkbox" id="desconforto" name="desconforto" value="Sim" />
                  <label htmlFor="desconforto">Desconforto</label>
                  <input type="checkbox" id="ressecamento" name="ressecamento" value="Sim" />
                  <label htmlFor="ressecamento">Ressecamento</label>
                  <input type="checkbox" id="difPenetracao" name="difPenetracao" value="Sim" />
                  <label htmlFor="difPenetracao">Diferença na penetração sexual</label>
                </div>
                <div>
                  <label htmlFor="satisfacaoSexual">Satisfação sexual (0-10)</label>
                  <input type="number" id="satisfacaoSexual" name="satisfacaoSexual" min="0" max="10" />
                </div>
            </div>
        </fieldset>
    </div>
    <div className="form-ava-test-clinico">
    <fieldset className="form-test-clinico">
      <legend>Testes Clínicos e Obsevações</legend>
      <div className="row grid-1">
        <div className="exaFisAsPelvico">
          <label htmlFor="exaFisAsPelvico">Exame físico do Assoalho Pélvico</label>
          <textarea id="exaFisAsPelvico" name="exaFisAsPelvico" rows={4} placeholder="Descreva os achados do exame físico"></textarea>
        </div>
        <div className="row grid-2">
          <div>
            <label htmlFor="forcaMuscular">Força Muscular (Oxford 0-5)</label>
            <select name="forcaMuscular" id="forcaMuscular" defaultValue="Selecione">
              <option value="Selecione">Selecione</option>
              <option value="0">0 - Ausência de contração</option>
              <option value="1">1 - Esboço de contração</option>
              <option value="2">2 - Contração fraca</option>
              <option value="3">3 - Contração moderada</option>
              <option value="4">4 - Contração boa</option>
              <option value="5">5 - Contração forte</option>
              </select>
          </div>
          <div>
            <label htmlFor="resistenciaS">Resistência (segundos)</label>
            <input type="number" id="resistenciaS" name="resistenciaS" min="0" max="90" />
          </div>

        </div>
        <div className="textAreasObs">
          <div>
            <label htmlFor="avaPostural">Avaliação Postural</label>
            <textarea id="avaPostural" name="avaPostural" placeholder="Observações sobre a postura"/>
          </div>
          <div>
            <label htmlFor="obsGerais">Observações Gerais</label>
            <textarea id="obsGerais" name="obsGerais" placeholder="Adicione observações relevantes" rows={4} />
          </div>
          <div>
            <label htmlFor="planoTrat">Plano de Tratamento</label>
            <textarea id="planoTrat" name="planoTrat" placeholder="Descreva o plano terapêutico proposto" rows={4}/>
          </div>
        </div>
      </div>
    </fieldset>
    </div>
    </>
  );
}

export default FormAvaComponent;