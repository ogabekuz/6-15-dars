import React from "react";
import { Login } from "../components/login";
import { Register } from "../components/register";

export const Auth = () => {
    const [toggle, setToggle] = React.useState(false);
    return (
        <div className="h-screen flex justify-center items-center bg-blue-700">
            <div className="bg-emerald-500 h-[380px] w-[400px] p-10">
                <div className="flex justify-between mb-10">
                    {toggle ? <h1 className="text-9xl">Login</h1> : <h1 className="text-2xl">Register</h1>}
                    <div className="flex gap-2">
                        <button
                            className="p-2 bg-indigo-500 cursor-pointer"
                            onClick={() => setToggle(false)}
                        >
                            register
                        </button>
                        <button
                            className="p-2 bg-indigo-500 cursor-pointer"
                            onClick={() => setToggle(true)}
                        >
                            logging in
                        </button>
                    </div>
                </div>
                {toggle ? <Login /> : <Register />}
            </div>
        </div>
    );
};
