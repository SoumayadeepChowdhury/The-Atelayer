import "./Home.css"
import { Link } from "react-router-dom"

function Home() {
  return (
   <>
   <div className='Navbar'>
          <div id='Logo'><h1>The Atelayer</h1></div>
          <div id='Search'>
              <svg id='searchIcon' width={18} height={18} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx='11' cy='11' r='7' stroke='#1E8A92' strokeWidth='2.5' />
                  <line x1={16.65} y1={16.65} x2={21} y2={21} stroke='#1E8A92' strokeWidth={4.5} strokeLinecap='round' />
              </svg>
              <input type='text' placeholder='Search dresses, tops, jeans...' />
          </div>
          <div id='Navlinks'>
              <a href='#'>Home</a>
              <a href='#'>Products</a>
              <a href='#'>About Us</a>
              <a href='#'>Cart</a>
          </div>
          <div id='LogIn'>
            <Link to="/login">
            <button>Login</button>
            </Link>
            </div>
      </div><div className='Advertisment-1'>
              <div id='advertismentOverlay'>
                  <div id='advertismentText'>
                      <p>ESTABLISHED 2025</p>
                      <div id='advertismentHeading'>
                          <h1>Crafting the <br />Quiet Narrative</h1>
                      </div>
                  </div>
              </div>
          </div><div className='Category'>

          </div>
          </>
  )
}

export default Home