import Navbar from "../components/navbar";
import Logo from "../components/logo";
import Actions from "../components/userActions";
import TitleHeader from "../components/TitleHeader";
import Header from "../components/Header";
import Jaune from "../components/CardJaune";
import Grise from "../components/CardGrise";
import Rose from "../components/CardRose";
import Footer from "../components/Footer";
import Copyright from "../components/Copyright";

function HomePage() {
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

      <div className="mt-10 px-6">
        <TitleHeader />
      </div>
      <Header />
    
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-6 ">
        <Jaune />
        <Grise />
        <Rose />
    </div>
      <Footer />
      <Copyright />
   </div>
  );
}

export default HomePage;