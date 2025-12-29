import Nav from "./component/Nav";
import Section1 from "./component/Section1";
import Section2 from "./component/Section2";
import Section3 from "./component/Section3";


const App = () => {
  return (
    <div className="w-full h-full flex flex-col bg-gray-200 text-black">
      <Nav/>
      <Section1/>
      <Section2/>
      <Section3/>
      
    </div>
  )
}

export default App