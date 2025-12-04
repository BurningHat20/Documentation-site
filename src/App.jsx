import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { MDXComponents } from "./components/MDXComponents";
import { MDXProvider } from "@mdx-js/react";
import { NotFound } from "./components/NotFound";

// Import MDX files
import Introduction from "./content/docs/introduction.mdx";
import Installation from "./content/docs/installation.mdx";
import QuickStart from "./content/docs/quick-start.mdx";

function App() {
  return (
    <MDXProvider components={MDXComponents}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Introduction />} />
            <Route path="/installation" element={<Installation />} />
            <Route path="/quick-start" element={<QuickStart />} />
            {/* Add more routes */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </MDXProvider>
  );
}

export default App;
