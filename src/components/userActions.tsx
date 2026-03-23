import { UserRound, ShoppingCart } from 'lucide-react';

const Actions = () => {
  return (
    <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
     
      <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        <UserRound color="black" strokeWidth={1.5} />
      </button>

      
      <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        <ShoppingCart color="black" strokeWidth={1.5} />
      </button>
    </div>
  );
};

export default Actions;

