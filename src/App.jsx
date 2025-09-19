import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Game from './pages/Game.jsx'
import img1 from './assets/img1.jpg'

function App() {
  return (
    <>
      <div className='flex flex-col min-h-screen'>
        <Header />
        <div className='flex-1 flex justify-center items-center overflow-auto bg-cover'
          style={{
            backgroundImage : `url(${img1})`
          }}
        >
          <Game />
        </div>
        <Footer />
      </div>
    </>
  )
}

export default App
