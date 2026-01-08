import React from 'react';
import Link from 'next/link'
import blogs from '../../api/blogs'
import Image from 'next/image';

const SubmitHandler = (e) => {
    e.preventDefault()
}

const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const BlogSidebar = (props) => {
    return (
        <div className="col col-lg-4">
            <div className="blog-sidebar">
                <div className="widget search-widget">
                    <h3>search here</h3>
                    <form>
                        <div>
                            <input type="text" className="form-control" placeholder="Search Post.." />
                            <button type="submit"><i className="ti-search"></i></button>
                        </div>
                    </form>
                </div>
                <div className="widget category-widget">
                    <h3>Categories</h3>
                    <ul>
                        <li><Link onClick={ClickHandler} href="/blog">Technology<span>03</span></Link></li>
                        <li><Link onClick={ClickHandler} href="/blog" className="active">Marketing
                            <span>02</span></Link></li>
                        <li><Link onClick={ClickHandler} href="/blog"> Fintech <span>04</span></Link></li>
                        <li><Link onClick={ClickHandler} href="/blog">Health & Care <span>05</span></Link></li>
                    </ul>
                </div>
                <div className="widget recent-post-widget">
                    <h3>Related Posts</h3>
                    <div className="posts">
                        {blogs.slice(0, 3).map((blog, bl) => (
                            <div className="post" key={bl}>
                                <div className="img-holder">
                                    <Image src={blog.screens} alt="" />
                                </div>
                                <div className="details">
                                    <h4><Link onClick={ClickHandler} href={'/blog-single/[slug]'} as={`/blog-single/${blog.slug}`}>{blog.title2}</Link></h4>
                                    <span className="date">{blog.create_at}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="widget tag-widget">
                    <h3>Populer Tags</h3>
                    <ul>
                        <li><Link onClick={ClickHandler} href="#">Technology</Link></li>
                        <li><Link onClick={ClickHandler} href="#">Marketing</Link></li>
                        <li><Link onClick={ClickHandler} href="#">Fintech</Link></li>
                        <li><Link onClick={ClickHandler} href="#">Health & Care</Link></li>
                        <li><Link onClick={ClickHandler} href="#">Fintech</Link></li>
                        <li><Link onClick={ClickHandler} href="#">Design</Link></li>
                    </ul>
                </div>
            </div>
        </div>
    )

}

export default BlogSidebar;



