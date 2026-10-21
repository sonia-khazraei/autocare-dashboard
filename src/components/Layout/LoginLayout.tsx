import { Space } from "@mantine/core";

export default function LoginLayout({ children }: any) {
    return (
        <div className="p-8 md:p-20 lg:py-20 h-full  bg-gray-100 bg-[url('./assets/images/background.jpg')] bg-cover bg-repeat-round">
            <div
                style={{ borderRadius: 45, boxShadow: "#146cd1 4px 1px 20px" }}
                className="lg:w-5/6 h-full  mx-auto bg-stone-100 shadow-xl"
            >
                <div className="w-full md:pb-8 lg:p-16 xl:p-24 h-full flex flex-col items-center justify-center md:gap-12 lg:flex-row lg:justify-between ">
                    <div
                        className={`w-8/12 h-2/5 lg:w-1/2 lg:h-full bg-[url('./assets/images/login.svg')] bg-cover bg-repeat-round`}
                    />
                    <Space w={24} h={12} />
                    <div
                        style={{ boxShadow: "5px 5px 10px lightgray" }}
                        className=" w-4/5 p-4  md:w-3/5 lg:mt-0 lg:w-1/3 lg:max-w-fit self-center h-fit rounded-3xl lg:px-12 py-8 bg-white"
                    >
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
