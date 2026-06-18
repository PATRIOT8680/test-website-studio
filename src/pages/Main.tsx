import './assets/styles/compiled-css/Main.css'

import Welcome from "../components/Main/Welcome.tsx";
import Statistics from "../components/Main/Statistics.tsx";
import Stack from "../components/Main/Stack.tsx";
import Answers from "../components/Main/Answers.tsx";
import SocialMedia from "../components/Main/SocialMedia.tsx";
import UsefulInfo from "../components/Main/UsefulInfo.tsx";
import Footer from "../components/Main/Footer.tsx";

const Main = () => {
  return(
    <>
      <div className="main">
        <div className="hero-flex">
          <Welcome />
          <Statistics />
          <Stack />
          <Answers />
          <div className="row-main">
            <SocialMedia />
            <UsefulInfo />
          </div>
          <Footer />
        </div>
      </div>
    </>
  )
}
export default Main