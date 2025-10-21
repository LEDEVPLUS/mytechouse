import { MailPlus } from 'lucide-react';
//import React from 'react';
import img from '../src/assets/img2.png';

const Home = () => {
return (
  <div className='flex flex-col reverse md:flex-row justify-center items-center md:my-32 my-10' id='Home'>
        <div className='flex flex-col'>
            <h1 className='text-5xl md:text-6xl font-bold text-center md:text-left mt-4 md:mt-0'>
                Bienvenue chez <br/>
                <span className='text-info'>AGB GROUP</span> 
            </h1>
            <p className='my-4 text-md text-center md:text-left'> AGB GROUP est une société dynamique spécialisée dans
                le développement web, le design graphique,la ventes des matériels<br/>
                informatique,le conseil en informatique..
            </p>
            <a href=''className='btn btn-info md:w-fit'>
                <MailPlus className='w-5 h-5 ' />
                Contactez-nous
            </a>
      </div>
    
            <div className='md:ml-60'>
                    
                <img src={img} alt='' className='w-96 h-96 object-cover border-8 border-info
                shadow-xl'
              style={{
                 borderRadius: "11% 89% 8% 92% / 81% 30% 70% 19% " 
              }}
               
              />
            </div>
    </div>
)
}

export default Home 
