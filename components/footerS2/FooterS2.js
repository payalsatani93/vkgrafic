import React from 'react';
import Link from 'next/link';
import footetlogo from '/public/images/f-logo.svg'
import Image from 'next/image';



const FooterS2 = () => {
    
    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <footer className="footer-section-s2">
            <div className="container">
                <div className="footer-topbar">
                    <h2 className="splittext-line">get in touch</h2>
                    <div className="topbar-button btn-wrapper">
                        <Link onClick={ClickHandler} href="/contact" className="theme-btn button--stroke btn-move" data-block="button">
                            <span className="button__spotlight"></span>
                            Contact us</Link>
                    </div>
                </div>
                <div className="footer">
                    <div className="left-widget">
                        <div className="widget-contact">
                            <div className="title">
                                <h2>India office <i className="ti-arrow-down"></i></h2>
                                <p>Gujarat, India</p>
                            </div>
                            <h3>+91 87339 11434</h3>
                            <h4>info@vkgraficos.com</h4>
                        </div>
                        <div className="widget-contact">
                            <div className="title">
                                <h2>Watford, United Kingdom <i className="ti-arrow-down"></i></h2>
                                <p>info@vkgraficos.com</p>
                            </div>

                            <Image src={footetlogo} alt="" />
                        </div>
                    </div>
                    <div className="right-widget">
                        <div className="contact-map">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.9147703055!2d-74.11976314309273!3d40.69740344223377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew+York%2C+NY%2C+USA!5e0!3m2!1sen!2sbd!4v1547528325671"
                                allowFullScreen></iframe>
                        </div>
                        <nav className="f-menu">
                            <ul>
                                <li><Link onClick={ClickHandler} href="#" className="rolling-text">SOLUTIONS</Link></li>
                                <li><Link onClick={ClickHandler} href="#" className="rolling-text">WORKS</Link></li>
                                <li><Link onClick={ClickHandler} href="#" className="rolling-text">INSIGHTS</Link></li>
                                <li><Link onClick={ClickHandler} href="#" className="rolling-text">ABOUT</Link></li>
                                <li><Link onClick={ClickHandler} href="#" className="rolling-text">WE HIRE</Link></li>
                            </ul>
                        </nav>
                    </div>
                </div>
                <div className="footer-lower">
                    <div className="container">
                        <div className="row align-items-center g-0">
                            <div className="col-lg-5 col-12">
                                <p className="copyright">Copyright &copy; <span>2026</span> VK Graficos.
                                    Powered by VK Graficos</p>
                            </div>
                            <div className="col-lg-3 col-12">
                                <p>Saturday - Thursday</p>
                            </div>
                            <div className="col-lg-4 col-12">
                                <ul className="widget-social">
                                   <li>
                                            <Link 
                                             onClick={ClickHandler} 
                                             href="https://www.facebook.com/vkgraficoss/"
                                             target="_blank">
                                                <i className="ti-facebook"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link 
                                             onClick={ClickHandler} 
                                             href="https://x.com/vkgraficos" 
                                             target="_blank">
                                                <i className="ti-twitter-alt"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link 
                                             onClick={ClickHandler} 
                                             href="https://www.instagram.com/vkgraficoss/"
                                             target="_blank">
                                                <i className="ti-instagram"></i>
                                            </Link>
                                        </li>
                                        {/* <li><Link onClick={ClickHandler} href="#"><i className="ti-linkedin"></i></Link></li> */}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default FooterS2;