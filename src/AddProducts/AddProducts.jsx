import axios from 'axios';
import React from 'react';
import Navbar from '../Components/Navbar/Navbar';

const AddProducts = () => {

    const handleFormSubmit=(e)=>{
        e.preventDefault();

        const form=e.target;
        const Info={
             category: form.category.value,
            name: form.name.value,
            brand: form.brand.value,
            rating: form.rating.value,
            reviews:form.reviews.value,
            price: form.price.value,
            status: form.status.value,
            image: form.image.value
        }

        axios.post('http://localhost:3000/addProducts', Info);
    }
    return (
        <div className='max-h-screen ml-30  mr-30'>
        <Navbar></Navbar>
         <div className="flex justify-center items-center min-h-screen bg-gradient-to-br  p-6">
      <div className="bg-white shadow-2xl rounded-xl p-8 w-full max-w-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          🛍️ Add New Product
        </h1>

        <form onSubmit={handleFormSubmit}  className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            
            <select
              name="category"
          
              className="p-3 border rounded-lg focus:outline-none  focus:ring-gray-700"
            >
              <option value="">Select Category</option>
              <option value="women">Women</option>
              <option value="men">Men</option>
            </select>
          </div>

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
          />

          <input
            type="text"
            name="brand"
            placeholder="Brand"
            
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              step="0.1"
              name="rating"
              placeholder="Rating (e.g. 4.5)"
              
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
            />
            <input
              type="number"
              name="reviews"
              placeholder="Reviews"
            
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              name="price"
              placeholder="Price (Tk)"
              
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
            />
            <input
              type="text"
              name="status"
              placeholder="Status (e.g. In Stock)"
              
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
            />
          </div>

          <input
            type="text"
            name="image"
            placeholder="Image URL"
          
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
          />

   
          <button
            type="submit"
            className="mt-5 w-full py-2.5 rounded-xl text-white font-semibold  bg-gradient-to-r from-gray-800 to-gray-900  hover:from-gray-700 hover:to-black transition-all duration-500 shadow-lg hover:shadow-gray-700/70 hover:scale-105"
          >
            🚀 Add Product
          </button>
        </form>
      </div>
    </div>
    </div>
  
    );
};

export default AddProducts;