import React, { useEffect, useState } from 'react'
import "remixicon/fonts/remixicon.css";
import "animate.css";
import { data } from './data/data';

const App = () => {

  const [optionValue, setOptionValue] = useState("male")
  const [url, setUrl] = useState(null)

  const generate = () => {
    const obj = (data.find((item) => item.value === optionValue))
    const imgUrl = obj.url;
    const random = Math.floor(Math.random() * 99 +1);
    if (optionValue === "male" || optionValue === "female") {
      const menUrl = `${imgUrl}/${random}.jpg`
      setUrl(menUrl)
    } else {
      setUrl(`${imgUrl}${random}`) 
    }
  }

  const optionChange = (e) => {
    setOptionValue(e.target.value)
  }

  useEffect(() => {
    generate()
  },[optionValue])

  const download = (url) => {
    const a = document.createElement("a")
    a.href = url
    a.download = `${Date.now()}.jpg`
    a.click()
    a.remove
  }
  const copy = (url) => {
    navigator.clipboard.writeText(url)
  }

  return (
    <div className="animate__animated animate__fadeIn overflow-hidden min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center text-white">
      <div className="animate__animated animate__slideInUp animate__faster w-full max-w-md rounded-2xl shadow-xl backdrop:-blur-xl border border-slate-700 p-10 flex flex-col items-center gap-6">
        <img
          src={url || "/avatar.svg"}
          className="w-32 h-32 rounded-full border-4 border-slate-700 object-cover shadow-lg"
        />

        <div className="text-center">
          <h1 className="text-2xl font-semibold">Avatar Generator</h1>
          <p className="text-slate-300 font-bold tracking-wide">
            Generate unlimited avatars for your website{" "}
          </p>
        </div>

        <div className="w-full space-y-4">
          <select onChange={optionChange} value={optionValue} className="bg-slate-900 opacity-60 w-full p-3 rounded-xl">
            {data.map((item, i) => (
              <option value={item.value} key={i}>{item.label}</option>
            ))}
          </select>

          <div className="bg-slate-900/60 w-full p-3 rounded-xl">
            {url}
          </div>
        </div>
        <div className="flex w-full gap-4 ">
          <button onClick={generate} className="flex-1 bg-linear-to-r from-rose-500 to-orange-600 font-medium rounded-lg py-2 hover:scale-105 transition-transform">
            <i className="ri-arrow-right-up-line mr-1" />
            Change
          </button>
          <button onClick={()=>download(url)} className="flex-1 bg-linear-to-r from-green-500 to-cyan-600 font-medium rounded-lg py-2 hover:scale-105 transition-transform">
            <i className="ri-download-line mr-1" />
            Download
          </button>
          <button onClick={()=>copy(url)} className="flex-1 bg-linear-to-r from-orange-500 to-amber-600 font-medium rounded-lg py-2 hover:scale-105 transition-transform">
            <i className="ri-file-copy-line mr-1" />
            Copy
          </button>
        </div>
      </div>
    </div>
  );
}

export default App