import InputForm from "../Elements/Input";
import Button from "../Elements/Button/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../schemas/registerSchema";

const FormRegister = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting},
    } = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
        },
        mode: "onBlur"
    });

    const onSubmit = async (data) => {
        try{
            console.log("Data valid siap diproses:", data);
            await new Promise((resolve) => setTimeout(resolve, 3000));
            alert("Registrasi berhasil!");
            reset();
        } catch (error) {
            alert("Registrasi gagal!");
        }
    }

    const onError = (errors) => {
    console.log("Data valid siap diproses:", errors);
    };

    return (
    <form onSubmit={handleSubmit(onSubmit, onError)}>

    {/* Username */}
    <div>
        <InputForm
            label="Username"
            type="text" 
            placeholder="Masukkan username" 
            name="username"
            error={errors.username?.message}
            {...register("username")}
        />
    </div>

    {/* Email */}
    <div>
        <InputForm
            label="Email"
            type="email" 
            placeholder="example@gmail.com" 
            name="email"
            error={errors.email?.message} // Menampilkan pesan error
            {...register("email")}
        />
    </div>

    {/* Password */}
    <div>
        <InputForm
            label="Password" 
            type="password" 
            placeholder="*****" 
            name="password"
            error={errors.password?.message} // Menampilkan pesan error
            {...register("password")}
        />
    </div>

        <Button
            variant="bg-blue-600 w-full mt-3"
            type="submit"
            disabled={isSubmitting}>{isSubmitting ? "Loading..." : "Register"}
        </Button>

</form>
    );
}

export default FormRegister;