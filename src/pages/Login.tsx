import {
    Button,
    Text,
    PasswordInput,
    Space,
    TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import LoginLayout from "../components/Layout/LoginLayout";
import { login } from "../lib/auth";
import { useRouter } from "@tanstack/react-router";

export default function Login({ redirectTo }: { redirectTo: string }) {

    const router = useRouter()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (form.getValues().username === 'admin' && form.getValues().password === 'admin') {
            login({ name: "admin" })
            router.history.push(redirectTo)
        } else {
            if (form.getValues().username != "admin")
                form.setFieldError("username", 'Invalid username')
            else
                form.setFieldError("password", 'Invalid password')

        }
    }

    const form = useForm({
        initialValues: {
            password: "",
            username: "",
        },
        validate: {
            username: (value: string) =>
                !value ? "Please Enter 'admin' as your username" : null,
            password: (value: string) =>
                !value ? "Please Enter 'admin' as your password" : null,
        },
    });



    function getFormTitle() {
        return "Please enter admin for both username and password ";

        // else if (message) return "کلمه عبور خود را وارد نمایید";
    }

    return (
        (
            <LoginLayout>
                {
                    <form onSubmit={(event) => event.preventDefault()}>
                        <Text pb={6} c={"gray.6"}>
                            {getFormTitle()}
                        </Text>
                        <TextInput
                            placeholder="username"
                            name="username"
                            radius={"md"}
                            // rightSection={<Email />}
                            label="username"
                            {...form.getInputProps("username")}
                        />
                        <Space h={"sm"} />

                        <PasswordInput
                            radius={"md"}
                            label="password"
                            placeholder="password"
                            {...form.getInputProps("password")}
                        />
                        <Space h={36} />

                        <Button
                            w={"100%"}
                            radius={"md"}
                            onClick={handleSubmit}
                            className="shadow-lg"
                        >
                            Login
                        </Button>
                    </form>
                }

            </LoginLayout>
        )
    );
}
