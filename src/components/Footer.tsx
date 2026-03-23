const Footer = () => {
  return (
    <footer className="w-full border-t border-neutral-300 px-6 py-10 bg-white">

      
      <div
        className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-[70%_30%] gap-10 ">

        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
          
          <div>
            <h3 className="text-lg font-semibold mb-4">COMPANY</h3>
            <ul className="space-y-2">
              <li>About Nike</li>
              <li>FAQ</li>
              <li>News</li>
              <li>Accessibility</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">COLLABORATE</h3>
            <ul className="space-y-2">
              <li>Privacy Policy</li>
              <li>Delivery Policy</li>
              <li>Terms of Use</li>
              <li>Terms of Sale</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">SHOP</h3>
            <ul className="space-y-2">
              <li>How to order</li>
              <li>Track your order</li>
              <li>Return & Exchanges</li>
            </ul>
          </div>

        </div>

        
        <div>
   
</div>
  <h3 className="text-lg font-semibold">EMAIL ADDRESS</h3>

  <div className="flex flex-col md:flex-row">

    <input
      type="email"
      placeholder="Enter your email"
      className="border border-r-0 border-black px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 md:rounded-l-md"
    />

    <button className="bg-red-600 text-white font-semibold px-4 py-2 hover:bg-red-700 transition md:rounded-r-md flex-shrink-0">
      SUBMIT
    </button>

  </div>
</div>


    </footer>
  );
};

export default Footer;



