import React from "react";
import wallet from "../../assets/wallet.svg"; 

export const Account = () => {
    return (
        <div className="w-[966px] mx-auto bg-white rounded-xl shadow-sm p-10">
            <h2 className="font-bold text-[24px] mb-6 text-[#1a1a1a]">
                Ҳисобни тўлдириш
            </h2>

            <div className="h-[98px] w-[906px] bg-[#3f51b5] rounded-[20px] flex items-center justify-between px-8 mb-8">
                <div>
                    <p className="text-white/80 text-[14px]">ID: 0001</p>
                    <h3 className="text-white text-[24px] font-semibold mt-1">
                        45 000 сўм
                    </h3>
                </div>
                <img src={wallet} alt="wallet" className="h-[60px]" />
            </div>

            <div className="space-y-4">
                <label className="block text-[#444] text-[14px]">Сумма</label>
                <input
                    type="text"
                    placeholder="Сум"
                    className="w-[250px] border border-gray-300 rounded-md py-2 px-3 text-[14px] text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />

                <button className="block mt-4 bg-[#3f51b5] text-white px-8 py-2 rounded-md hover:bg-[#32429b] transition-all">
                    Тўлдириш
                </button>
            </div>
        </div>
    );
};
