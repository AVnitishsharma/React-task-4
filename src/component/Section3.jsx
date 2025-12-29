
const Section4 = () => {
  return (
    <div className="flex flex-row justify-between items-center gap-8 mx-12">
      <div className="h-[60vh] w-[40vw] rounded-3xl flex flex-col justify-between items-start p-8">
        <button className="px-2 py-1 border border-black font-semibold rounded-3xl">Services</button>
        <h1 className="text-3xl font-semibold">Explore our full range of coaching, training, and tennis experiences. From first serve to match point - we've got the right program for you.</h1>
        <button className="px-4 py-2 bg-black text-white font-semibold rounded-3xl">Explore More</button>
      </div>
      <div className="bg-[url('https://i.pinimg.com/736x/9e/32/78/9e3278c9988e3487dbfaf09a0f2438ee.jpg')] bg-cover bg-center h-[60vh] w-[40vw] rounded-3xl"></div>
      <div className="bg-[url('https://i.pinimg.com/736x/e3/c8/9d/e3c89d726fb1609006e7fca2e5537880.jpg')] bg-cover bg-center h-[60vh] w-[40vw] rounded-3xl"></div>
    </div>
  )
}

export default Section4