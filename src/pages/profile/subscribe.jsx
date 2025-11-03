import React, { useState } from "react";
import subscribe from "../../assets/subscribe-img.svg";

export const Subscribe = () => {
    const [duration, setDuration] = useState("30 кун");
    const [category, setCategory] = useState("Фантастика");

    return (
        <div className="max-w-[1000px] mx-auto py-10">
            <div className="w-[966px] h-[175px] bg-amber-700 rounded-2xl flex items-center justify-between px-10 mx-auto">
                <h2 className="text-[26px] font-bold text-white">
                    Ўзингиз севган бўлимга обуна бўлинг
                </h2>
                <img src={subscribe} alt="subscribe" className="h-[130px]" />
            </div>

            <div className="mt-10 bg-white shadow-md rounded-xl p-10 flex justify-between">
                <div className="space-y-6">
                    <h3 className="text-[22px] font-bold text-[#1a1a1a]">
                        Обуна
                    </h3>

                    <div>
                        <label className="block text-[#555] text-[14px] mb-2">
                            Обуна давом этиш вақти
                        </label>
                        <select
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            className="border border-gray-300 rounded-md py-2 px-3 w-[250px] text-[14px] text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        >
                            <option>15 кун</option>
                            <option>30 кун</option>
                            <option>60 кун</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-[#555] text-[14px] mb-2">
                            Бўлимни танланг
                        </label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="border border-gray-300 rounded-md py-2 px-3 w-[250px] text-[14px] text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        >
                            <option>Фантастика</option>
                            <option>Тарихий</option>
                            <option>Детектив</option>
                        </select>
                    </div>

                    <h4 className="text-[16px] font-semibold text-[#1a1a1a]">
                        Обуна {duration} давом этади
                    </h4>
                </div>

                <div className="w-[320px] bg-[#f7f7f7] rounded-md p-5 space-y-4">
                    <div className="flex justify-between text-[14px] text-gray-700">
                        <span>Бошланиш вақти</span>
                        <span className="font-semibold">12/09/2021</span>
                    </div>
                    <div className="flex justify-between text-[14px] text-gray-700">
                        <span>Якунланиш вақти</span>
                        <span className="font-semibold">12/10/2021</span>
                    </div>
                    <div className="flex justify-between text-[14px] text-gray-700">
                        <span>Обуна нархи</span>
                        <span className="text-blue-600 font-semibold">
                            12 000 сўм
                        </span>
                    </div>

                    <button className="w-full bg-[#3f51b5] text-white rounded-md py-2 mt-4 hover:bg-[#32429b] transition-all">
                        Обуна бўлиш
                    </button>
                </div>
            </div>
        </div>
    );
};
