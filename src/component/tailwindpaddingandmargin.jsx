import React, { Component, useState } from "react";

const Second = () => {
    return (
        <>
            <h1>This margin</h1>
            <button className="rounded-lg px-10 py-5 text-3xl text-red-600  border-2 border-green-600 m-4 bg-yellow-200">
                Hello Click me!!
            </button>
            <button className="bg-red-200 px-20 py-8 text-white rounded-md mr-5 text-4xl hover:text-2xl">Second</button>
            <button className="bg-red-600 px-20 py-4 text-purple-600 rounded-full mr-5 text-2xl">Third</button>
            <button className="bg-blue-200 p-10 text-green-600 rounded-lg ml-5 text-2xl hover:bg-blue-500 hover:text-white cursor-pointer">Third</button>
        </>
    )
}

export { Second }