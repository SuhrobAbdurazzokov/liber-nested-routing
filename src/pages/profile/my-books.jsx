import React from "react";
import book from "../../assets/my-book.svg";
import { StarIcon } from "../../assets/icons/star-icon";

const BookCard = () => {
    return (
        <div className="mt-6 flex items-start gap-6 p-5 bg-white rounded-[20px] shadow-md">
            <img
                src={book}
                alt="book"
                className="w-40 h-[220px] rounded-md object-cover"
            />

            <div className="flex flex-col justify-between w-full">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="font-bold text-[24px] mb-1">
                            Даниел КИЗ
                        </h2>
                        <p className="text-[#3f51b5] text-[14px] uppercase tracking-wide">
                            SIYOSAT, FANTASTIKA
                        </p>
                    </div>

                    <div className="flex items-start gap-2">
                        <div className="flex">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon
                                    key={i}
                                    className={`w-5 h-5 ${
                                        i < 4
                                            ? "text-yellow-500"
                                            : "text-gray-300"
                                    }`}
                                />
                            ))}
                        </div>

                        <div className="ml-2">
                            <span className="font-medium text-gray-700">
                                4.0
                            </span>
                            <p className="text-gray-500 text-sm">235 фикрлар</p>
                        </div>
                    </div>
                </div>

                <p className="text-gray-700 mt-4 leading-relaxed">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Facere laudantium similique sapiente repellendus obcaecati
                    provident odio temporibus voluptate ipsam dolores, a debitis
                    maxime velit rerum iure animi veritatis veniam ea.
                </p>
            </div>
        </div>
    );
};

export const MyBooks = () => {
    return (
        <div className="w-[966px]">
            <div className="flex items-center h-[102px] border-b border-gray-200">
                <h2 className="pr-20 font-bold text-[30px]">Китобларим</h2>
                <h3 className="pr-[27px] cursor-pointer hover:text-[#3f51b5] transition-colors">
                    Аудиокитоб
                </h3>
                <h3 className="pr-[27px] cursor-pointer hover:text-[#3f51b5] transition-colors">
                    Электрон китоб
                </h3>
                <h3 className="cursor-pointer hover:text-[#3f51b5] transition-colors">
                    Босма китоб
                </h3>
            </div>

            <BookCard />
        </div>
    );
};
