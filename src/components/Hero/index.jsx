import styled from "styled-components";
import Botao from "../Botao";
import FotoHero from "../../assets/fundo-hero.png"

const DivHero = styled.div`
  background: #2a7b9b;
  background: linear-gradient(
    90deg,
    rgba(42, 123, 155, 1) 0%,
    rgba(54, 109, 182, 1) 0%,
    rgba(60, 112, 180, 1) 36%,
    rgba(113, 156, 208, 1) 63%,
    rgba(160, 189, 227, 1) 100%
  );
  height: 500px;
  width: 100vw;
  display: flex;
  justify-content: space-between;
  align-items: center;


  img{
    width: 500px;
  }

  div {
    display: flex;
    flex-direction: column;
    gap: 10px;
    justify-content: center;
    padding: 50px;

    h1 {
      color: #fff;
      width: 600px;
      font-size: 50px;
      font-weight: 600;
    }

    p {
      color: #fff;
      font-size: 24px;
    }
  }
`;

export default function Hero({ titulo, paragrafo , textoButton }) {
  return (
    <DivHero>
      <div>
        <h1>{titulo}</h1>

        <p>{paragrafo}</p>

        <Botao 
      textoButton="Ver Catálogo"
      
      />
      </div>

      <img src={FotoHero} alt="" />
      
    </DivHero>
  );
}
