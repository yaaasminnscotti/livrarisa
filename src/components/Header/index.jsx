import styled from "styled-components"
import Logo from "../../assets/logo.png"

const ContainerCabecalho=styled.header`
    img{
        width: 170px;
    }
`

export default function Header(){
    return(
        <ContainerCabecalho>
            <img src={Logo} alt="" />
        </ContainerCabecalho>
    )
}

