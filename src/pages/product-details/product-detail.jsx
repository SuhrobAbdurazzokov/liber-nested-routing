import { useParams } from "react-router-dom";
import products from "../../data/product";
import { ListenIcon } from "../../assets/icons/listen";
import { BookIcon } from "../../assets/icons/book-icon";
import { StarIcon } from "../../assets/icons/star-icon";
import { HalfStarIcon } from "../../assets/icons/half-star";
import { MessageIcone } from "../../assets/icons/message-icon";

export const ProductDetails = () => {
    const { id } = useParams();
    const product = products.find((item) => item.id === Number(id));

    if (!product) return <h2>Book Not Found</h2>;

    return (
        <div className="max-w-[1200px] mx-auto py-6 px-4">
            <div className="flex items-center gap-1 text-[14px]">
                <h4 className="text-[#3f51b5] cursor-pointer">Бош сахифа /</h4>
                <h4 className="text-[#9a9a9a]">Китоблар</h4>
            </div>

            <section className="flex flex-col md:flex-row gap-10 mt-6">
                <div className="md:w-[300px] w-full">
                    <img
                        src={product.img}
                        alt={product.title}
                        className="w-full rounded-lg shadow-md"
                    />
                </div>

                <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 md:gap-3">
                        <h2 className="text-[26px] font-bold">
                            {product.title}
                        </h2>

                        <div className="flex items-center gap-2 ml-1">
                            <ListenIcon />
                            <BookIcon />
                        </div>

                        <h5 className="text-[#3f51b5] font-semibold uppercase ml-2 text-[14px]">
                            {product.sub_title}
                        </h5>
                    </div>

                    <div className="flex items-center gap-1 mt-3">
                        <StarIcon />
                        <StarIcon />
                        <StarIcon />
                        <StarIcon />
                        <HalfStarIcon />
                        <h4 className="pl-3 font-semibold text-[18px]">4.0</h4>
                        <MessageIcone />
                        <p className="pl-2 text-gray-500 text-[14px]">
                            235 Фикрлар
                        </p>
                    </div>

                    <p className="mt-4 text-gray-600 leading-relaxed text-[15px]">
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit. Sed do eiusmod tempor incididunt ut labore et
                        dolore magna aliqua. Ut enim ad minim veniam, quis
                        nostrud exercitation ullamco laboris nisi ut aliquip ex
                        ea commodo consequat. Duis aute irure dolor in
                        reprehenderit in voluptate velit esse cillum dolore eu
                        fugiat nulla pariatur.
                    </p>

                    <div className="flex flex-wrap gap-10 md:gap-16 mt-6">
                        <div>
                            <h5 className="text-gray-500 text-[14px]">
                                Муаллиф
                            </h5>
                            <h4 className="font-semibold text-[17px]">
                                {product.author}
                            </h4>
                        </div>
                        <div>
                            <h5 className="text-gray-500 text-[14px]">
                                Нашриёт
                            </h5>
                            <h4 className="font-semibold text-[17px]">
                                Wepress Inc.
                            </h4>
                        </div>
                        <div>
                            <h5 className="text-gray-500 text-[14px]">Йил</h5>
                            <h4 className="font-semibold text-[17px]">
                                {product.published_year}
                            </h4>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3 md:gap-4 mt-8">
                        <button className="px-6 py-2 bg-[#3f51b5] text-white rounded-lg shadow hover:bg-[#3243a0] transition text-[15px]">
                            Сотиб олиш – 65 000 сўм
                        </button>
                        <button className="px-6 py-2 border rounded-lg hover:bg-gray-100 transition text-[15px]">
                            Аудио тинглаш – 55 000 сўм
                        </button>
                        <button className="px-6 py-2 border rounded-lg hover:bg-gray-100 transition text-[15px]">
                            Онлайн ўқиш – 45 000 сўм
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};
