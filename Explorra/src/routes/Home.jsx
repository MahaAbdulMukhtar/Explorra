import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Destination from "../components/Destination"
import Trip from "../components/Trip";
import Footer from "../components/Footer";

function Home () {
    return (
        <>
        <Navbar />
        <Hero 
        cName="hero"
        heroImg="./src/assets/12.jpg"
        title="Your Journey Your Story"
        text="Choose Your Favorite Destination."
        btnText="Travel Plan"
        url="/"
        btnClass="show"
        />
        <Destination />
        <Trip />
        <Footer />
        </>
    )
}

export default Home;