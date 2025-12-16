import Header from './components/Header'
import Hero from './components/Hero'

function App({titulo , paragrafo}) {
  return (
    <>
    <Header />
  <Hero 
    titulo="Encontre seu próximo livro favorito!"
    paragrafo="Milhares de titulos para você explorar"
  />
    </>
  )
}

export default App
