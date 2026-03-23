const Fille = () => {
  return (
    <div className="">
      
      
      <img
        src="/Jordan son of mars low (1).jpg"
        alt="image de baskets rouge, noir, gris et blanc"
        className="w-full h-64  object-cover border-2 border-black"
      />

      
      <div className="border-2 border-black px-4 py-3">
        
        
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">
               Air Jordan 3 Retro
          </h3>
          <button className="w-9 h-9 flex items-center justify-center border-2 border-black rounded-full text-xl font-bold bg-black text-white">
            +
          </button>
        </div>

        
        <p className="mt-2 text-sm font-normal text-black">
          $215 
        </p>
      </div>

    </div>
  );
};

export default Fille;