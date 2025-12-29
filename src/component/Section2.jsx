
const Section2 = () => {
  return (
    <div className="m-12 flex flex-col gap-8">
      <div className="flex flex-row justify-between items-center">
        <button className="px-2 py-1 border border-black font-semibold rounded-3xl">About Horizon</button>
        <p className="text-left font-normal text-xl">At Horizon, we don't just play tennis - we live it. Since 2021, <br />our club has been a home for players of all levels, <br />from eager beginners to seasoned pros.</p>
      </div>
      <div className="flex flex-row justify-between items-center gap-8">
        <div className="bg-[url('https://i.pinimg.com/1200x/d4/57/bc/d457bc5b00bbef2df13bec97d599379c.jpg')] bg-cover bg-center h-[60vh] w-[40vw] rounded-3xl"></div>
        <div className="bg-[url('https://i.pinimg.com/1200x/9a/8e/8a/9a8e8a230eca5991d9603218ca87637e.jpg')] bg-cover bg-center h-[60vh] w-[40vw] rounded-3xl"></div>
        <div className="bg-[url('https://i.pinimg.com/1200x/e0/ce/f6/e0cef69a49c116f6ffec667ca4837b2a.jpg')] bg-cover bg-center h-[60vh] w-[40vw] rounded-3xl"></div>
      </div>
      <h1 className="text-2xl font-normal text-center">A few more facts about as in numbers</h1>
      <div className="w-full flex flex-row justify-around items-center text-center text-3xl font-semibold">
        <div>
          <h1>1200+</h1>
          <p className="text-base font-normal">Active Members</p>
        </div>
        <div>
          <h1>89%</h1>
          <p className="text-base font-normal">Member Retention Rate</p>
        </div>
        <div>
          <h1>15+</h1>
          <p className="text-base font-normal">Professional Coaches</p>
        </div>
        <div>
          <h1>20</h1>
          <p className="text-base font-normal">Years of Experience</p>
        </div>
      </div>
    </div>
  )
}

export default Section2