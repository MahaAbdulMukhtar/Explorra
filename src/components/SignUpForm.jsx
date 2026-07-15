import "./SignUpStyles.css";


function SignUpForm () {
    return (
        <div className="form-container">
            <h1>Sign Up</h1>
            <p>Create account to plan your next trip</p>
            <form>
                <label>Name
                 <input type="text" placeholder="Name" />
                </label>
                <label>Email
                 <input type="email" placeholder="Email" />
                </label>
                <label>Password
                 <input type="password" placeholder="Password" />
                </label>
                <button>Sign Up</button>
            </form>
        </div>
    )
}


export default SignUpForm;