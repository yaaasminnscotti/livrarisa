import styled from "styled-components"

const Button=styled.a`
    padding: 15px 0 15px 20px;
    background-color: #ee760e;
    color: white;
    width: 20%;
    border-radius: 10px;
    font-size: 18px;
    font-weight: bold;
`

export default function Botao({textoButton}){
    return(
        <Button>
        {textoButton}
        </Button>
    )
}

