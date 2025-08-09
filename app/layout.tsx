import "@/app/ui/globals.css";
import { FC, PropsWithChildren } from "react";
import { roboto } from "@/app/ui/fonts";

const RootLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <html>
      <body className={`${roboto.className} antialiased`}>{children}</body>
    </html>
  );
};

export default RootLayout;
