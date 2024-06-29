import React from 'react'

const Extrapage = () => {
    return (
        <>
            <div className="page">
                <div className="subscibe">
                    <div className="sub-con">
                        <input type="text" placeholder='Your email address'/> 
                        <div className="sub-txt">
                            <h3>Subscribe</h3>
                        </div>
                    </div>
                    <div className="keep">
                        <h3>Keep the <span>GOOD NEWS</span> flowing.</h3>
                    </div>
                </div>
                <div className="middle-img">
                    <div className="left-part-img">
                        <h1><span>ZERO</span>  <br /> SUGAR</h1>
                    </div>
                    <div className="midlle-part-img">
                        <img src="Images/cherry.png" alt="" />
                    </div>
                    <div className="right-pert-img">
                        <h1> <span>GREATER</span> <br /> FLAVOUR</h1>
                    </div>
                </div>
                <div className="our-rewives">
                    <h1>OUR REVIEWS</h1>
                    <div className="review-con-main">
                        <div className="first-relative">
                            <div className="rievs-con">
                                <div className="first-review">
                                    <div className="first-left-review"></div>
                                    <div className="first-second-left-review">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit modi cumque id! Repellat at temporibus explicabo corporis, vel alias illum vitae? Exercitationem provident et at.</p>
                                        <h3>NATURAL FLAVOURS</h3>
                                        <a href="#">SEE MORE</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="sec-reltive">
                            <div className="rievs-con-sec">
                                <div className="sec-rievs-con">
                                    <div className="sec-review">
                                        <div className="sec-left-review"></div>
                                        <div className="sec-second-left-review">
                                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit modi cumque id! Repellat at temporibus explicabo corporis, vel alias illum vitae? Exercitationem provident et at.</p>
                                            <h3>NATURAL FLAVOURS</h3>
                                            <a href="#">SEE MORE</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* <div className="third-reltive">
                            <div className="third-con-sec">
                                <div className="third-rievs-con">
                                    <div className="third-review">
                                        <div className="third-left-review"></div>
                                        <div className="third-second-left-review">
                                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit modi cumque id! Repellat at temporibus explicabo corporis, vel alias illum vitae? Exercitationem provident et at.</p>
                                            <h3>NATURAL FLAVOURS</h3>
                                            <a href="#">SEE MORE</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="four-reltive">
                            <div className="four-con-sec">
                                <div className="four-rievs-con">
                                    <div className="four-review">
                                        <div className="four-left-review"></div>
                                        <div className="four-second-left-review">
                                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit modi cumque id! Repellat at temporibus explicabo corporis, vel alias illum vitae? Exercitationem provident et at.</p>
                                            <h3>NATURAL FLAVOURS</h3>
                                            <a href="#">SEE MORE</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>
                <div className="prev-next-btn">
                    <div className="prev-btn-extra">
                       <a href="#"><i className="ri-arrow-left-fill"></i></a> 
                    </div>
                    <div className="next-btn-extra">
                        <a href="#"><i className="ri-arrow-right-fill"></i></a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Extrapage
