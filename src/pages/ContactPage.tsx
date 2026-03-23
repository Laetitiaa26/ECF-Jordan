import Navbar from "../components/navbar";
import Logo from "../components/logo";
import Actions from "../components/userActions";
import Footer from "../components/Footer";
import Copyright from "../components/Copyright";
import { UserRoundPen } from 'lucide-react';

function ContactPage() {
  return (
    <div className="w-full">
      <Navbar
        logo={<Logo />}
        links={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/Shop" },
          { label: "Contact", href: "/Contact" },
        ]}
        userActions={<Actions />}
      />

    <div className="w-full min-h-screen px-6 py-12 bg-white">

      
      <h1 className="text-4xl font-bold mb-10 text-center">
       Let’s get in touch
      </h1>

      
      <form className="max-w-xl mx-auto flex flex-col gap-6">

        <UserRoundPen />
        
        <input
          type="text"
          placeholder="Enter your full name"
          className="border border-black px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
        />

        
        <input
          type="email"
          placeholder="Enter your email address"
          className="border border-black px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
        />

       
        <input
          type="text"
          placeholder="06 00 00 00 00"
          className="border border-black px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
        />

        
        <textarea
          placeholder="Enter your main text here ..."
          rows={5}
          className="border border-black px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
        ></textarea>

       <p>I hereby agree to our Privacy Policy terms.</p>
        <button
          type="submit"
          className="bg-red-600 text-white font-semibold py-3  hover:bg-red-700 transition"
        >
          Submit Form
        </button>

      </form>
    </div>
      <Footer />
      <Copyright />
   </div>
  );
}

export default ContactPage;