
import uiimg from "../assets/uiimg.jpg-removebg-preview.png"
function Section() {
    return (
        <>
            {/* //////////////parent////////////// */}
            <div className='flex justify-center py-20 gap-35 items-center '>
                {/* ///////////child//////// */}
                <div className='h-80 w-110   text-white'>
                    <span className='text-4xl'>Get ready for the<br/>
                        new era of AI
     
                    </span>


                    <p className='text- py-3'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Blanditiis veniam dicta repellendus magni recusandae nulla ab eius accusantium voluptates reiciendis.</p>
        {/* ///////////////email//////////// */}
        <div className='flex gap-2 py-4'>

        <div className='h-8 w-60 flex items-center px-3 rounded-xl bg-[#1F1C1C]'>
             <p>Enter email</p>
           
        </div>
        {/* ///////////button////////// */}
        <div  className='h-7 w-24   bg-[#5000d7] px-2 rounded-xl'>
<span>GetStarted</span>
        </div>
        </div>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing.</p>

                </div>
                {/* //////////////////////child */}
                <div className='w-100'>

                    <img className='bg-puple-300' src={uiimg} alt="" />
                     
         
                </div>






            </div>



        </>
    )
}

export default Section