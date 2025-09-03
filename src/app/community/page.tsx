"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export default function CommunityPage() {
    return (
        <div className="flex w-full min-h-screen justify-center items-center bg-gray-200 p-4">
            <div className="grid grid-cols-2 grid-rows-2 shadow-2xl">

                <div className="bg-white p-10 w-128 h-128 rounded-tl-2xl flex flex-col justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-800">讨论区</h3>
                    <p className="text-gray-500 text-sm"></p>
                    <Button>
                        <Link href="/community/forum" className="font-serif font-bold">
                        论坛
                        </Link>
                    </Button>
                </div>

                <div className="bg-white p-10 w-128 h-128 rounded-tr-2xl flex flex-col justify-between">
                    <h3 className="text-xl font-bold text-gray-800">模块二</h3>
                    <p className="text-gray-500 text-sm">右上角的内容区域</p>
                </div>

                <div className="bg-white p-10 w-128 h-128 rounded-bl-2xl flex flex-col justify-between">
                    <h3 className="text-xl font-bold text-gray-800">模块三</h3>
                    <p className="text-gray-500 text-sm">左下角的内容区域</p>
                </div>

                <div className="bg-white p-10 w-128 h-128  rounded-br-2xl flex flex-col justify-between">
                    <h3 className="text-xl font-bold text-gray-800">模块四</h3>
                    <p className="text-gray-500 text-sm">右下角的内容区域</p>
                </div>
            </div>
        </div>
    );
}