import book from "../../assets/my-book.svg";
import { StarIcon } from "../../assets/icons/star-icon";

const BookCard = ({
    image,
    author,
    category,
    rating,
    reviews,
    description,
}) => {
    const stars = 5;
    return (
        <div className="mt-6 flex items-start gap-6 p-5 bg-white rounded-[20px] shadow-md">
            <img
                src={image}
                alt="book"
                className="w-40 h-[220px] rounded-md object-cover"
            />

            <div className="flex flex-col justify-between w-full">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="font-bold text-[24px] mb-1">{author}</h2>
                        <p className="text-[#3f51b5] text-[14px] uppercase tracking-wide">
                            {category}
                        </p>
                    </div>

                    <div className="flex items-start gap-2">
                        <div className="flex">
                            {[...Array(stars)].map((_, i) => (
                                <StarIcon
                                    key={i}
                                    className={`w-5 h-5 ${
                                        i < rating
                                            ? "text-yellow-500"
                                            : "text-gray-300"
                                    }`}
                                />
                            ))}
                        </div>
                        <div className="ml-2">
                            <span className="font-medium text-gray-700">
                                {rating.toFixed(1)}
                            </span>
                            <p className="text-gray-500 text-sm">
                                {reviews} фикрлар
                            </p>
                        </div>
                    </div>
                </div>

                <p className="text-gray-700 mt-4 leading-relaxed">
                    {description}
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
                {["Аудиокитоб", "Электрон китоб", "Босма китоб"].map(
                    (type, i) => (
                        <h3
                            key={i}
                            className="pr-[27px] cursor-pointer hover:text-[#3f51b5] transition-colors"
                        >
                            {type}
                        </h3>
                    )
                )}
            </div>

            <BookCard
                image={book}
                author="Даниел КИЗ"
                category="SIYOSAT, FANTASTIKA"
                rating={4}
                reviews={235}
                description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere laudantium similique sapiente repellendus obcaecati provident odio temporibus voluptate ipsam dolores, a debitis maxime velit rerum iure animi veritatis veniam ea."
            />
        </div>
    );
};
