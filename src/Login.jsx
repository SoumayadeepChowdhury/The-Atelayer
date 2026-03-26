import "./Login.css"

function Login() {
  return (
    <>
    <div className='LoginPage'>
        <div className='login-Left'>
            <div id="brand">
                <h2>The Atelayer</h2>
                <p>Established 2025</p>
            </div>
        </div>
        
        <div className='login-Right'>
            <h1>Welcome Back</h1>
            <p id="subtilte">Please enter your details to access your curated wardrobe.</p>
            <form id="loginForm">
                <label>Email Address</label>
                <input type="email" placeholder="curator@atelier.com" required />
                <label>Password</label>
                <input type="password" placeholder="••••••••" required />
                <button id="login-btn">LOG IN TO ATELAYER</button>
            </form>
            <div id="divider">
                <span> OR CONTINUE WITH</span>
            </div>
            <div id="social">
                <button id="google">GOOGLE</button>
                <button id="facebook">FACEBOOK</button>
            </div>
            <p id="signUp">New to the Atelayer? <a href="#">Request an account</a></p>
        </div>
    </div>
    </>
  )
}
  export default Login