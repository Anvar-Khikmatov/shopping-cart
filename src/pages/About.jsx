import { Link } from "react-router-dom"
import WhySection from '../components/WhySection.jsx'
import { aboutWhyContent } from '../contentData.jsx'
import sg_banner from "../assets/glass_banner.webp"


function About() {


  return (
    <div>

      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 grid gap-10 lg:grid-cols-2 items-center">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-medium tracking-widest uppercase text-amber-600">
              Our story
            </span>
            <h1 className="text-4xl lg:text-6xl font-bold font-(family-name:--font-heading) leading-tight">About Velora</h1>
            <p className="text-base lg:text-lg text-neutral-600 max-w-md">
              Velora is an eyewear store built on one idea. Good sunglasses should look sharp, feel light, and cost a fair price.
            </p>
          </div>
          <img src={sg_banner} alt="Sunglasses on shelves" className="w-full max-w-140 rounded-2xl shadow-lg" />
        </div>
      </section>

      <section className="max-w-6xl mx-auto pb-8 lg:pb-16 px-6">
        <h2 className="text-3xl lg:text-5xl font-bold font-(family-name:--font-heading) leading-tight">
          Designed to elevate everyday moments.
        </h2>

        <div className="text-base lg:text-lg text-neutral-600 grid lg:grid-cols-2 gap-8 lg:gap-12 py-6">
          <p>Velora started with a simple problem. Good sunglasses cost too much, and cheap pairs feel flimsy. We wanted frames in the middle. Clean shapes, low weight, and a price you do not think twice about.</p>
          <p>We pick each frame with three tests. The shape suits many faces. The weight stays comfortable after hours of wear. The style holds up for years. A frame failing one test stays off the shelf.</p>
        </div>
      </section>

      <WhySection whySectionContent={aboutWhyContent} />

    </div>
  )
}

export default About