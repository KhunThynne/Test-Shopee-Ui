import ContainerT from "../components/Container"


import CatagoryProducts from "../components/CatagoryProduct";
import IconSlide from "../components/IconSlide";

import NotComple from "../components/NotComple";

const generateRandomString = (length: any) => {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        result += characters.charAt(randomIndex);
    }

    return result;
}

const getRandomInt = (min: any, max: any) => {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const list = ["Red", "Black", "Green", "Yellow"];

const getRandomItem = (arr: any) => {
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
}

// Generate a random integer between 1 and 100
const randomInteger = getRandomInt(1, 100);
console.log(randomInteger);

// Generate a random string of length 10
const randomText = generateRandomString(10);
console.log(randomText);


const ListC = (props: any) => {
    return (
        <>



            <div className="cursor-pointer shadow bg-white pb-1 border border-white hover:border-shopee" style={{ maxHeight: "300px", height: "fit-content" }}>

                <div className="aspect-w-1 w-full overflow-hidden  lg:aspect-none group-hover:opacity-75 ">
                    <div className="border border-gray opacity-10" style={{ maxHeight: "186px", height: "20vw" }}> </div>

                    <div className="px-2" style={{ minHeight: "3vw", wordWrap: "break-word", fontSize: "0.7vw" }}> {props.name}
                    </div>
                </div>
                <div className="mt-4 flex justify-between ">
                    <div >
                        <h3 className="text-sm text-gray ">
                            <a href="#">
                                <span aria-hidden="true" className=""></span>

                            </a>
                        </h3>


                    </div>

                </div>
                <div className="flex justify-between   px-2 ">

                    <div className=" text-sm text-shopee " style={{ fontSize: "0.7vw" }}>฿{props.price}</div>
                    <div className="md:text-sm font-medium text-gray " style={{ fontSize: "0.7vw" }}> ขายแล้ว {props.price} ชิ้น</div>
                </div>

            </div>
          
        </>
    );
};


const MarketPage: React.FC = () => {
    const L = (size: any) => {
        var box = []
        for (let i = 0; i < size; i++) {
            box.push(<div key={i} >

                <ListC name={generateRandomString(getRandomInt(5, 34))} price={getRandomInt(5, 10000)} type={getRandomItem(list)} />



            </div>)
        }
        return box
    }


    return (
        <>

            <ContainerT >

                <IconSlide />


                <CatagoryProducts />
                <NotComple />
                <div className="mt-7" style={{ minHeight: "100vh" }}>
                    <h4 className="pt-5 text-center px-5 bg-white text-shopee  border-b-4">สินค้าแนะนำประจำวัน <p className="text-dark" style={{ fontSize: "16px" }}> </p>

                    </h4>

                    <div className="">


                        <div className=" mt-3 grid   gap-y-2 grid-cols-5 lg:grid-cols-6 gap-x-2" >
                            {L(60)}
                        </div>

                        <div className="my-9">
                            <button className=" btn btn-white bg-white text-sm border border-gray hover:bg-secondary hover:border-white hover:text-white" >
                                ดูเพิ่มเติม
                            </button>
                        </div>
                    </div>


                </div>
           

            </ContainerT>

        </>
    )
}

export default MarketPage
