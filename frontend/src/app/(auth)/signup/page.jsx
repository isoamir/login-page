'use client';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import RHFTextField from '@/ui/RHFTextField';
import Button from '@/ui/Button';

const schema = yup.object({
  name: yup.string().required("نام اجباری می باشد").max(25).min(3, "نام حداقل باید سه حرف باشد"),
  email: yup.string().email("لطفا ایمیل را به درستی وارد کنید").required("لطفا ایمیل خود را وارد کنید"),
  password: yup.string().required("رمز عبور اجباری می باشد").max(25).min(3, "رمز عبور حداقل باید سه حرف باشد"),
});

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onTouched'
  });

  const onsubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <div>
      <h1 className='text-white flex justify-center text-3xl pb-11'>ثبت نام در وب سایت</h1>
      <form onSubmit={handleSubmit(onsubmit)} className="space-y-10">
        <RHFTextField
          label="نام و نام خانوادگی"
          name="name"
          register={register}
          isRequired
          errors={errors}
        />
        <RHFTextField
          label="ایمیل"
          name="email"
          register={register}
          isRequired
          errors={errors}
          dir='ltr'
        />
        <RHFTextField
          label="رمز عبور"
          name="password"
          register={register}
          isRequired
          errors={errors}
          type='password'
        />
        <Button type="submit" className="w-full">
          ثبت نام
        </Button>
      </form>
    </div>
  );
}

export default Signup;