//import React from 'react';
import img from '../src/assets/img.png';

const Navbar = () => {
return(
  <div className='flex justify-center md:justify-between items-center p-4'>
    
   <a href="#" className='flex items-center font-bold text-3xl md:text-xl'>
   <img
          src={img} // Remplace par le chemin de ton image
          alt="Logo"
          className="w-10 h-10 object-cover rounded-full"
        />
    AGB <span className="text-info">GROUP</span>
   </a>
      <ul className='hidden md:flex space-x-4'>
        <li>
          <a href='#Home' className='btn btn-sm btn-ghost'>
            ACCEUIL
          </a>
        </li>

        <li>
          <a href='#Abouts' className='btn btn-sm btn-ghost'>
            A PROPOS
          </a>
        </li>

        <li>
          <a href='#Experience' className='btn btn-sm btn-ghost'>
            NOS EXPERIENCES
          </a>
        </li>

   
          <li>
          <a href ='#Project' className='btn btn-sm btn-ghost'>
            NOS PROJETS
          </a>
        </li>
      </ul>
  </div>
)
}

export default Navbar 
