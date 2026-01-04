import React, { Component, useState } from "react";

const Fourth = () => {
    return (
        <>
            <main className="flex flex-col justify-center items-center gap-[20px]">
                <section className="h-fit w-[500px] ">
                    <div className="p-[10px] py-[30px] rounded-t-[10px] bg-cyan-600 text-white">One the productive thing I have done in this life is to code and write code. It is enjoyable and very educating</div>
                    <div className="text-center font-bold bg-gray-200 p-[20px] rounded-b-[10px]">
                        <h1 className="font-bold text-cyan-700">Learner</h1>
                        <p>This who I am </p>
                    </div>
                </section>
                <section className="h-fit w-[500px] flex ">
                    <div className="text-center w-[40%] font-bold border-blue-600 boder-2 bg-blue-600 text-gray-300 flex flex-col justify-center items-center p-[20px] rounded-l-[10px]">
                        <h2 className="font-bold text-2xl t text-white">Learner</h2>
                        <p>This who I am </p>
                    </div>
                    <div className="p-[10px] w-[60%] py-[30px] rounded-r-full bg-white text-blue-400 border-gray-700 border-2">One the productive thing I have done in this life is to code and write code. It is enjoyable and very educating</div>
                </section>
                <section className="h-fit w-[500px] flex flex-col ">
                    <div className="p-[10px] py-[30px] rounded-lg rounded-bl-none bg-pink-600 text-white ">One the productive thing I have done in this life is to code and write code. It is enjoyable and very educating</div>
                    <div className="text-center w-[30%] font-bold bg-pink-200 text-gray-200 flex flex-col justify-center items-center p-[20px] rounded-b-[6px] border-x-3 border-b-3  border-b-pink-600 border-x-pink-500">
                        <h2 className="font-bold text-2xl t text-white">Learner</h2>
                        <p>This who I am </p>
                    </div>
                </section>
            </main>
        </>
    )
}

export { Fourth }