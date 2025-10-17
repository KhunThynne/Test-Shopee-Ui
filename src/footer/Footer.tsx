

import './Footer.css'
import footerImg from '/src/assets/footer.png'
import listImg from '/src/assets/list.png'
import list2Img from '/src/assets/list2.png'
import DetailCategory from '../components/DetailCategory'


function Footer() {
    //const [count, setCount] = useState(0)

    return (
        <>
            <DetailCategory>
                <div className='imgb ' style={{ backgroundImage: `url(${list2Img})`, maxHeight: "94vw", width: "100vw", height: "100vw" }} />

                <hr className='mb-5 text-gray opacity-30' style={{marginLeft:"18vw",marginRight:"18vw"}} />
                
                <div className='imgb ' style={{ backgroundImage: `url(${listImg})`, maxHeight: "48vw", width: "100vw", height: "100vw" }} />
                <div className='imgb' style={{ backgroundImage: `url(${footerImg})`, maxHeight: "23vw", width: "100%", height: "100vw" }} />
            </DetailCategory>
            <div className='Footer '>

                <div className='' style={{ fontSize: "10px", justifyContent: "space-around" }}> <div>

                </div>



                     <div>  By Thynne  </div> </div> </div>


        </>
    )
}

export default Footer
