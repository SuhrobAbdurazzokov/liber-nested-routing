import SettingsIcon from "../../assets/setting.svg";

export const Settings = () => {
    return (
        <div className="w-[966px] min-h-[463px] p-8">
            <h2 className="font-bold text-[30px] mb-10">Созламалар</h2>

            <div className="flex items-center gap-4 mb-8">
                <div className="w-20 h-20 rounded-full border border-[#3f51b5] flex items-center justify-center">
                    <img
                        src={SettingsIcon}
                        alt="settings icon"
                        className="w-8 h-8"
                    />
                </div>
                <p className="text-[#3f51b5] font-medium cursor-pointer hover:underline">
                    Сурат юклаш
                </p>
            </div>

            <div className="mb-6">
                <label
                    htmlFor="name"
                    className="block text-gray-700 font-medium mb-2"
                >
                    Исмингиз
                </label>
                <input
                    id="name"
                    type="text"
                    placeholder="Исмингизни киритинг"
                    className="w-[400px] h-[45px] px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3f51b5]"
                />
            </div>

            <button className="bg-[#3f51b5] text-white font-medium py-2 px-6 rounded-lg hover:bg-[#334296] transition-colors">
                Сақлаш
            </button>
        </div>
    );
};
