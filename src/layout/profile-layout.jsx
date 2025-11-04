import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import profilImage from "../assets/person-img.png";
import subscribe from "../assets/icons/subscribe.svg";
import xisob from "../assets/icons/xisob.svg";
import bookIcon from "../assets/icons/book-icon.svg";
import saved from "../assets/icons/saved.svg";
import settings from "../assets/icons/settings.svg";

export const ProfileLayout = () => {
    return (
        <div className="max-w-[1440px] mx-auto px-[75px]">
            <div className="flex items-center text-[14px] pb-[52px]">
                <h4 className="text-[#3f51b5] cursor-pointer hover:underline">
                    Бош сахифа /
                </h4>
                <h4 className="text-[#9a9a9a] ml-1">Китоблар</h4>
            </div>

            <div className="max-w-[1290px] mx-auto flex items-center gap-6 bg-[#f9f9f9] rounded-2xl p-6 shadow-md">
                <img
                    src={profilImage}
                    alt="Profil rasmi"
                    className="w-[140px] h-[140px] object-cover rounded-full"
                />

                <div className="flex flex-col justify-center text-gray-800">
                    <h1 className="text-[24px] font-bold mb-1">
                        Суғдиёна Икромова
                    </h1>
                    <p className="text-[16px] font-medium text-gray-700 mb-1">
                        +998 90 253 77 53
                    </p>
                    <p className="text-[16px] font-medium text-gray-500">
                        ID: 0001 | Баланс:{" "}
                        <span className="font-semibold">45 000 сўм</span>
                    </p>
                </div>
            </div>

            <div className="mt-[84px] flex gap-10">
                <div className="w-[288px] bg-white rounded-2xl shadow-md border border-gray-100 py-6">
                    <ul className="flex flex-col gap-5">
                        <li>
                            <NavLink
                                to="subscribe"
                                className={({ isActive }) =>
                                    `flex items-center gap-4 pl-6 transition ${
                                        isActive
                                            ? "text-[#3f51b5] font-semibold"
                                            : "text-gray-700 hover:text-[#3f51b5]"
                                    }`
                                }
                            >
                                <img
                                    src={subscribe}
                                    alt="Обуна бўлиш"
                                    className="w-6 h-6"
                                />
                                <p className="text-[16px] font-medium">
                                    Обуна бўлиш
                                </p>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="xisob"
                                className={({ isActive }) =>
                                    `flex items-center gap-4 pl-6 transition ${
                                        isActive
                                            ? "text-[#3f51b5] font-semibold"
                                            : "text-gray-700 hover:text-[#3f51b5]"
                                    }`
                                }
                            >
                                <img
                                    src={xisob}
                                    alt="Э-Хисоб"
                                    className="w-6 h-6"
                                />
                                <p className="text-[16px] font-medium">
                                    Э-Хисоб
                                </p>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="books"
                                className={({ isActive }) =>
                                    `flex items-center gap-4 pl-6 transition ${
                                        isActive
                                            ? "text-[#3f51b5] font-semibold"
                                            : "text-gray-700 hover:text-[#3f51b5]"
                                    }`
                                }
                            >
                                <img
                                    src={bookIcon}
                                    alt="Китобларим"
                                    className="w-6 h-6"
                                />
                                <p className="text-[16px] font-medium">
                                    Китобларим
                                </p>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="saved"
                                className={({ isActive }) =>
                                    `flex items-center gap-4 pl-6 transition ${
                                        isActive
                                            ? "text-[#3f51b5] font-semibold"
                                            : "text-gray-700 hover:text-[#3f51b5]"
                                    }`
                                }
                            >
                                <img
                                    src={saved}
                                    alt="Сақланганлар"
                                    className="w-6 h-6"
                                />
                                <p className="text-[16px] font-medium">
                                    Сақланганлар
                                </p>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="settings"
                                className={({ isActive }) =>
                                    `flex items-center gap-4 pl-6 transition ${
                                        isActive
                                            ? "text-[#3f51b5] font-semibold"
                                            : "text-gray-700 hover:text-[#3f51b5]"
                                    }`
                                }
                            >
                                <img
                                    src={settings}
                                    alt="Созламалар"
                                    className="w-6 h-6"
                                />
                                <p className="text-[16px] font-medium">
                                    Созламалар
                                </p>
                            </NavLink>
                        </li>
                    </ul>
                </div>

                <div className="flex-1 bg-[#f9f9f9] rounded-2xl shadow-md p-6">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};
