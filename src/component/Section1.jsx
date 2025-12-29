
const Section1 = () => {
  return (
    <div className="w-[92vw] h-[90vh] flex flex-col justify-between items-center mx-auto px-8 pt-16 bg-cover bg-center text-center bg-[url('https://i.pinimg.com/1200x/58/61/86/586186cdd234067174e63c8d10c4587b.jpg')] rounded-3xl relative border border-black">
      <center className="flex flex-col justify-center items-center gap-4">
        <h1 className="text-5xl font-bold">Unleash Your Inner Champion Today.<br />All In One Place.</h1>
        <h4 className="text-xl my-4">Join the ultimate tennis experience - where passion meets performance,<br />and every swing brings you closer to victory.</h4>
        <button className="px-4 py-2 bg-black text-white font-semibold rounded-3xl">Start Your Journey</button>
      </center>
      <div className=" w-full flex flex-row justify-between absolute bottom-2 px-8 text-left text-sm font-bold ">
        <div>Train with real professionals.<br />Get the real results.</div>
        <ul className="flex flex-row items-center gap-4 text-base">
          <li className="border border-black rounded-2xl px-2">instagram</li>
          <li className="border border-black rounded-2xl px-2">facebook</li>
          <li className="border border-black rounded-2xl px-2">twitter</li>
          <li className="border border-black rounded-2xl px-2">linkedin</li>
        </ul>
      </div>
    </div>
  )
}

export default Section1