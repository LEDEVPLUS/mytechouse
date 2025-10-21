import Title from "./Title"
import img from '../src/assets/imgap.png';
import { CalendarSync, LetterText, Paintbrush} from "lucide-react";

const AboutsSections = [

    {
        id:1,
        title: "Qui nous sommes?:",
        description: "AGB GROUP est une société dynamique spécialisée dans le techonologie et design.",
        icon: <LetterText className="text-info scale-150"/>
    },

        {
        id:2,
        title: "Nos Missions",
        description: "Nous offrons des solutions innovantes, efficaces et adaptées aux besoins de nos clients.",
        icon: <CalendarSync className="text-info scale-150"/>
        },

          {
        id:3,
        title: "On vous accompagne",
        description: "Nous accompagnons entreprises et particuliers dans la réussite de leurs projets.",
        icon: <Paintbrush className="text-info scale-150"/>
        },


]
   
   
const Abouts = () => {
        return (
                <div className='bg-base-300 mb-10 p-10 md:mb-32' id='Abouts'>
                    <Title title='A PROPOS'/>
                    <div className='md:h-screen flex justify-center items-center'>
                        <div className='hidden md:block'>
                            <img src={img} alt='' className='w-96 object-cover rounded-xl'/>
             
                        </div>
                        <div className='md:ml-4 space-y-4'>
                            {AboutsSections.map((section)=>(
                                    <div key={section.id} className='flex flex-col md:flex-row items-center bg-base-100
                                    p-5 rounded-xl md:w-96 shadow-xl'>
                                        <div className='mb-2 md:mb-0'>
                                              {section.icon}
                                        </div>

                                        <div className='md:ml-4 text-center md:text-left'>
                                            <h2  className='text-xl font-bold mb-1'>{section.title}</h2>
                                            <p className='text-sm'>{section.description}</p>
                                        </div>
                                    </div>
                            ))}


                        </div>

                    </div>
                </div>
        )
}
export default Abouts 