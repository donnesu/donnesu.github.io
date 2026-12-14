import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'

import { AnimatePresence } from "framer-motion";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("./pages/Home"));
const LonghornRacing = lazy(() => import("./pages/LonghornRacing"));
const EcoCAR = lazy(() => import("./pages/EcoCAR"));

function App() {
    const location = useLocation();
    return (
        <>
            <AnimatePresence mode='wait'>
                <Suspense fallback={null}>
                <Routes location={location} key={location.pathname}>
                    <Route index element={<Home />} />
                    {/* <Route path='/Crags' element={<Crags/>}/> */}

                    <Route path='/EcoCAR' element={<EcoCAR />} />
                    <Route path='/LonghornRacing' element={<LonghornRacing />} />
                    {/* <Route path='/BridgeBill' element={<BridgeBill/>}/> */}
                    <Route path='*' element={<Home />} />
                </Routes>
                </Suspense>
            </AnimatePresence>
        </>
    );
}

export default App;
