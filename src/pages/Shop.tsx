import Navbar from "../components/navbar";
import Logo from "../components/logo";
import Actions from "../components/userActions";
import Fille from "../components/CardFille";
import Jaune from "../components/CardJaune";
import Grise from "../components/CardGrise";
import Rose from "../components/CardRose";
import Footer from "../components/Footer";
import Copyright from "../components/Copyright";
import Rouge from "../components/CardRouge";
import Moche from "../components/CardMoche";

function Shop() {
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
    
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-6 ">
        <Jaune />
        <Grise />
        <Rose />
        <Rouge />
        <Fille />
        <Moche />
    </div>
      <Footer />
      <Copyright />
   </div>
  );
}

export default Shop;