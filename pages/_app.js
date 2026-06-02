import Layout from "@/components/layout/Layout";
import { WishListProvider } from "@/context/WishListContext";
import { FormProvider } from "@/context/FormContext";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <FormProvider>
      <WishListProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </WishListProvider>
    </FormProvider>
  );
}
