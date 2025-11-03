import { Route, Routes } from "react-router-dom";
import { Home } from "./pages/home/home";
import { MainLayout } from "./layout/main-layout";
import { ProductDetails } from "./pages/product-details/product-detail";
import { ProfileLayout } from "./layout/profile-layout";
import { Subscribe } from "./pages/profile/subscribe";
import { Account } from "./pages/profile/account";
import { MyBooks } from "./pages/profile/my-books";
import { Saved } from "./pages/profile/saved";
import { Settings } from "./pages/profile/settings";

function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/profile" element={<ProfileLayout />}>
                        <Route path="subscribe" element={<Subscribe />} />
                        <Route path="xisob" element={<Account />} />
                        <Route path="books" element={<MyBooks />} />
                        <Route path="saved" element={<Saved />} />
                        <Route path="settings" element={<Settings />} />
                    </Route>
                </Route>
            </Routes>
        </>
    );
}

export default App;
