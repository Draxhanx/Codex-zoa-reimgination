import { PropTypes } from "prop-types";
import gsap from "gsap";
// import { scrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
gsap.registerPlugin(ScrollTrigger);

function Page3(props) {
  useGSAP(() => {
    gsap.from(".page3-heading", {
      y: -150,
      opacity: -1,
      scrollTrigger: {
        trigger: ".page3",
        scroller: "body",
      },
    });
    gsap.from(".cherry1 ,.orange1,.grape1,.pinapple1,.berry", {
      x: 300,
      opacity: 0,
      duration: 0.5,
      stagger: 0.3,
      delay: 0.5,
      scrollTrigger: {
        trigger: ".page3",
        scroller: "body",
      },
    });
  });

//  useEffect(()=>{
 
// // console.log(berry);
//  },[])

//  const berry = document.querySelector(".page3-heading")
//  berry.addEventListener("click", (e)=>{
//   console.log(e)
// })


  return (
    <>
      <div className="page3" style={props.page3}>
        <div className="page3-heading">
          <h1>OUR PRODUCTS INFO</h1>
        </div>
        <div className="main-canvas">
          <div className="canvas">
            <div className="child-canvas">
              <div className="images-con">
                <div className="img-con-2">
                  <div className="berry">
                    <img className="1" src="Images/BERRY.png" alt="" />
                  </div>
                  <div className="cherry1">
                    <img src="Images/cherry.png" alt="" />
                  </div>
                  <div className="pinapple1">
                    <img src="Images/pineapple.png" alt="" />
                  </div>
                  <div className="grape1">
                    <img src="Images/grape.png" alt="" />
                  </div>
                  <div className="orange1">
                    <img src="Images/orange.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="berry-hover">
            <div className="berry-hover-con">
              <div className="save">
                <div className="save-txt">
                  <h1>
                    ENJOY AND <span>SAVE 15%</span> BY BUYING{" "}
                    <span>ZOA ENERGY DRINK</span>
                  </h1>
                </div>
                <div className="save-para">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Dignissimos aliquid recusandae et ipsa, aut harum nesciunt,
                    a nihil molestias illo, deserunt eius iusto commodi in!
                  </p>
                </div>
                <div className="save-money">
                  <div className="dollar">
                    <div className="dollar-img">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>SAVE 15% ON EVERY ORDER</p>
                  </div>

                  <div className="dollar2">
                    <div className="dollar-img2">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>EARLY ACCES TO NEW FLAVOURS</p>
                  </div>

                  <div className="dollar3">
                    <div className="dollar-img3">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>FREE SHIPING ALWAYS</p>
                  </div>

                  <div className="dollar4">
                    <div className="dollar-img4">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>SWAP,SKIP OR CANCLE ANYTIME</p>
                  </div>
                </div>
                <div className="save-btn">
                  <a href="#">
                    BUY NOW <i className="ri-arrow-right-fill"></i>
                  </a>
                </div>
              </div>
              <div className="img-bunch">
                <div className="img-bunch-con">
                  <div className="img-bunch-con-child">
                    <img src="Images/berrybunch.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="straw-hover">
            <div className="straw-hover-con">
              <div className="straw-save">
                <div className="straw-save-txt">
                  <h1>
                    ENJOY AND <span>SAVE 15%</span> BY BUYING{" "}
                    <span>ZOA ENERGY DRINK</span>
                  </h1>
                </div>
                <div className="straw-save-para">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Dignissimos aliquid recusandae et ipsa, aut harum nesciunt,
                    a nihil molestias illo, deserunt eius iusto commodi in!
                  </p>
                </div>
                <div className="straw-save-money">
                  <div className="straw-dollar">
                    <div className="straw-dollar-img">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>SAVE 15% ON EVERY ORDER</p>
                  </div>

                  <div className="straw-dollar2">
                    <div className="straw-dollar-img2">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>EARLY ACCES TO NEW FLAVOURS</p>
                  </div>

                  <div className="straw-dollar3">
                    <div className="straw-dollar-img3">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>FREE SHIPING ALWAYS</p>
                  </div>

                  <div className="straw-dollar4">
                    <div className="straw-dollar-img4">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>SWAP,SKIP OR CANCLE ANYTIME</p>
                  </div>
                </div>
                <div className="straw-save-btn">
                  <a href="#">
                    BUY NOW <i className="ri-arrow-right-fill"></i>
                  </a>
                </div>
              </div>
              <div className="straw-img-bunch">
                <div className="straw-img-bunch-con">
                  <div className="straw-img-bunch-con-child">
                    <img src="Images/strawberrybunch.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="pine-hover">
            <div className="pine-hover-con">
              <div className="pine-save">
                <div className="pine-save-txt">
                  <h1>
                    ENJOY AND <span>SAVE 15%</span> BY BUYING{" "}
                    <span>ZOA ENERGY DRINK</span>
                  </h1>
                </div>
                <div className="pine-save-para">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Dignissimos aliquid recusandae et ipsa, aut harum nesciunt,
                    a nihil molestias illo, deserunt eius iusto commodi in!
                  </p>
                </div>
                <div className="pine-save-money">
                  <div className="pine-dollar">
                    <div className="pine-dollar-img">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>SAVE 15% ON EVERY ORDER</p>
                  </div>

                  <div className="pine-dollar2">
                    <div className="pine-dollar-img2">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>EARLY ACCES TO NEW FLAVOURS</p>
                  </div>

                  <div className="pine-dollar3">
                    <div className="pine-dollar-img3">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>FREE SHIPING ALWAYS</p>
                  </div>

                  <div className="pine-dollar4">
                    <div className="pine-dollar-img4">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>SWAP,SKIP OR CANCLE ANYTIME</p>
                  </div>
                </div>
                <div className="pine-save-btn">
                  <a href="#">
                    BUY NOW <i className="ri-arrow-right-fill"></i>
                  </a>
                </div>
              </div>
              <div className="pine-img-bunch">
                <div className="pine-img-bunch-con">
                  <div className="pine-img-bunch-con-child">
                    <img src="Images/pineapplebunch.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grape-hover">
            <div className="grape-hover-con">
              <div className="grape-save">
                <div className="grape-save-txt">
                  <h1>
                    ENJOY AND <span>SAVE 15%</span> BY BUYING{" "}
                    <span>ZOA ENERGY DRINK</span>
                  </h1>
                </div>
                <div className="grape-save-para">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Dignissimos aliquid recusandae et ipsa, aut harum nesciunt,
                    a nihil molestias illo, deserunt eius iusto commodi in!
                  </p>
                </div>
                <div className="grape-save-money">
                  <div className="grape-dollar">
                    <div className="grape-dollar-img">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>SAVE 15% ON EVERY ORDER</p>
                  </div>

                  <div className="grape-dollar2">
                    <div className="grape-dollar-img2">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>EARLY ACCES TO NEW FLAVOURS</p>
                  </div>

                  <div className="grape-dollar3">
                    <div className="grape-dollar-img3">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>FREE SHIPING ALWAYS</p>
                  </div>

                  <div className="grape-dollar4">
                    <div className="grape-dollar-img4">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>SWAP,SKIP OR CANCLE ANYTIME</p>
                  </div>
                </div>
                <div className="grape-save-btn">
                  <a href="#">
                    BUY NOW <i className="ri-arrow-right-fill"></i>
                  </a>
                </div>
              </div>
              <div className="grape-img-bunch">
                <div className="grape-img-bunch-con">
                  <div className="grape-img-bunch-con-child">
                    <img src="Images/grapebunch.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="orange-hover">
            <div className="orange-hover-con">
              <div className="orange-save">
                <div className="orange-save-txt">
                  <h1>
                    ENJOY AND <span>SAVE 15%</span> BY BUYING{" "}
                    <span>ZOA ENERGY DRINK</span>
                  </h1>
                </div>
                <div className="orange-save-para">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Dignissimos aliquid recusandae et ipsa, aut harum nesciunt,
                    a nihil molestias illo, deserunt eius iusto commodi in!
                  </p>
                </div>
                <div className="orange-save-money">
                  <div className="orange-dollar">
                    <div className="orange-dollar-img">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>SAVE 15% ON EVERY ORDER</p>
                  </div>

                  <div className="orange-dollar2">
                    <div className="orange-dollar-img2">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>EARLY ACCES TO NEW FLAVOURS</p>
                  </div>

                  <div className="orange-dollar3">
                    <div className="orange-dollar-img3">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>FREE SHIPING ALWAYS</p>
                  </div>

                  <div className="orange-dollar4">
                    <div className="orange-dollar-img4">
                      <img src="Images/dollar.png" alt="" />
                    </div>
                    <p>SWAP,SKIP OR CANCLE ANYTIME</p>
                  </div>
                </div>
                <div className="orange-save-btn">
                  <a href="#">
                    BUY NOW <i className="ri-arrow-right-fill"></i>
                  </a>
                </div>
              </div>
              <div className="orange-img-bunch">
                <div className="orange-img-bunch-con">
                  <div className="orange-img-bunch-con-child">
                    <img src="Images/orangebunch.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

Page3.propTypes = {
  page3: PropTypes.object.isRequired, // Enforces page1 to be an object
};

export default Page3;
