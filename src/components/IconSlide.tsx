import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'

import img01 from '/src/assets/img01.jpg'


import { Carousel } from 'react-responsive-carousel'
import "react-responsive-carousel/lib/styles/carousel.min.css";
import slide1 from '/src/assets/slide1.jpg'

import slide2 from '/src/assets/slide2.jpg'

import slide3 from '/src/assets/slide3.jpg'

import slide4 from '/src/assets/slide4.jpg'

import slide5 from '/src/assets/slide5.jpg'

import slide6 from '/src/assets/slide6.jpg'
import slide7 from '/src/assets/slide7.jpg'
import slide8 from '/src/assets/slide8.jpg'
import slide9 from '/src/assets/slide9.jpg'
import slide10 from '/src/assets/slide10.jpg'
import slide11 from '/src/assets/slide11.jpg'
import slide12 from '/src/assets/slide12.jpg'
import slide13 from '/src/assets/slide13.jpg'


const Promotion = () => {

    const Imglist = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8, slide9, slide10, slide11, slide12, slide13];


    return (<>
        <div className='mt-10 flex gap-1 mb-4 items-center'>
            <div className=' flex-auto w-96 ' >
                <Carousel
                    infiniteLoop={true}
                    showThumbs={false}
                    showArrows={true} autoPlay={true} showStatus={false} swipeable={false} >

                    {Imglist.map((item: any, key: any) => {
                        return (
                            <div key={key}>
                                <img src={item} style={{}} />

                            </div>
                        )
                    })}

                </Carousel>
            </div>
            <div className='flex-auto  h-100 w-44 md:w-1'>
                <div className=' grid gap-1'>
                    <div>
                        <img src={slide12} />
                    </div>
                    <div className=''>
                        <img src={slide10} />
                    </div>
                </div>
            </div>
        </div>

    </>)
}

const IconSlide = () => {
    const [iconD] = useState([{ img: "", name: "โค้ดส่งฟรี*เพิ่ม 12.12" },



    { img: "", name: "แฟชั่น & บิวตี้" }, {
        img: "",

        name: "Shopee Mall ลดสูงสุด 90%"
    },
    { img: "", name: "อิเล็กทรอนิกส์" }
        , { img: "", name: "Hobbies & Liftstyle" }, { img: "", name: "ลูกค้าใหม่ รับโค้ดหรือของขวัญ ฟรี" }



        , { img: "", name: "ซูเปอร์มาร์เก็ตลดสูงสุด 90%" },
    { img: "", name: "เก็บคอย์แลกโค้ด" },
    { img: "", name: "ช้อปปี้โฮม" },
    { img: "", name: "ช้อปปี้ถูกชัวร์" }
    ])

    return (
        <>
            <Promotion />

            <div className='my-2 ' style={{ color: "rgba(0,0,0,.54)" }}>

                <div className='bg-white grid justify-center lg:grid-cols-10  grid-cols-10 py-1 ' >



                    {iconD.map((item: any, key: any) => {
                        return (
                            <div className='  cursor-pointer  ' key={key}>
                                <div className='  mt-6 mb-1   flex justify-center items-center ' >
                                    <div className=' rounded-5  bg-white border rounded-lg opacity-10  ' style={{ width: "45px", height: "45px" }}>

                                    </div>

                                </div>
                                <div className='text-sm  mt-2' style={{ fontSize: "0.7vw" }}>      {item.name} </div>

                            </div>

                        )

                    })}



                </div>
            </div>


            <img className='my-5' src={img01} />




        </>
    )
}

export default IconSlide
