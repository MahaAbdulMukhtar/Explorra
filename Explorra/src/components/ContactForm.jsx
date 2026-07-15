import "./ContactFormStyles.css";

function ContactForm () {
    return (
        <div className="contact-form-container">
            <h1>Send a message to us!</h1>
            <form>
                <label>Name
                 <input type="text" placeholder="Name" />
                </label>
                <label>Email
                 <input type="email" placeholder="Email" />
                </label>
                <label>Subject
                 <input type="text" placeholder="Subject" />
                </label>
                <label >Message
                    <textarea placeholder="Message" rows="4"></textarea>
                </label>
                
                <button>Send Message</button>
            </form>
        </div>
    )
}


export default ContactForm;