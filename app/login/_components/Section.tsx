"use client"
import { Fragment } from "react";
import LoginScreen from "./Section-Components/LoginScreen";

export default function Section() {
    return (
        <Fragment>
            <div className="section-container">
                {/* Login Modal HRIS */}
                <div className="flex flex-col items-center justify-center h-screen w-full rounded-md ">
                    <LoginScreen />
                </div>
            </div>
        </Fragment>
    );
}