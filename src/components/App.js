import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

import Form from "./Form";
import FormRef from "./FormRef";
import FormState from "./FormState";

function App() {
    return (
        <BrowserRouter>

            <nav>
                <Link id="form-link" to="/form">
                    Basic Form
                </Link>
                <br/>
                <Link id="form-ref-link" to="/form-ref">
                    Form using Ref
                </Link>
<br/>
                <Link id="form-state-link" to="/form-state">
                    Form using State
                </Link>
            </nav>

            <Routes>
                <Route path="/form" element={<Form />} />

                <Route path="/form-ref" element={<FormRef />} />

                <Route path="/form-state" element={<FormState />} />
            </Routes>

        </BrowserRouter>
    );
}

export default App;
