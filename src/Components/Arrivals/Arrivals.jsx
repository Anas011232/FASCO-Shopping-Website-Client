import React, { useState } from 'react';
import ArrivalProduct from '../ArrivalProduct/ArrivalProduct';
import { useLoaderData } from 'react-router';
import axios from 'axios';
import Swal from 'sweetalert2';

const Arrivals = () => {
  const [category, setCategory] = useState('women');
  const [showAll, setShowAll] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);


  const pd = useLoaderData() || [];

  
  const filteredLoaderProducts = pd.filter(p => p.category === category);

  
  const loaderProductsToShow = showAll ? filteredLoaderProducts : filteredLoaderProducts.slice(0, 6);

  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };



  const handleSubmit = (e) => {
    e.preventDefault();

    const form= e.target;

    

    if (!selectedProduct) return;
    
    setModalOpen(false);
    setSelectedProduct(null);

    const Info={
        selectedProductName: selectedProduct.name,
        selectedProductPrice: selectedProduct.price

    }
    const Order={
        name:form.name.value,
        email:form.email.value,
        address:form.address.value,
        phone:form.phone.value
    }

    const orderData = { ...Order, ...Info };


        axios.post('http://localhost:3000/orders', orderData)
        .then(res => {
            Swal.fire({
                title: 'Order Placed!',
                text: `${selectedProduct.name} has been added to your orders.`,
                icon: 'success',
                confirmButtonText: 'OK'
            });
            setModalOpen(false);
            setSelectedProduct(null);
            e.target.reset(); // form reset
        })
        .catch(err => {
            Swal.fire({
                title: 'Error!',
                text: 'Something went wrong. Please try again.',
                icon: 'error',
                confirmButtonText: 'OK'
            });
        });
};
  
 

  return (
    <div>
      {/* Category buttons */}
      <div className='flex gap-4 mt-8 justify-center'>
        <button onClick={() => setCategory('men')} className={`${category==='men'?'btn btn-neutral':'btn btn-soft'}`}>Man's Fashion</button>
        <button onClick={() => setCategory('women')} className={`${category==='women'?'btn btn-neutral':'btn btn-soft'}`}>Woman's Fashion</button>
      </div>

      {/* Products Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-15 mt-10'>
        {loaderProductsToShow.map(prod => (
          <ArrivalProduct key={prod.id} prod={prod} category={category} handleBuyNow={handleBuyNow} />
        ))}
      </div>

      {/* View All Button */}
      {filteredLoaderProducts.length > 6 && (
        <div className='flex justify-center mt-6'>
          <button
            onClick={() => setShowAll(!showAll)}
            className='py-2.5 px-6 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition'
          >
            {showAll ? 'Show Less' : 'View All'}
          </button>
        </div>
      )}

      {/* Modal */}
      {modalOpen && selectedProduct && (
        <div className='fixed inset-0 bg-black/30 backdrop-blur-sm bg-opacity-50 flex justify-center items-center z-50'>
          <div className='bg-white p-6 rounded-xl w-11/12 max-w-md'>
            <h2 className='text-xl font-bold mb-4'>Order {selectedProduct.name}</h2>
            <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
              <input type="text" name="name" placeholder="Full Name" required className='p-2 border rounded' />
              <input type="email" name="email" placeholder="Email" required   className='p-2 border rounded' />
              <input type="text" name="phone" placeholder="Phone Number" required  className='p-2 border rounded' />
              <textarea name="address" placeholder="Delivery Address" required  className='p-2 border rounded' />
              <div className='flex justify-end gap-3 mt-2'>
                <button type="button" onClick={() => setModalOpen(false)} className='px-4 py-2 bg-gray-400 text-white rounded'>Cancel</button>
                <button type="submit" className='px-4 py-2 bg-green-600 text-white rounded'>Confirm</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Arrivals;
