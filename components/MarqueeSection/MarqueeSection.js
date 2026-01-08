import React from 'react'
import StartImg from '/public/images/stert.svg'
import Image from 'next/image';

const MarqueeSection = (props) => {

    return (
        <section className="text-animation fade_bottom">
            <div className="marquee_container text-slider">
                <div className="marquee">
                    <div className="item">
                        <div>
                            <Image src={StartImg} alt="" />
                                <h2>pweb develoment</h2>
                        </div>
                        <div>
                            <Image src={StartImg} alt="" />
                                <h2>digital marketing</h2>
                        </div>
                        <div>
                            <Image src={StartImg} alt="" />
                                <h2>graphics design</h2>
                        </div>
                    </div>

                </div>
                <div className="marquee">
                    <div className="item">
                        <div>
                            <Image src={StartImg} alt="" />
                                <h2>pweb develoment</h2>
                        </div>
                        <div>
                            <Image src={StartImg} alt="" />
                                <h2>digital marketing</h2>
                        </div>
                        <div>
                            <Image src={StartImg} alt="" />
                                <h2>graphics design</h2>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}
export default MarqueeSection;
