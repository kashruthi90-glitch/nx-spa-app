import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Input } from '@nx-spa-app/ui';
import styles from '../app.module.scss';

type FormData = {
    emailId: string,
    firstName: string,
    lastName: string,
    password: string,
    confirmPassword: string
}

export default function SignIn() {
    const signinSchema = yup.object().shape({
        emailId: yup.string().email('enter valid email').required('Please enter emailId'),
        firstName: yup.string().required('Please enter firstName'),
        lastName: yup.string().required('Please enter lastName'),
        password: yup.string().required('Please enter password'),
        confirmPassword: yup.string().required('Please enter confirmPassword'),
    });

    const { 
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<FormData>({
        resolver: yupResolver(signinSchema),
        defaultValues: {
            emailId: 'example@domain.com'
        }
    });

    console.log('error', errors);

    function handleFormSubmit(formData: any) {
        console.log('formData = ', formData, errors);
    }

    return (
        <div className={styles["signup-form-container"]}>
            <div className={styles["signup-form-container-border"]}>
                <h2 className={styles["signup-form-header"]}> Sign up </h2>
                <form onSubmit={handleSubmit(handleFormSubmit)}>
                    <Input
                        id="firstName"
                        details={{
                            type: "text",
                            ...register("firstName")
                        }}
                        errors={errors}
                        label="First Name"
                    />
                    <Input
                        id="lastName"
                        details={{
                            type: "text",
                            ...register("lastName")
                        }}
                        errors={errors}
                        label="Last Name"
                    />
                    <Input
                        id="emailId"
                        details={{
                            type: "text",
                            ...register("emailId")
                        }}
                        errors={errors}
                        label="Email"
                    />
                    <Input
                        id="password"
                        details={{
                            type: "text",
                            ...register("password")
                        }}
                        errors={errors}
                        label="Password"
                    />
                    <Input
                        id="confirmPassword"
                        details={{
                            type: "text",
                            ...register("confirmPassword")
                        }}
                        errors={errors}
                        label="Confirm Password"
                    />
                    <div className={styles["register-btn"]}>
                        <button type="submit"> Register </button>
                    </div>
                </form>
            </div>
        </div>
    );
}