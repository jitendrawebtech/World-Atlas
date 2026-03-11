import img1 from "/img1.png";
import Card1 from "../components/ui/Card1";
import Button from "../components/ui/Button";


const Home = () => {
  return (
    <>
      <section>
        <div className="container">
          <div className="grid grid-cols-2 items-center gap-x-4 py-16">
            <div className="contBox lg:max-w-sm">
              <h1 className="text-3xl font-bold mb-6" >Explore the world, One country at a time</h1>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, in elit. Deserunt, in?</p>
              <Button goto="about" text="Start Exploring" />
            </div>
            <div className="imgBox">
              <img src={img1} alt="img1" className="w-80 ml-auto" />
            </div>
          </div>
        </div>
      </section>
      <section className="pb-16">
        <div className="container">
          <h2 className="text-center mb-8 text-2xl font-bold lg:w-md mx-auto">Here is the interesting facts, We are proud of</h2>
          <Card1 />
        </div>
      </section>
    </>
  )
}

export default Home
