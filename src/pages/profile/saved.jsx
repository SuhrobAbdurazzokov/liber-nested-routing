import React from "react";
import Book from "../../assets/saved-book.svg";
import { StarIcon } from "../../assets/icons/star-icon";

export const Saved = () => {
    return (
        <div className="w-[966px] min-h-[463px] p-8">
            <h2 className="font-bold text-[30px] mb-10">Сақланганлар</h2>

            <div className="grid grid-cols-2 gap-8">
                <div className="flex items-center gap-6 p-4 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                    <img
                        src={Book}
                        alt="Saved book"
                        className="w-[120px] h-40 object-cover rounded-xl"
                    />
                    <div>
                        <h3 className="font-semibold text-[20px] leading-tight mb-2">
                            Элжернга аталган гуллар
                        </h3>
                        <p className="text-[#3f51b5] text-[14px]">
                            SIYOSAT, FANTASTIKA
                        </p>
                        <div className="flex gap-5 items-center">
                            <StarIcon className="w-5 h-5 text-yellow-500" />
                            <p className="text-yellow-600 font-medium">4.7</p>
                            <p className="text-[#aaa] font-medium">
                                244 фиклар
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-6 p-4 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                    <img
                        src={Book}
                        alt="Saved book"
                        className="w-[120px] h-40 object-cover rounded-xl"
                    />
                    <div>
                        <h3 className="font-semibold text-[20px] leading-tight mb-2">
                            Элжернга аталган гуллар
                        </h3>
                        <p className="text-[#3f51b5] text-[14px]">
                            SIYOSAT, FANTASTIKA
                        </p>
                        <div className="flex gap-5 items-center">
                            <StarIcon className="w-5 h-5 text-yellow-500" />
                            <p className="text-yellow-600 font-medium">4.7</p>
                            <p className="text-[#aaa] font-medium">
                                244 фиклар
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
