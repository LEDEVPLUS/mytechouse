// import img from '../src/assets/img2.jpg';
import Title from "./Title"
import imgCSS from "../src/assets/techno/css.png";
import imgJS from "../src/assets/techno/js.png";
import imgREACT from "../src/assets/techno/react.png";
import imgHTML from "../src/assets/techno/html.png";
import imgNODE from "../src/assets/techno/node-js.png";
import imgph from "../src/assets/techno/ph.png";
import imgill from "../src/assets/techno/ai.png";
import imgIN from "../src/assets/techno/id.png";
import imgAd from "../src/assets/techno/Ad.png";

import google from "../src/assets/img.png"
// import google from "../src/assets/compagnies/id.png";
// import google from "../src/assets/compagnies/Ad.png";

const skills = [
    {id:1, name:"HTML", image: imgHTML },
    {id:2, name:"CSS", image: imgCSS },
    {id:3, name:"JavaScript", image: imgJS },
    {id:4, name:"Note.js", image: imgNODE },
    {id:5, name:"React", image: imgREACT },
    {id:6, name:"Phostoshop", image: imgph },
    {id:7, name:"Illustrator", image: imgill },
    {id:8, name:"Indesign", image: imgIN },
    {id:9, name:"Premiere Pro", image: imgAd },
   
];

const experiences = [
    
    {
        id:1,
        role:"Graphic design",
        period: "Nos freelance",
        company: "Freelance" ,
        description: [
            "Conception graphique et design d`interface pour le site web",
            " Développer et maintenir l`identité visuelle (logos, chartes graphiques, couleurs).",
              
        ],
        image:google,
    },
    
    
    {
        id:2,
        role:" Software Engineer",
        period: "Aout 2024 - Present",
        company: "Assist'Famille Formation",
        description: [
            "Projet de déploiement d`un site web pour un centre de formation implanté en France,",
             "Développer et maintenir l`identité visuelle (logos, chartes graphiques, couleurs).",
          
        ],
        // image:google,
    },

    

     

];



const Experience = () => {
return (
 <div id='Experience'>
    <Title title='Experience'/>
    <div className='flex flex-col-reverse md:flex-row justify-center items-center' >
              <div className='flex flex-wrap gap-4 justify-center items-center
              md:w-1/2 mt-4 md:mt-0'>
                {skills.map((skill)=>(
                    <div key={skill.id} className='flex justify-center items-center
                    flex-col'>
                        <div className='w-23 h-22 p-2 rounded-full border-2 border-info'>
                            <img src={skill.image} alt={skill.name}
                            className='object-cover rounded-full h-full w-full'/>
                        </div>
                        <span className='mt-2 text-sm'>{skill.name}</span>
                    </div>
                )
                )}
              </div>
            <div className='md:ml-8 flex flex-col space-y-4'>
                {experiences.map((experience) => (
                    <div key={experience.id}
                    className='flex flex-col bg-base-200 
                    p-5 rounded-xl shadow-lg'
                    >
                        <div className='flex items-center'>
                            {experience.image && (
                                <img src={experience.image}
                                alt={experience.company}
                                className='object-cover h-10 w-10'
                                />
                            )}
                             <div className={experience.image ? 'ml-4' : ''}>
                                    <h1 className='text-xl text-info font-bold'>
                                        {experience.role},{experience.company}
                                    </h1>
                                    <span className='text-sm'>{experience.period}</span>
                             </div>

                        
                        </div>
                        <ul className='list-disc ml-8 mt-2'>
                            {experience.description.map((desc , index) =>(
                                    <li key={index}>
                                        {desc}
                                    </li>
                            ))}

                            
                        </ul>
                    </div>
                ))}
            </div>



    </div>
  
 </div>
)
}

export default Experience
