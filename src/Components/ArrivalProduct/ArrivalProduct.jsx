import React from 'react';

const ArrivalProduct = ({ prod, category, handleBuyNow }) => {
  if (!prod) return null;

  // category check
  if (prod.category !== category) return null;

  return (
    <div className='rounded-xl shadow-xl p-4 transform transition-all duration-300 hover:scale-105 bg-white'>
      <div className='flex flex-col'>
        <div className='overflow-hidden rounded-xl'>
          <img
            src={prod.image || ''}
            alt={prod.name || 'Product Image'}
            className='w-full h-64 object-cover hover:scale-110 transition-transform duration-300'
          />
        </div>

        <div className='mt-3'>
          <h1 className='text-xl font-semibold'>{prod.name || 'Unnamed Product'}</h1>
          <h4 className='text-gray-600'>{prod.brand || 'Unknown Brand'}</h4>
          <p className='text-sm text-gray-500 mt-2'>
            ({prod.rating || 0}) ⭐ {prod.reviews || 0} Customer Reviews
          </p>

          <div className='flex items-center justify-between mt-3'>
            <h1 className='text-2xl font-bold text-gray-800'>{prod.price || 0} Tk.</h1>
            <h3 className='text-red-500 font-medium'>{prod.status || 'In Stock'}</h3>
          </div>

          {handleBuyNow && (
            <button
              onClick={() => handleBuyNow(prod)}
              className="mt-5 w-full py-2.5 rounded-xl text-white font-semibold bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-black transition-all duration-500 shadow-lg hover:shadow-gray-700/70 hover:scale-105"
            >
              ⚡ Buy Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArrivalProduct;
