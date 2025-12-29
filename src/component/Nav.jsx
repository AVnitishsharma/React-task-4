
const Nav = () => {
  return (
    <div className="flex flex-row justify-between items-center px-16 py-4 text-base ">
      <h1 className="font-semibold text-3xl">Horizone Court</h1>
      <ul className="flex flex-row gap-8 font-normal">
        <li className="hover:border-2 rounded-2xl px-2">About Us</li>
        <li className="hover:border-2 rounded-2xl px-2">Services</li>
        <li className="hover:border-2 rounded-2xl px-2">Portfolio</li>
        <li className="hover:border-2 rounded-2xl px-2">Blog</li>
        <li className="hover:border-2 rounded-2xl px-2">Contact</li>
      </ul>
      <button className="px-4 py-2 bg-black text-white font-semibold rounded-2xl">Get Started</button>
    </div>
  )
}

export default Nav