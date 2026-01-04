import React, { Component, useState } from "react";
import clsx from "clsx"

const Button = (props) => {
    const { style, UpdateData, index } = props
    const KeyOn = (UpdateData, index) => {
        UpdateData(prev => prev.map((dat, num) => num == index ? { isActive: !dat.isActive } : dat))
    }
    return (
        <>
            <button className={`${style}`} onClick={() => KeyOn(UpdateData, index)}>Click Me</button>
        </>
    )
}

const Fifth = () => {
    const [data, UpdateData] = useState(() =>
        [
            { isActive: false },
            { isActive: false },
            { isActive: false }
        ]
    )
    return (
        <>
            <main className="p-[30px] flex flex-col gap-[10px] justify-center items-center ">
                <section className="p-[20px] border-2 w-fit border-green-300 bg-yellow-100">
                    {data[0].isActive && <p className="text-4xl text-center mb-[10px]">😊</p>}
                    <Button
                        style={"border-yellow-400 border-2 p-[20px] rounded-md bg-green-300 text-white cursor-pointer font-bold"}
                        UpdateData={UpdateData} index={0}
                    />
                </section>
                <section className="p-[20px] border-2 w-fit border-green-300 bg-gray-100">
                    <Button
                        style={`border-yellow-400 border-2 p-[20px] rounded-md text-white cursor-pointer font-bold ${data[1].isActive ? "bg-red-400" : " bg-blue-300"}`}
                        UpdateData={UpdateData} index={1}
                    />
                </section>
            </main>
        </>
    )
}

export { Fifth }