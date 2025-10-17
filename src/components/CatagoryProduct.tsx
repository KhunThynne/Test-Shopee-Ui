import { useState } from 'react'



const CatagoryProducts = () => {
    const [products] = useState([{ img: "", name: "ความงามและของใช้ส่วนตัว" },
    { img: "", name: "เสื้อผ้าแฟชั่นผู้ชาย" },
    { img: "", name: "กระเป๋า" }, { img: "", name: "รองเท้าผู้หญิง" }, { img: "", name: "นาฬิกาและแว่นตา" },
    { img: "", name: "สื่อบันเทิงภายในบ้าน" }, { img: "", name: "เครื่องใช้ไฟฟ้าภายในบ้าน" }, { img: "", name: "กล้องและอุปกรณ์ถ่ายภาพ" },
    { img: "", name: "ของเล่น สินค้าแม่และเด็ก" },
    { img: "", name: "สัตว์เลี้ยง" }, { img: "", name: "กลุ่มผลิตภัณฑ์เพื่อสุขภาพ" }, { img: "", name: "เสื้อผ้าแฟชั่นผู้หญิง" },
     { img: "", name: "รองเท้าผู้ชาย" },
    { img: "", name: "เครื่องประดับ" }, { img: "", name: "เครื่องใช้ในบ้าน" },
    { img: "", name: "มือถือและอุปกรณ์เสริม" },
    { img: "", name: "คอมพิวเตอร์และแล็ปท็อป" }, { img: "", name: "อาหารและเครื่องดื่ม" },
    { img: "", name: "กีฬาและกิจกรรมกลางแจ้ง" }, { img: "", name: "เกมและอุปกรณ์เสริม" }])

    return (
        <>

            <div className='' style={{ color: "rgba(0,0,0,.54)" }}>
                <div className=' text-start ps-10 p-5 bg-white ' style={{ marginBottom: "0.6px" }}>
                    หมวดหมู่
                </div>


                <div className='grid justify-center grid-cols-10   ' style={{ columnGap: "0.1px", rowGap: "0.1px" }}>



                    {products.map((item: any, key: any) => {
                        return (
                            <div className='cursor-pointer border border-inherit bg-white hover:shadow pb-6' key={key}>
                                <div className='  mt-6 mb-1   flex justify-center items-center ' >
                                    <div className=' rounded-full bg-secondary opacity-10  ' style={{ width: "3vw", height: "3vw" }}>

                                    </div>

                                </div>
                                <div className=' mx-1 mt-2' style={{fontSize:"0.7vw"}}>      {item.name} </div>

                            </div>

                        )

                    })}



                </div>
            </div>
        </>
    )
}

export default CatagoryProducts
