import { createBrowserRouter, RouterProvider, redirect, Outlet, Link } from "react-router-dom";
import ContainerT from "./components/Container"
import MarketPage from "./pags/Maketpage";

import ShoppeeLogo from './assets/shopee-seeklogo.com.svg'

import ShoppingCart from './assets/shopping-cart-outline-svgrepo-com.svg'
import { useState } from "react";
import iconCon from "/src/assets/tsc.png";
const SerchBar: React.FC = () => {

    const [list] = useState([" สินค้า 1 บาท ลูกค้าใหม่", " สินค้า 1 บาท ลูกค้าใหม่ เครื่องใช้ไฟฟ้า", " 0 บาท ลูกค้าใหม่", "ของฟรี", "ไอโฟน1บาท", "เสื้อกันหนาว", "โทรศัพท์1บาท"])




    return (<>



        <div className="grow"  >

            <div className="flex bg-white shadow rounded " style={{height:"2.5vw",minHeight:"40px"}}>



                <input  type="search" id="default-search" className="grow  w-full p-3 text-sm  text-dark rounded " placeholder="ลูกค้าใหม่ รับเลย โค้ดส่วนลด หรือโค้ดส่งฟรี*" required />
                <button style={{ width: "5vw", margin: "2px" }} type="submit" className="bg-shopee  px-1 flex items-center justify-center"  >   <svg className="w-4 h-4 " aria-hidden="true" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" stroke-linecap="round" style={{fontSize:"10px"}} stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                </svg> </button>

            </div>
            <div className="flex gap-1 md:gap-4">
                {list.map((item: any ,key:any) => {
                    return <div key={key} className="text-sm mt-2 cursor-pointer" style={{ fontSize: "0.7vw" }}>
                        {item}
                    </div>
                })}


            </div>
        </div>

    </>)
}



const MenuTop: React.FC = () => {
    return (
        <><div className=" xl:px-80" >


            <div className="flex  justify-between px-2 text-xs " style={{ fontSize: "0.8vw" }}>
                <div className="flex gap-3">
                    <div className="cursor-pointer"> Seller Centre</div>
                    <div className="opacity-30">|</div>
                    <div className="cursor-pointer"> เริ่มต้นขายสินค้า</div>
                    <div className="opacity-30">|</div>
                    <div className="cursor-pointer"> ดาวน์โหลด</div>
                    <div className="opacity-30">|</div>
                    <div className="cursor-pointer flex">  ติดต่อเราบน <img className="hidden md:block" src={iconCon} style={{width:"3vw"}}/></div> </div>

                <div className="flex gap-3">
                    <div className="cursor-pointer"> การแจ้งเตือน</div>
                    <div className="cursor-pointer"> ช่วยเหลือ </div>
                    <div className="cursor-pointer"> ไทย </div>
                    <div className="cursor-pointer">  สมัครใหม่</div>
                    <div className="opacity-30">|</div>
                    <div className="cursor-pointer">  เข้าสู่ระบบ</div> </div>

            </div>
            <div className="flex justify-between mt-5 " >

                <div className="flex items-center me-16 cursor-pointer"  style={{ fontSize: "2vw" }}>
                    <img src={ShoppeeLogo} alt="Shopee Logo" className=" " style={{width:"3vw"}} /> <div className="mx-2 "> Shopee</div> </div>

                <SerchBar />
 

                <div className="flex items-center ms-16 cursor-pointer" style={{ fontSize: "3vw" }}>
                    <img src={ShoppingCart} alt="ShoppingCart Logo" className="w-7" style={{ transform: "scaleX(-1)" }} />  </div>
            </div>
        </div>
        </>
    )

}


const Navbar: React.FC = () => {
    return (

        <div style={{ background: "linear-gradient(to bottom,#ee4d2d,#ee4d2d)", width: "100%", top: "0", zIndex: "9", position: "fixed" }} className=" shadow bg-gradient-to-r  text-white p-2 md:px-10 " >
            <MenuTop />



            <nav className="hidden">


                <div className="flex gap-1 ">
                    <Link to="/">Home</Link>

                    <Link to="/blogs">Blogs</Link>
                </div>
                <div>
                    <Link to="/contact">Contact</Link>
                </div>
            </nav>


            {/*`<SideMenu />
                < ContactMenu />
    `*/}


        </div>
    );
};


const RouteReact = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <> <Navbar /> <div style={{ paddingTop: " 4rem", }}>  <Outlet /> </div></>,
            loader: ({  request }) => {


                redirect(request.url);
                return null
            },
            children: [
                {
                    index: true,
                    path: "",
                    element: <MarketPage />,
                },


                {
                    path: "blogs",
                    element: <ContainerT> {"<Blogs />"}</ContainerT>,
                },
                {
                    path: "example",
                    element: <p> {"<Example />"}</p>,
                },


                {
                    path: "*",
                    element: <> Nopage</>,
                },



            ],
        }
    ], {
        future: {
            // Normalize `useNavigation()`/`useFetcher()` `formMethod` to uppercase
            v7_normalizeFormMethod: true,
        },
        basename: ""
    });








    return (

        <>


            <RouterProvider router={router} />

        </>
    );
}
export default RouteReact

