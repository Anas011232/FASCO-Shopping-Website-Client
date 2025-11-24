import React from 'react';
import Marquee from 'react-fast-marquee';
import { Link } from 'react-router';

const Header = () => {
    return (
        <section>
            <div className='flex gap-5 mt-10'>
                <div>
                    <img src="image (1).png" width={392} height={756} alt="" />
                </div>
                <div className='flex flex-col justify-between items-center'>
                    <div>
                        <img src="images.png" alt="" />
                    </div>
                    <div className='flex flex-col justify-center items-center gap-3'>
                        <div>
                            <img src="ultimate.png" alt="" />
                        </div>
                        <div>
                            <img src="sale.png" alt="" />
                        </div>
                        <div>
                            <img src="NEW COLLECTION.png" alt="" />
                        </div>
                        <div>
                            <button className="btn btn-neutral mt-5"><Link to="/shopNow">SHOP NOW</Link></button>
                        </div>
                        <div className='mt-4'>
                            <img src="image.png" alt="" />
                        </div>
                    </div>
                </div>
                <div>
                    <img src="images (1).png" width={392} height={756} alt="" />
                </div>

            </div>
            <div className="mt-20 overflow-hidden">
                <Marquee
                    speed={60}
                    gradient={false}
                    pauseOnHover={true}

                >

                   <div className='flex flex-row gap-10 justify-center items-center'>
                     <img
                        src="logo (1).png"



                    />

                    <img
                        src="logo (2).png"


                    />

                    <img
                        src="logo (3).png"

                    />

                    <img
                        src="logo (4).png"

                    />

                    <img
                        src="logo (5).png"

                    />
                   </div>
                </Marquee>
            </div>
        </section>
    );
};

export default Header;