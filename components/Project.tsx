import Title from "./Title"
//import React from 'react';

import img1 from "../src/assets/projects/1.png";
import img2 from "../src/assets/projects/2.png";
import img3 from "../src/assets/projects/3.png";
import img4 from "../src/assets/projects/4.png";
import img5 from "../src/assets/projects/5.png";
import img6 from "../src/assets/projects/6.png";
import { Github, Video } from "lucide-react";


const project = [
    
    {
        id:1,
        title : "Site DADASGROUP",
        description :"Site de commande et de Transport des marchandises",
        technologie: ['Javasript','Php'],
        demoLink: "#",
        repoLink: "#",
        image:img1,  
    
     
    },
    
    
     {
        id:2,
        title : "App de Gestion de Microfiance",
        description :"Collecte journaliers et compte rendu de la journéé",
        technologie: ['React', 'Node.js', 'Fluter'],
        demoLink: "#",
        repoLink: "#",
        image:img2,  
    
     
    },

     {
        id:3,
        title : "App web gestion de port",
        description :"Gestion d'arriveage des cargos et enregistrement et le suivis",
        technologie: ['React', 'Node.js', 'Fluter'],
        demoLink: "#",
        repoLink: "#",
        image:img3,  
    
     
    },

       {
        id:4,
        title : "Site web e-commerce",
        description :"Ventes des Articles",
        technologie: ['React', 'Javascript', 'Php'],
        demoLink: "#",
        repoLink: "#",
        image:img4,  
    
     
    },

     {
        id:5,
        title : "Creation des differentes Journaux",
        description :"JOURNAL LANEWS",
        technologie: ['Photoshop', 'Indesign', 'Illustrator'],
        demoLink: "#",
        repoLink: "#",
        image:img5,  
    
     
    },

       {
        id:6,
        title : "iDENTITE VISUELS",
        description :"LOGO-VISUELS,...",
        technologie: ['Photoshop', 'Indesign', 'Illustrator'],
        demoLink: "#",
        repoLink: "#",
        image:img6,  
    
     
    },

    

     

];

const Project = () => {
return (
 <div className="mt-10" id="Project">
    <Title title='NOS PROJETS' />
 <div className="grid md:grid-cols-3 gap-3">
    {project.map((project) =>
    <div key={project.id} className="bg-base-300 p-5 h-fit rounded-xl shadow-lg">
        <img 
        src={project.image}
        alt={project.title}
        className="w-full rounded-xl h-56 object-cover"
        />
        <div>
            <h1 className="my-2 font-bold">
                {project.title}
            </h1>
            <p className="text-sm">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-2 my-3">
            {project.technologie.map((tech, index) =>(
                <span key={index} className="badge badge-info badge-sm">
                    {tech}
                </span>
            ))}
        </div>
        <div className="flex">
            <a className="btn btn-info w-2/3" href={project.demoLink}>
                Demo
                <Video className="w-4" />
            </a>

            <a className="btn btn-neutra w-1/3 ml-2" href={project.repoLink}>
                
                <Github className="w-4" />
            </a>
        </div>
    </div>
    
    )}
 </div>


 </div>
 
)
}

export default Project