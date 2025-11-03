import React from "react";
import { Link } from "react-router-dom";

export const AudioCard = ({ id, img, title, sub_title, icon }) => {
    return (
        <Link to={`/product/${id}`}>
            <div className="w-[200px] bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1">
                <div className="w-full h-[260px] overflow-hidden rounded-t-2xl">
                    <img
                        src={img}
                        alt={title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                </div>

                <div className="p-3">
                    <h3 className="text-[18px] font-semibold text-gray-800 leading-tight truncate">
                        {title}
                    </h3>
                    <p className="text-[12px] uppercase text-[#3f51b5] font-medium mt-1">
                        {sub_title}
                    </p>

                    <div className="flex items-center gap-2 mt-3">
                        <img
                            src={icon}
                            alt="audio icon"
                            className="w-4 h-4 opacity-80"
                        />
                        <span className="text-[13px] text-gray-600">
                            Аудио китоб
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};
