import React, { Component, useState } from "react";
const Circle = (props) => {
    const { styleExtra } = props
    const styles = {
        borderRadius: "50%"
    }
    return (
        <div className={`h-[30px] w-[30px]  bg-yellow-500 ${styleExtra} h-70`} style={styles}> </div>
    )
}
const Third = () => {
    return (
        // Omo here i used flex to make a simple dice.
        // Keywords like... flex, flex-col, justify-<content>, items-<content>, self-<position>, h-[value in px or anyone]
        <>
            {/* Three */}
            <div className="bg-red-500 h-[120px] w-[120px] rounded-md flex flex-col justify-evenly p-[10px] m-5">
                <Circle styleExtra="" />
                <Circle styleExtra="self-center" />
                <Circle styleExtra="self-end" />
            </div>
            {/* Five */}
            <div className="bg-red-500 h-[120px] w-[120px] rounded-md flex flex-col justify-evenly p-[10px] m-5">
                <div className="flex justify-between">
                    <Circle styleExtra="" />
                    <Circle styleExtra="" />
                </div>
                <Circle styleExtra="self-center" />
                <div className="flex justify-between">
                    <Circle styleExtra="" />
                    <Circle styleExtra="" />
                </div>
            </div>
            {/* SIX */}
            <div className="bg-red-500 h-[120px] w-[120px] rounded-md flex flex-col justify-around p-[10px] m-5">
                <div className="flex justify-between">
                    <Circle styleExtra="" />
                    <Circle styleExtra="" />
                </div>
                <div className="flex justify-between">
                    <Circle styleExtra="" />
                    <Circle styleExtra="" />
                </div>
                <div className="flex justify-between">
                    <Circle styleExtra="" />
                    <Circle styleExtra="" />
                </div>
            </div>
            {/* Four */}
            <div className="bg-red-500 h-[120px] w-[120px] rounded-md flex flex-col justify-between p-[10px] m-5">
                <div className="flex justify-between">
                    <Circle styleExtra="" />
                    <Circle styleExtra="" />
                </div>
                <div className="flex justify-between">
                    <Circle styleExtra="" />
                    <Circle styleExtra="" />
                </div>
            </div>


        </>
    )
}

export { Third }