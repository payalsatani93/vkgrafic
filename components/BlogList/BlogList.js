import React from 'react';
import Link from 'next/link'
import BlogSidebar from '../BlogSidebar/BlogSidebar'
import blogs from '../../api/blogs'
import Image from 'next/image';


const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const BlogList = (props) => {
    return (
        <section className={"" + props.Qclass}>
            <div className="container">
                <div className="row">
                    <div className={`col col-lg-8 col-md-12 col-12 ${props.blRight}`}>
                        <div className="blog-content">
                            {blogs.slice(0, 3).map((blog, bitem) => (
                                <div className={`post format-standard-image  ${blog.blClass}`} key={bitem}>
                                    <div className="entry-media">
                                        <Image src={blog.bloggrid} alt="" />
                                        <span>24 <br />
                                            Feb</span>
                                    </div>
                                    <div className="entry-meta">
                                        <ul>
                                            <li><Link onClick={ClickHandler} href={'/blog-single/[slug]'} as={`/blog-single/${blog.slug}`}>{blog.authorTitle}</Link>
                                            </li>
                                            <li> <Link href="#">Coments
                                                (03)</Link></li>
                                            <li><Link href="#">3 min Read</Link></li>
                                        </ul>
                                    </div>
                                    <div className="entry-details">
                                        <h3 className="poort-text poort-in-right"><Link onClick={ClickHandler} href={'/blog-single/[slug]'} as={`/blog-single/${blog.slug}`}>
                                        {blog.title2}
                                        </Link>
                                        </h3>
                                        <p>There are many variations of passages of Lorem Ipsum available, but
                                            majority have
                                            suffered
                                            teration in some form, by injected humour, or randomised words which
                                            don't look
                                            even slight
                                            believable. If you are going to use a passage of Lorem Ipsum.</p>
                                        <Link onClick={ClickHandler} href={'/blog-single/[slug]'} as={`/blog-single/${blog.slug}`} className="read-more">Read More</Link>
                                    </div>
                                </div>
                            ))}

                           

                            <div className="pagination-wrapper pagination-wrapper">
                                <ul className="pg-pagination">
                                    <li>
                                        <Link href="#" aria-label="Previous">
                                            <i className="fi ti-arrow-left left"></i>
                                        </Link>
                                    </li>
                                    <li className="active"><Link href="#">1</Link></li>
                                    <li><Link href="#">2</Link></li>
                                    <li><Link href="#">3</Link></li>
                                    <li>
                                        <Link href="#" aria-label="Next">
                                            <i className="fi ti-arrow-right"></i>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <BlogSidebar blLeft={props.blLeft} />
                </div>
            </div>
        </section> 
    )

}

export default BlogList;

