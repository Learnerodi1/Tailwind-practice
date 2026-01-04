import React, { Component, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUser, faSearch } from "@fortawesome/free-solid-svg-icons"

const BodyInside = () => {
    return (
        <>
            <section>
                <header className="flex p-3 bg-red-500 text-white justify-between">
                    <nav className="flex gap-[20px] font-bold">
                        <span>Home</span>
                        <span>About</span>
                    </nav>
                    <div>
                        <FontAwesomeIcon icon={faUser} />
                        <span className="ml-4">User</span>
                    </div>
                </header>
                <main className="h-94 flex flex-col justify-center items-center">
                    <h1 className="text-6xl text-red-400">Google</h1>
                    <div className="border-2 w-94 mt-4 p-2 rounded-full bg-yellow-300 text-white border-green-400">
                        <FontAwesomeIcon icon={faSearch} />
                    </div>
                    <div className="flex gap-2 p-3">
                        <button className="bg-blue-200 rounded-full px-6 py-2 cursor-pointer">CurrentValue</button>
                        <button className="bg-pink-200 rounded-full px-6 py-2 cursor-pointer">PrevValue</button>
                    </div>
                </main>
                <footer className="bg-orange-200 text-center font-bold text-1xl p-2">
                    Designed solely by DeLearner
                </footer>
            </section>
        </>
    )
}

export { BodyInside }